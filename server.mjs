import http from 'node:http';
import { randomBytes, randomInt, createHash, timingSafeEqual } from 'node:crypto';
import { readFile, mkdir, rename, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  createSchoolAccount,
  createSession,
  db,
  deleteSession,
  findUserByContact,
  findUserById,
  getCurrentState,
  initializeDatabase,
  persistCurrentState,
  setLocalState,
  usesPostgres,
  withRequestDatabase,
} from './database.mjs';

const root = path.dirname(fileURLToPath(import.meta.url));
const dataDir = path.resolve(process.env.DATA_DIR || path.join(root, 'data'));
const storeFile = path.join(dataDir, 'store.json');
const production = process.env.NODE_ENV === 'production';
const port = Number(process.env.PORT || 3000);
const host = process.env.HOST || (production ? '0.0.0.0' : '127.0.0.1');
if (!production && !['127.0.0.1', '::1', 'localhost'].includes(host))
  throw new Error(
    'Development OTP mode must bind to this computer only. Configure a real OTP provider before exposing the server.',
  );
if (production && !process.env.OTP_PEPPER)
  throw new Error('Set OTP_PEPPER to a long random secret before starting in production.');
if (production && !process.env.DATABASE_URL)
  throw new Error(
    'Set DATABASE_URL to a PostgreSQL connection string before starting in production.',
  );
const otpPepper = process.env.OTP_PEPPER || randomBytes(32).toString('hex');
const sessions = new Map();
const otpChallenges = new Map();
const otpRequests = new Map();
const sessionsMaxAge = 60 * 60 * 24 * 14;
let persistQueue = Promise.resolve();
const allowedMime = new RegExp(
  [
    '^(image\\/(png|jpeg|gif|webp|heic|heif|avif)|',
    'audio\\/(mpeg|ogg|wav|webm|mp4)|application\\/pdf|text\\/plain|',
    'application\\/(msword|vnd\\.ms-excel|vnd\\.ms-powerpoint|',
    'vnd\\.openxmlformats-officedocument\\.[^;]+|zip)|text\\/csv)$',
  ].join(''),
  'i',
);
const allowedStickers = new Set(['well-done', 'great-idea', 'you-got-this', 'thank-you']);
const questionBank = [
  {
    q: 'Which part of a plant absorbs most of the water?',
    options: ['Roots', 'Leaves', 'Flower'],
    answer: 0,
  },
  {
    q: 'What do bees collect from flowers?',
    options: ['Pollen and nectar', 'Seeds and leaves', 'Rainwater'],
    answer: 0,
  },
  {
    q: 'What is the process plants use to make food from sunlight?',
    options: ['Photosynthesis', 'Pollination', 'Germination'],
    answer: 0,
  },
];

const plusDays = (days) => {
  const d = new Date();
  d.setDate(d.getDate() + days);
  return [
    d.getFullYear(),
    String(d.getMonth() + 1).padStart(2, '0'),
    String(d.getDate()).padStart(2, '0'),
  ].join('-');
};
function refreshExpiredSampleMeetings() {
  if (production) return false;

  const samples = [
    { id: 'mt1', groupId: 'g1', title: 'Garden observation share', days: 1, time: '10:30' },
    { id: 'mt2', groupId: 'g2', title: 'Open studio afternoon', days: 2, time: '15:15' },
  ];
  const now = Date.now();
  let changed = false;

  for (const sample of samples) {
    const meeting = db.meetings.find(
      (item) =>
        item.id === sample.id && item.groupId === sample.groupId && item.title === sample.title,
    );
    if (!meeting) continue;

    const dateTime = new Date(`${meeting.date}T${meeting.time}:00`).getTime();
    const validDate = /^(19|20|21)\d{2}-\d{2}-\d{2}$/.test(meeting.date);
    const validTime = /^(?:[01]\d|2[0-3]):[0-5]\d$/.test(meeting.time);
    if (validDate && validTime && Number.isFinite(dateTime) && dateTime >= now) continue;

    meeting.date = plusDays(sample.days);
    meeting.time = sample.time;
    changed = true;
  }

  return changed;
}
const id = (prefix) => `${prefix}_${randomBytes(5).toString('hex')}`;
const requestedId = (value, prefix, collection) =>
  typeof value === 'string' &&
  /^[\w-]{1,80}$/.test(value) &&
  !collection.some((x) => x.id === value)
    ? value
    : id(prefix);
const starter = () => ({
  users: [
    {
      id: 'u1',
      name: 'Maya Chen',
      email: 'maya.chen@gmail.com',
      phone: '+15550102784',
      role: 'Student',
      color: '#df7a8d',
    },
    {
      id: 'u2',
      name: 'Avery Johnson',
      email: 'avery.j@gmail.com',
      phone: '+15550101042',
      role: 'Student',
      color: '#5da9a0',
    },
    {
      id: 'u3',
      name: 'Mr. Patel',
      email: 'rpatel@school.edu',
      phone: '+15550108870',
      role: 'Teacher',
      color: '#7d69d9',
    },
    {
      id: 'u4',
      name: 'Leo Kim',
      email: 'leo.kim@gmail.com',
      phone: '+15550106618',
      role: 'Student',
      color: '#d7904f',
    },
    {
      id: 'u5',
      name: 'Sofia Rivera',
      email: 'sofia.r@gmail.com',
      phone: '+15550102260',
      role: 'Student',
      color: '#6a89d4',
    },
  ],
  groups: [
    {
      id: 'g1',
      name: 'Biology · Period 3',
      color: '#dff4e9',
      description: 'Curious minds, growing together.',
      admins: ['u3'],
      members: ['u1', 'u2', 'u3', 'u4', 'u5'],
      joinCode: 'BIO3-MOSS',
      theme: 0,
      background: null,
    },
    {
      id: 'g2',
      name: 'Art Club',
      color: '#fbe4ed',
      description: 'Make a little room for creativity.',
      admins: ['u1', 'u5'],
      members: ['u1', 'u4', 'u5'],
      joinCode: 'ART-PAINT',
      theme: 1,
      background: null,
    },
    {
      id: 'g3',
      name: 'Study Squad',
      color: '#e8e4fb',
      description: 'One chapter at a time.',
      admins: ['u1'],
      members: ['u1', 'u2', 'u4'],
      joinCode: 'STUDY-42',
      theme: 2,
      background: null,
    },
  ],
  messages: [
    {
      id: 'm1',
      groupId: 'g1',
      userId: 'u3',
      text: 'Good morning, everyone! Don’t forget to bring your plant observations for tomorrow.',
      time: Date.now() - 3600000,
      status: 'read',
    },
    {
      id: 'm2',
      groupId: 'g1',
      userId: 'u2',
      text: 'I spotted a tiny fern unfurling on my walk. I’ll bring a photo!',
      time: Date.now() - 2900000,
      status: 'read',
    },
    {
      id: 'm3',
      groupId: 'g1',
      userId: 'u1',
      text: 'That sounds so cool. We found some moss near the library too.',
      time: Date.now() - 2100000,
      status: 'read',
    },
    {
      id: 'm4',
      groupId: 'g2',
      userId: 'u5',
      text: 'Studio is open after school today if anyone wants to paint together.',
      time: Date.now() - 7800000,
      status: 'read',
    },
    {
      id: 'm5',
      groupId: 'g3',
      userId: 'u4',
      text: 'Made a tiny study playlist for our Friday review. Sharing it soon!',
      time: Date.now() - 6500000,
      status: 'read',
    },
  ],
  stories: [
    {
      id: 's1',
      ownerId: 'u2',
      groupId: null,
      text: 'Little wins count too.',
      time: Date.now() - 1800000,
      expires: Date.now() + 22 * 3600000,
      seen: false,
    },
    {
      id: 's2',
      ownerId: 'u3',
      groupId: 'g1',
      text: 'Our seedling experiment is looking great. New leaves every day!',
      time: Date.now() - 4300000,
      expires: Date.now() + 20 * 3600000,
      seen: false,
    },
    {
      id: 's3',
      ownerId: 'u5',
      groupId: 'g2',
      text: 'A peek at what we’re making in art club this week.',
      time: Date.now() - 7100000,
      expires: Date.now() + 19 * 3600000,
      seen: true,
    },
  ],
  meetings: [
    {
      id: 'mt1',
      groupId: 'g1',
      title: 'Garden observation share',
      date: plusDays(1),
      time: '10:30',
      description: 'Bring one thing you noticed growing outdoors.',
      creatorId: 'u3',
    },
    {
      id: 'mt2',
      groupId: 'g2',
      title: 'Open studio afternoon',
      date: plusDays(2),
      time: '15:15',
      description: 'Bring your sketchbook and a curious mind.',
      creatorId: 'u5',
    },
  ],
  polls: [
    {
      id: 'p1',
      groupId: 'g1',
      question: 'Which ecosystem should we explore next?',
      options: ['Rainforest', 'Coral reef', 'Desert'],
      votes: { u2: 1 },
      creatorId: 'u3',
      allowChange: false,
      resultsBeforeVote: false,
      created: Date.now() - 3600000,
    },
    {
      id: 'p2',
      groupId: 'g2',
      question: 'What should our next club theme be?',
      options: ['Tiny worlds', 'Color study', 'Dreamscapes'],
      votes: { u5: 0, u1: 2 },
      creatorId: 'u5',
      allowChange: true,
      resultsBeforeVote: true,
      created: Date.now() - 8000000,
    },
  ],
  games: [],
  dms: [],
  settingsByUser: {},
  sessions: {},
});

if (usesPostgres) {
  await initializeDatabase(starter);
} else {
  await mkdir(dataDir, { recursive: true });
  try {
    setLocalState(JSON.parse(await readFile(storeFile, 'utf8')));
  } catch {
    setLocalState(starter());
    await persist();
  }
  db.sessions ||= {};
  for (const m of db.messages) {
    if (!Array.isArray(m.readBy))
      m.readBy =
        m.status === 'read'
          ? (db.groups.find((g) => g.id === m.groupId)?.members || []).filter(
              (userId) => userId !== m.userId,
            )
          : [];
  }
}

async function persist() {
  if (await persistCurrentState()) return;
  if (usesPostgres && production)
    throw new Error('Refusing to persist school data without an authenticated school context.');

  const snapshot = JSON.stringify(getCurrentState(), null, 2);
  persistQueue = persistQueue
    .catch(() => {})
    .then(async () => {
      const tmp = `${storeFile}.${process.pid}.${randomBytes(4).toString('hex')}.tmp`;
      await writeFile(tmp, snapshot);
      await rename(tmp, storeFile);
    });
  return persistQueue;
}
function hash(value) {
  return createHash('sha256').update(`${otpPepper}:${value}`).digest();
}
function equalHash(a, b) {
  const x = Buffer.from(a),
    y = Buffer.from(b);
  return x.length === y.length && timingSafeEqual(x, y);
}
function normalizeContact(method, value) {
  if (method === 'email') {
    const email = String(value || '')
      .trim()
      .toLowerCase();
    if (!/^[^\s@]+@gmail\.com$/.test(email)) throw httpError(400, 'Use a valid Gmail address.');
    return email;
  }
  if (method === 'phone') {
    const raw = String(value || '').trim();
    const digits = raw.replace(/[^0-9]/g, '');
    if (digits.length < 8 || digits.length > 15)
      throw httpError(400, 'Enter a phone number with 8 to 15 digits.');
    return `+${digits}`;
  }
  throw httpError(400, 'Choose Gmail or phone verification.');
}
function httpError(status, message) {
  const e = new Error(message);
  e.status = status;
  return e;
}
function cookieMap(req) {
  return Object.fromEntries(
    (req.headers.cookie || '')
      .split(';')
      .map((x) => x.trim())
      .filter(Boolean)
      .map((x) => {
        const i = x.indexOf('=');
        return [x.slice(0, i), decodeURIComponent(x.slice(i + 1))];
      }),
  );
}
function currentUser(req) {
  const token = cookieMap(req).cw_session;
  const hashToken = createHash('sha256')
    .update(token || '')
    .digest('hex');
  if (usesPostgres) {
    const record = db.sessions[hashToken];
    const uid = record && record.expires > Date.now() ? record.userId : null;
    return db.users.find((user) => user.id === uid) || null;
  }
  const record = db.sessions[hashToken];
  const uid = record && record.expires > Date.now() ? record.userId : null;
  return db.users.find((x) => x.id === uid) || null;
}
async function setSession(res, userId) {
  const token = randomBytes(32).toString('base64url');
  const user = await findUserById(userId);
  if (!user) throw new Error('Cannot create a session for an unknown account.');
  const expires = Date.now() + sessionsMaxAge * 1000;
  const tokenHash = createHash('sha256').update(token).digest('hex');
  if (!usesPostgres) {
    sessions.set(token, userId);
    db.sessions[tokenHash] = { userId, expires };
    await persist();
  } else {
    await createSession(user, tokenHash, expires);
  }
  res.setHeader(
    'Set-Cookie',
    `cw_session=${token}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${sessionsMaxAge}${production ? '; Secure' : ''}`,
  );
}
async function clearSession(req, res) {
  const token = cookieMap(req).cw_session;
  if (token) {
    const tokenHash = createHash('sha256').update(token).digest('hex');
    if (!usesPostgres) {
      sessions.delete(token);
      delete db.sessions[tokenHash];
      await persist();
    } else {
      await deleteSession(tokenHash);
    }
  }
  res.setHeader('Set-Cookie', 'cw_session=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0');
}
async function bodyJson(req, max = 10 * 1024 * 1024) {
  const chunks = [];
  let size = 0;
  for await (const chunk of req) {
    size += chunk.length;
    if (size > max) throw httpError(413, 'Request is too large.');
    chunks.push(chunk);
  }
  if (!chunks.length) return {};
  try {
    return JSON.parse(Buffer.concat(chunks).toString('utf8'));
  } catch {
    throw httpError(400, 'Request body must be valid JSON.');
  }
}
function respond(res, status, value, headers = {}) {
  const raw = JSON.stringify(value);
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
    'X-Content-Type-Options': 'nosniff',
    ...headers,
  });
  res.end(raw);
}
function memberOf(userId, groupId) {
  return db.groups.find((g) => g.id === groupId)?.members.includes(userId) || false;
}
function adminOf(userId, groupId) {
  return db.groups.find((g) => g.id === groupId)?.admins.includes(userId) || false;
}
function publicUser(u, selfId) {
  if (u.id === selfId) return structuredClone(u);
  return { id: u.id, name: u.name, role: u.role, color: u.color, avatar: u.avatar || null };
}
function bootstrap(userId) {
  const groups = db.groups.filter((g) => g.members.includes(userId));
  const gids = new Set(groups.map((g) => g.id));
  const classmates = new Set(db.users.map((user) => user.id));
  classmates.add(userId);
  return {
    currentUser: userId,
    school: db.school
      ? {
          id: db.school.id,
          name: db.school.name,
          isAdmin: db.school.ownerUserId === userId,
          inviteCode: db.school.ownerUserId === userId ? db.school.inviteCode : null,
          trialEndsAt: db.school.trialEndsAt,
          billingStatus: db.school.billingStatus,
          billingCycle: db.school.billingCycle,
          monthlyPricePaise: db.school.monthlyPricePaise,
          annualPricePaise: db.school.annualPricePaise,
          subscriptionClassroomCount: db.school.subscriptionClassroomCount,
          subscriptionShortUrl: db.school.subscriptionShortUrl,
        }
      : null,
    users: db.users.filter((u) => classmates.has(u.id)).map((u) => publicUser(u, userId)),
    groups: structuredClone(groups),
    messages: structuredClone(db.messages.filter((m) => gids.has(m.groupId))),
    stories: structuredClone(
      db.stories.filter(
        (s) =>
          s.expires > Date.now() &&
          (s.ownerId === userId ||
            (!s.groupId && [...classmates].includes(s.ownerId)) ||
            gids.has(s.groupId)),
      ),
    ),
    meetings: structuredClone(db.meetings.filter((x) => gids.has(x.groupId))),
    polls: structuredClone(db.polls.filter((x) => gids.has(x.groupId))),
    games: structuredClone(db.games.filter((x) => gids.has(x.groupId))),
    dms: structuredClone(db.dms.filter((x) => x.members.includes(userId))),
    settings: structuredClone(db.settingsByUser[userId] || { theme: 'Dreamy' }),
  };
}
function assertText(s, max = 10000) {
  if (typeof s !== 'string' || s.length > max) throw httpError(400, 'Text is missing or too long.');
  return s.trim();
}
function validateAttachment(file) {
  if (!file) return undefined;
  if (typeof file.name !== 'string' || file.name.length > 180 || !allowedMime.test(file.type || ''))
    throw httpError(400, 'That attachment type is not supported.');
  if (!Number.isFinite(file.size) || file.size < 0 || file.size > 2 * 1024 * 1024)
    throw httpError(413, 'Attachments are limited to 2 MB.');
  if (
    file.content &&
    (!String(file.content).startsWith(`data:${file.type};base64,`) ||
      String(file.content).length > 3 * 1024 * 1024)
  )
    throw httpError(413, 'That attachment is invalid or too large.');
  return structuredClone(file);
}
function issueOtp(contact, method, intent = 'login', userId = null) {
  const now = Date.now(),
    recent = otpRequests.get(contact) || [],
    active = recent.filter((t) => now - t < 15 * 60 * 1000);
  if (active.length >= 5) throw httpError(429, 'Too many code requests. Try again in 15 minutes.');
  active.push(now);
  otpRequests.set(contact, active);
  const code = String(randomInt(0, 1000000)).padStart(6, '0'),
    challengeId = id('otp');
  otpChallenges.set(challengeId, {
    contact,
    method,
    intent,
    userId,
    digest: hash(code),
    expires: now + 10 * 60 * 1000,
    attempts: 0,
  });
  return {
    challengeId,
    delivery: production ? 'provider' : 'development',
    sent: production,
    expiresInSeconds: 600,
    code,
  };
}
async function deliverOtp(contact, method, code) {
  if (!production) return;
  const text = `Your ChatsWrap verification code is ${code}. It expires in 10 minutes.`;
  if (method === 'email') {
    if (!process.env.RESEND_API_KEY || !process.env.OTP_FROM_EMAIL)
      throw httpError(
        503,
        'Email sign-in is not configured. Add RESEND_API_KEY and OTP_FROM_EMAIL.',
      );
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: process.env.OTP_FROM_EMAIL,
        to: [contact],
        subject: 'Your ChatsWrap sign-in code',
        text,
      }),
    });
    if (!response.ok)
      throw httpError(502, 'The email provider could not deliver your code. Please try again.');
    return;
  }
  if (
    !process.env.TWILIO_ACCOUNT_SID ||
    !process.env.TWILIO_AUTH_TOKEN ||
    !process.env.TWILIO_MESSAGING_SERVICE_SID
  )
    throw httpError(
      503,
      'Phone sign-in is not configured. Add the Twilio account, auth token, and messaging service environment values.',
    );
  const form = new URLSearchParams({
    To: contact,
    MessagingServiceSid: process.env.TWILIO_MESSAGING_SERVICE_SID,
    Body: text,
  });
  const auth = Buffer.from(
    `${process.env.TWILIO_ACCOUNT_SID}:${process.env.TWILIO_AUTH_TOKEN}`,
  ).toString('base64');
  const response = await fetch(
    `https://api.twilio.com/2010-04-01/Accounts/${encodeURIComponent(process.env.TWILIO_ACCOUNT_SID)}/Messages.json`,
    {
      method: 'POST',
      headers: {
        Authorization: `Basic ${auth}`,
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: form,
    },
  );
  if (!response.ok)
    throw httpError(502, 'The SMS provider could not deliver your code. Please try again.');
}
function verifyOtp(challengeId, code) {
  const challenge = otpChallenges.get(String(challengeId || ''));
  if (!challenge || challenge.expires < Date.now())
    throw httpError(400, 'That code has expired. Request a new one.');
  challenge.attempts++;
  if (challenge.attempts > 5) {
    otpChallenges.delete(challengeId);
    throw httpError(429, 'Too many attempts. Request another code.');
  }
  if (!equalHash(challenge.digest, hash(String(code || ''))))
    throw httpError(400, 'That code does not match.');
  otpChallenges.delete(challengeId);
  return challenge;
}
function same(a, b) {
  return JSON.stringify(a) === JSON.stringify(b);
}
function mergeSnapshot(input, actorId) {
  if (!input || typeof input !== 'object') throw httpError(400, 'Snapshot is missing.');
  const now = Date.now();
  const userIn = input.users?.find((x) => x.id === actorId);
  if (userIn) {
    const u = db.users.find((x) => x.id === actorId);
    if (u) {
      u.name = assertText(userIn.name, 40);
      if (userIn.avatar !== undefined) {
        if (
          userIn.avatar &&
          (!/^data:image\/(png|jpeg|gif|webp);base64,/i.test(userIn.avatar) ||
            userIn.avatar.length > 3 * 1024 * 1024)
        )
          throw httpError(400, 'Profile image must be a PNG, JPEG, GIF, or WebP under 2 MB.');
        u.avatar = userIn.avatar || null;
      }
    }
  }
  const knownUserIds = new Set(db.users.map((x) => x.id));
  for (const candidate of input.groups || []) {
    const existing = db.groups.find((x) => x.id === candidate.id);
    if (!existing) {
      if (!Array.isArray(candidate.members) || !candidate.members.includes(actorId)) continue;
      const members = [...new Set(candidate.members.filter((x) => knownUserIds.has(x)))];
      const joinCode =
        typeof candidate.joinCode === 'string' && /^[A-Z0-9-]{6,20}$/.test(candidate.joinCode)
          ? candidate.joinCode
          : randomBytes(5).toString('hex').toUpperCase();
      db.groups.push({
        id: requestedId(candidate.id, 'g', db.groups),
        name: assertText(candidate.name, 50),
        description: String(candidate.description || '').slice(0, 180),
        color: String(candidate.color || '#e8e4fb'),
        admins: [actorId],
        members,
        joinCode,
        theme: 0,
        background: null,
      });
      continue;
    }
    if (adminOf(actorId, existing.id)) {
      existing.name = assertText(candidate.name, 50);
      existing.description = String(candidate.description || '').slice(0, 180);
      if (Array.isArray(candidate.members)) {
        existing.members = [...new Set(candidate.members.filter((x) => knownUserIds.has(x)))];
        if (!existing.members.includes(actorId)) existing.members.push(actorId);
      }
      if (Array.isArray(candidate.admins)) {
        existing.admins = [
          ...new Set(
            candidate.admins.filter((x) => knownUserIds.has(x) && existing.members.includes(x)),
          ),
        ];
        if (!existing.admins.includes(actorId)) existing.admins.push(actorId);
      }
    }
    if (existing.members.includes(actorId)) {
      if (Number.isInteger(candidate.theme) && candidate.theme >= 0 && candidate.theme <= 5)
        existing.theme = candidate.theme;
      if (candidate.background === null) existing.background = null;
      else if (
        typeof candidate.background === 'string' &&
        /^data:image\/(png|jpeg|gif|webp);base64,/i.test(candidate.background) &&
        candidate.background.length <= 3 * 1024 * 1024
      )
        existing.background = candidate.background;
    }
  }
  const knownGroups = new Set(db.groups.map((g) => g.id));
  const existingMessageIds = new Set(db.messages.map((m) => m.id));
  for (const m of input.messages || []) {
    if (
      existingMessageIds.has(m.id) ||
      m.userId !== actorId ||
      !knownGroups.has(m.groupId) ||
      !memberOf(actorId, m.groupId)
    )
      continue;
    const text = assertText(m.text || '', 10000),
      file = validateAttachment(m.file),
      sticker = m.sticker ? String(m.sticker) : null;
    if (sticker && !allowedStickers.has(sticker))
      throw httpError(400, 'That sticker is not available.');
    if (!text && !file && !sticker) continue;
    let replyContext;
    if (m.replyContext) {
      const original = db.messages.find(
        (x) => x.id === m.replyContext.id && x.groupId === m.groupId,
      );
      if (original)
        replyContext = {
          id: original.id,
          name: db.users.find((u) => u.id === original.userId)?.name || '',
          text: original.text || 'Attachment',
        };
    }
    db.messages.push({
      id: requestedId(m.id, 'm', db.messages),
      groupId: m.groupId,
      userId: actorId,
      text,
      time: now,
      status: 'sent',
      readBy: [],
      ...(file ? { file } : {}),
      ...(sticker ? { sticker } : {}),
      ...(replyContext ? { replyContext } : {}),
    });
  }
  const knownStoryIds = new Set(db.stories.map((s) => s.id));
  for (const s of input.stories || []) {
    if (knownStoryIds.has(s.id) || s.ownerId !== actorId) continue;
    if (s.groupId && (!knownGroups.has(s.groupId) || !adminOf(actorId, s.groupId))) continue;
    if (s.groupId && !memberOf(actorId, s.groupId)) continue;
    db.stories.push({
      id: requestedId(s.id, 's', db.stories),
      ownerId: actorId,
      groupId: s.groupId || null,
      text: assertText(s.text, 240),
      time: now,
      expires: now + 86400000,
      seen: false,
    });
  }
  for (const d of input.dms || []) {
    let current = db.dms.find((x) => x.id === d.id);
    if (!current) {
      if (!Array.isArray(d.members) || d.members.length !== 2 || !d.members.includes(actorId))
        continue;
      const other = d.members.find((x) => x !== actorId);
      if (!knownUserIds.has(other)) continue;
      const common = db.groups.some(
        (g) => g.members.includes(actorId) && g.members.includes(other),
      );
      let context = null;
      if (d.context) {
        const original = db.messages.find(
          (m) => m.id === d.context.messageId && m.userId === other && memberOf(actorId, m.groupId),
        );
        if (original)
          context = { text: original.text, groupId: original.groupId, messageId: original.id };
      }
      if (!common && !context) continue;
      current = {
        id: requestedId(d.id, 'dm', db.dms),
        members: [actorId, other],
        messages: [],
        ...(context ? { context } : {}),
      };
      db.dms.push(current);
    }
    if (!current.members.includes(actorId)) continue;
    if (!current.context && d.context) {
      const original = db.messages.find(
        (m) =>
          m.id === d.context.messageId &&
          m.userId === current.members.find((x) => x !== actorId) &&
          memberOf(actorId, m.groupId),
      );
      if (original)
        current.context = {
          text: original.text,
          groupId: original.groupId,
          messageId: original.id,
        };
    }
    const hasIds = new Set(current.messages.map((m) => m.id));
    for (const m of d.messages || []) {
      if (hasIds.has(m.id) || m.userId !== actorId) continue;
      const text = assertText(m.text || '', 10000),
        file = validateAttachment(m.file),
        sticker = m.sticker ? String(m.sticker) : null;
      if (sticker && !allowedStickers.has(sticker))
        throw httpError(400, 'That sticker is not available.');
      if (!text && !file && !sticker) continue;
      current.messages.push({
        id: requestedId(m.id, 'dmmsg', current.messages),
        userId: actorId,
        text,
        time: now,
        status: 'sent',
        readBy: [],
        ...(file ? { file } : {}),
        ...(sticker ? { sticker } : {}),
      });
    }
  }
  const knownMeetingIds = new Set(db.meetings.map((x) => x.id));
  for (const candidate of input.meetings || []) {
    const old = db.meetings.find((x) => x.id === candidate.id);
    if (!adminOf(actorId, candidate.groupId)) continue;
    const unchanged =
      old &&
      candidate.groupId === old.groupId &&
      candidate.title === old.title &&
      candidate.date === old.date &&
      candidate.time === old.time &&
      candidate.description === old.description &&
      (candidate.link || null) === (old.link || null);
    if (unchanged) continue;

    const dateTimeChanged =
      !old ||
      candidate.groupId !== old.groupId ||
      candidate.date !== old.date ||
      candidate.time !== old.time;
    const linkChanged = !old || candidate.link !== old.link;
    if (linkChanged && candidate.link && !/^https?:\/\//i.test(candidate.link))
      throw httpError(400, 'Meeting links must start with http:// or https://.');
    const item = {
      id: old?.id || requestedId(candidate.id, 'mt', db.meetings),
      groupId: candidate.groupId,
      title: assertText(candidate.title, 70),
      date: String(candidate.date || ''),
      time: String(candidate.time || ''),
      description: String(candidate.description || '').slice(0, 240),
      creatorId: old?.creatorId || actorId,
      ...(candidate.link ? { link: String(candidate.link).slice(0, 500) } : {}),
    };
    const dateTime = new Date(`${item.date}T${item.time}:00`);
    if (
      !knownGroups.has(item.groupId) ||
      (dateTimeChanged &&
        (!/^(19|20|21)\d{2}-\d{2}-\d{2}$/.test(item.date) ||
          !/^(?:[01]\d|2[0-3]):[0-5]\d$/.test(item.time) ||
          Number.isNaN(dateTime.getTime()) ||
          dateTime < Date.now()))
    )
      throw httpError(400, 'Meeting date or time must be valid and in the future.');
    if (old) db.meetings[db.meetings.indexOf(old)] = item;
    else db.meetings.push(item);
  }
  for (const deletedId of input.deletedMeetingIds || []) {
    const old = db.meetings.find((x) => x.id === deletedId);
    if (old && adminOf(actorId, old.groupId))
      db.meetings = db.meetings.filter((x) => x.id !== old.id);
  }
  const knownPollIds = new Set(db.polls.map((x) => x.id));
  for (const p of input.polls || []) {
    const old = db.polls.find((x) => x.id === p.id);
    if (!old) {
      if (!memberOf(actorId, p.groupId)) continue;
      const options = (p.options || []).map((x) => assertText(x, 60)).filter(Boolean);
      if (options.length < 2 || options.length > 5)
        throw httpError(400, 'Polls need between 2 and 5 options.');
      db.polls.push({
        id: requestedId(p.id, 'p', db.polls),
        groupId: p.groupId,
        question: assertText(p.question, 120),
        options,
        votes: {},
        creatorId: actorId,
        allowChange: !!p.allowChange,
        resultsBeforeVote: !!p.resultsBeforeVote,
        created: now,
      });
      continue;
    }
    if (!memberOf(actorId, old.groupId)) continue;
    const choice = p.votes?.[actorId];
    if (Number.isInteger(choice) && choice >= 0 && choice < old.options.length) {
      const previous = old.votes[actorId];
      if (previous === undefined || old.allowChange) old.votes[actorId] = choice;
    }
  }
  for (const candidate of input.games || []) {
    let game = db.games.find((x) => x.id === candidate.id);
    if (!game) {
      if (!memberOf(actorId, candidate.groupId)) continue;
      game = {
        id: requestedId(candidate.id, 'game', db.games),
        groupId: candidate.groupId,
        title: 'Classroom nature trivia',
        questions: structuredClone(questionBank),
        index: 0,
        players: [actorId],
        answers: {},
        scores: {},
      };
      db.games.unshift(game);
      continue;
    }
    if (!memberOf(actorId, game.groupId)) continue;
    const wasIn = game.players.includes(actorId),
      wantsIn = (candidate.players || []).includes(actorId);
    if (wantsIn && !wasIn) game.players.push(actorId);
    if (!wantsIn && wasIn) game.players = game.players.filter((x) => x !== actorId);
    const answer = candidate.answers?.[actorId];
    if (
      Number.isInteger(answer) &&
      answer >= 0 &&
      answer < game.questions[game.index]?.options.length &&
      game.answers[actorId] === undefined
    ) {
      game.answers[actorId] = answer;
      game.scores[actorId] =
        (game.scores[actorId] || 0) + (answer === game.questions[game.index].answer ? 1 : 0);
    }
    const everyoneAnswered =
      game.players.length > 0 &&
      game.players.every((playerId) => Number.isInteger(game.answers[playerId]));
    if (
      Number.isInteger(candidate.index) &&
      candidate.index === game.index + 1 &&
      everyoneAnswered &&
      candidate.index < game.questions.length
    ) {
      game.index = candidate.index;
      game.answers = {};
    }
    if (
      candidate.index === game.questions.length &&
      everyoneAnswered &&
      game.index === game.questions.length - 1
    ) {
      game.index = game.questions.length;
      game.answers = {};
    }
  }
  if (input.settings && typeof input.settings === 'object')
    db.settingsByUser[actorId] = { theme: String(input.settings.theme || 'Dreamy').slice(0, 32) };
  for (const g of db.groups)
    for (const m of db.messages.filter((x) => x.groupId === g.id && x.status === 'sent')) {
      if (m.userId !== actorId && m.status === 'sent' && memberOf(actorId, g.id))
        m.status = 'delivered';
    }
}

async function handleApi(req, res, url) {
  if (req.method === 'GET' && url.pathname === '/api/health')
    return respond(res, 200, {
      ok: true,
      service: 'ChatsWrap',
      demoAvailable: !production,
      otpMode: production ? 'provider' : 'development',
      databaseMode: usesPostgres ? 'postgresql' : 'local-demo',
      schoolAccountsAvailable: usesPostgres,
    });
  if (req.method === 'POST' && url.pathname === '/api/auth/request-otp') {
    const b = await bodyJson(req, 4096),
      contact = normalizeContact(b.method, b.contact);
    const result = issueOtp(contact, b.method),
      challenge = otpChallenges.get(result.challengeId);
    try {
      await deliverOtp(contact, b.method, result.code);
    } catch (error) {
      otpChallenges.delete(result.challengeId);
      throw error;
    }
    const { code, ...publicResult } = result;
    return respond(res, 200, {
      ...publicResult,
      ...(!production ? { developmentCode: code } : {}),
    });
  }
  if (req.method === 'POST' && url.pathname === '/api/auth/verify-otp') {
    const b = await bodyJson(req, 4096),
      challenge = verifyOtp(b.challengeId, b.code);
    if (challenge.intent && challenge.intent !== 'login')
      throw httpError(400, 'That code is for a different verification request.');
    let user = await findUserByContact(challenge.method, challenge.contact);
    if (!user) {
      if (!usesPostgres)
        throw httpError(
          503,
          'Creating or joining a school requires PostgreSQL. Configure DATABASE_URL to continue.',
        );

      user = {
        id: id('u'),
        name: assertText(String(b.name || 'Student'), 40),
        email: challenge.method === 'email' ? challenge.contact : '',
        phone: challenge.method === 'phone' ? challenge.contact : '',
        color: ['#805fe4', '#52a88b', '#e88763', '#4f89cf', '#ce6c99'][randomInt(0, 5)],
      };
      const schoolName = String(b.schoolName || '').trim();
      const schoolInviteCode = String(b.schoolInviteCode || '')
        .trim()
        .toUpperCase();
      if (Boolean(schoolName) === Boolean(schoolInviteCode))
        throw httpError(
          400,
          'Enter a school name to create a school, or a school invite code to join one.',
        );
      if (schoolInviteCode && !/^[A-Z0-9-]{6,20}$/.test(schoolInviteCode))
        throw httpError(400, 'Enter a valid school invite code.');
      const role = b.schoolRole === 'Teacher' ? 'Teacher' : 'Student';
      const created = await createSchoolAccount({
        user,
        schoolName: schoolName ? assertText(schoolName, 120) : null,
        inviteCode: schoolInviteCode || null,
        role,
      });
      if (!created)
        throw httpError(404, 'That school invite code was not found. Check it and try again.');
      user = created.user;
    }
    await setSession(res, user.id);
    return respond(res, 200, { user: { id: user.id, name: user.name } });
  }
  if (req.method === 'POST' && url.pathname === '/api/auth/demo-login') {
    if (production) throw httpError(404, 'Not found.');
    await setSession(res, 'u1');
    return respond(res, 200, { user: { id: 'u1', name: 'Maya Chen' } });
  }
  if (req.method === 'POST' && url.pathname === '/api/auth/logout') {
    await clearSession(req, res);
    return respond(res, 200, { ok: true });
  }
  const actor = currentUser(req);
  if (!actor) throw httpError(401, 'Sign in to continue.');
  if (req.method === 'POST' && url.pathname === '/api/profile/request-contact-otp') {
    const b = await bodyJson(req, 4096),
      contact = normalizeContact(b.method, b.contact);
    if (
      db.users.some(
        (u) =>
          u.id !== actor.id &&
          (b.method === 'email' ? u.email?.toLowerCase() === contact : u.phone === contact),
      )
    )
      throw httpError(409, 'That contact is already linked to another account.');
    const result = issueOtp(contact, b.method, 'change-contact', actor.id);
    try {
      await deliverOtp(contact, b.method, result.code);
    } catch (error) {
      otpChallenges.delete(result.challengeId);
      throw error;
    }
    const { code, ...publicResult } = result;
    return respond(res, 200, {
      ...publicResult,
      ...(!production ? { developmentCode: code } : {}),
    });
  }
  if (req.method === 'POST' && url.pathname === '/api/profile/verify-contact-otp') {
    const b = await bodyJson(req, 4096),
      challenge = verifyOtp(b.challengeId, b.code);
    if (challenge.intent !== 'change-contact' || challenge.userId !== actor.id)
      throw httpError(400, 'That verification code is for a different request.');
    const linkedUser = await findUserByContact(challenge.method, challenge.contact);
    if (linkedUser && linkedUser.id !== actor.id)
      throw httpError(409, 'That contact is already linked to another account.');
    if (
      db.users.some(
        (u) =>
          u.id !== actor.id &&
          (challenge.method === 'email'
            ? u.email?.toLowerCase() === challenge.contact
            : u.phone === challenge.contact),
      )
    )
      throw httpError(409, 'That contact is already linked to another account.');
    const target = db.users.find((u) => u.id === actor.id);
    if (challenge.method === 'email') target.email = challenge.contact;
    else target.phone = challenge.contact;
    await persist();
    return respond(res, 200, { ok: true });
  }
  if (req.method === 'GET' && url.pathname === '/api/bootstrap') {
    let changed = refreshExpiredSampleMeetings();
    const gids = new Set(db.groups.filter((g) => g.members.includes(actor.id)).map((g) => g.id));
    for (const m of db.messages)
      if (gids.has(m.groupId) && m.userId !== actor.id && m.status === 'sent') {
        m.status = 'delivered';
        changed = true;
      }
    for (const d of db.dms)
      if (d.members.includes(actor.id))
        for (const m of d.messages)
          if (m.userId !== actor.id && m.status === 'sent') {
            m.status = 'delivered';
            changed = true;
          }
    if (changed) await persist();
    return respond(res, 200, bootstrap(actor.id));
  }
  if (req.method === 'POST' && url.pathname === '/api/groups/join') {
    const b = await bodyJson(req, 4096),
      code = String(b.code || '')
        .trim()
        .toUpperCase();
    const g = db.groups.find((x) => x.joinCode === code);
    if (!g) throw httpError(404, 'That classroom invite code was not found.');
    if (!g.members.includes(actor.id)) {
      g.members.push(actor.id);
      await persist();
    }
    return respond(res, 200, { groupId: g.id });
  }
  const groupRead = url.pathname.match(/^\/api\/groups\/([\w-]+)\/read$/);
  if (req.method === 'POST' && groupRead) {
    const gid = groupRead[1];
    if (!memberOf(actor.id, gid)) throw httpError(403, 'You are not a member of this classroom.');
    for (const m of db.messages.filter((x) => x.groupId === gid && x.userId !== actor.id)) {
      m.readBy ||= [];
      if (!m.readBy.includes(actor.id)) m.readBy.push(actor.id);
      m.status = 'read';
    }
    await persist();
    return respond(res, 200, { ok: true });
  }
  const dmRead = url.pathname.match(/^\/api\/dms\/([\w-]+)\/read$/);
  if (req.method === 'POST' && dmRead) {
    const d = db.dms.find((x) => x.id === dmRead[1]);
    if (!d?.members.includes(actor.id)) throw httpError(404, 'Conversation not found.');
    for (const m of d.messages.filter((x) => x.userId !== actor.id)) {
      m.readBy ||= [];
      if (!m.readBy.includes(actor.id)) m.readBy.push(actor.id);
      m.status = 'read';
    }
    await persist();
    return respond(res, 200, { ok: true });
  }
  if (req.method === 'PUT' && url.pathname === '/api/state') {
    const input = await bodyJson(req);
    const backup = structuredClone(getCurrentState());
    try {
      mergeSnapshot(input, actor.id);
      await persist();
      return respond(res, 200, { ok: true });
    } catch (e) {
      Object.assign(getCurrentState(), backup);
      throw e;
    }
  }
  throw httpError(404, 'API route not found.');
}

const mimeTypes = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.md': 'text/markdown; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
};
const staticFiles = new Map([
  ['/index.html', path.join(root, 'index.html')],
  ['/app.js', path.join(root, 'app.js')],
  ['/styles.css', path.join(root, 'styles.css')],
  ['/logo.svg', path.join(root, 'logo.svg')],
  ['/logo-dark.svg', path.join(root, 'logo-dark.svg')],
  ['/favicon.svg', path.join(root, 'favicon.svg')],
  [
    '/emoji-data.json',
    path.join(root, 'node_modules', 'emoji-picker-element-data', 'en', 'emojibase', 'data.json'),
  ],
  [
    '/node_modules/emoji-picker-element/index.js',
    path.join(root, 'node_modules', 'emoji-picker-element', 'index.js'),
  ],
  [
    '/node_modules/emoji-picker-element/picker.js',
    path.join(root, 'node_modules', 'emoji-picker-element', 'picker.js'),
  ],
  [
    '/node_modules/emoji-picker-element/database.js',
    path.join(root, 'node_modules', 'emoji-picker-element', 'database.js'),
  ],
]);
const server = http.createServer(async (req, res) => {
  try {
    const url = new URL(req.url, 'http://localhost');
    if (url.pathname === '/api/health') return await handleApi(req, res, url);
    if (url.pathname.startsWith('/api/'))
      return await withRequestDatabase(req, () => handleApi(req, res, url));
    if (req.method !== 'GET' && req.method !== 'HEAD') throw httpError(405, 'Method not allowed.');
    let pathname = decodeURIComponent(url.pathname);
    if (pathname === '/') pathname = '/index.html';
    const target = staticFiles.get(pathname);
    if (!target) throw httpError(404, 'Not found.');
    const content = await readFile(target);
    const etag =
      pathname === '/emoji-data.json'
        ? `"${createHash('sha256').update(content).digest('hex')}"`
        : undefined;
    res.writeHead(200, {
      'Content-Type': mimeTypes[path.extname(target)] || 'application/octet-stream',
      'X-Content-Type-Options': 'nosniff',
      'X-Frame-Options': 'SAMEORIGIN',
      'Referrer-Policy': 'same-origin',
      'Content-Security-Policy': [
        "default-src 'self'",
        "script-src 'self'",
        "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
        "font-src 'self' https://fonts.gstatic.com",
        "img-src 'self' data:",
        "media-src 'self' data:",
        "connect-src 'self'",
        "object-src 'none'",
        "base-uri 'self'",
        "frame-ancestors 'self'",
      ].join('; '),
      'Cache-Control': 'no-cache',
      ...(etag ? { ETag: etag } : {}),
    });
    res.end(req.method === 'HEAD' ? undefined : content);
  } catch (e) {
    if (res.headersSent) {
      res.destroy();
      return;
    }
    const status = e.status || (e.code === '23505' ? 409 : 500);
    const message = e.status
      ? e.message
      : e.code === '23505'
        ? 'That contact or invite code is already in use.'
        : 'Server error.';
    respond(res, status, { error: message });
    if (!e.status) console.error(e);
  }
});
server.listen(port, host, () => console.log(`ChatsWrap listening on http://localhost:${port}`));
for (const interval of [60000])
  setInterval(() => {
    const now = Date.now();
    for (const [id, x] of otpChallenges) if (x.expires < now) otpChallenges.delete(id);
    db.stories = db.stories.filter((s) => s.expires > now);
  }, interval).unref();
