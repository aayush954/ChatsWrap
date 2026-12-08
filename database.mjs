import { AsyncLocalStorage } from 'node:async_hooks';
import { createHash, randomBytes } from 'node:crypto';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import pg from 'pg';

const { Pool } = pg;
const root = path.dirname(fileURLToPath(import.meta.url));
const storage = new AsyncLocalStorage();
const pool = process.env.DATABASE_URL
  ? new Pool({
      connectionString: process.env.DATABASE_URL,
      max: Number(process.env.DATABASE_POOL_SIZE || 10),
    })
  : null;
let localState;

export const usesPostgres = Boolean(pool);
export const db = new Proxy(
  {},
  {
    get(_target, property) {
      return (storage.getStore()?.db || localState)?.[property];
    },
    set(_target, property, value) {
      const state = storage.getStore()?.db || localState;
      if (!state) throw new Error('The data store has not been initialized.');
      state[property] = value;
      return true;
    },
  },
);

export function setLocalState(state) {
  localState = state;
}

export function getCurrentState() {
  return storage.getStore()?.db || localState;
}

export async function initializeDatabase(starter) {
  if (!pool) return;

  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    const migration = await readFile(path.join(root, 'migrations', '001_initial.sql'), 'utf8');
    await client.query(migration);

    if (process.env.NODE_ENV !== 'production') {
      const sample = starter();
      const schoolId = 'demo-school';
      const ownerId = 'u3';
      await client.query(
        `INSERT INTO schools (id, name, invite_code, owner_user_id)
         VALUES ($1, $2, $3, $4)
         ON CONFLICT (id) DO NOTHING`,
        [schoolId, 'ChatsWrap Sample School', 'DEMO-SCHOOL', ownerId],
      );
      for (const user of sample.users) {
        await client.query(
          `INSERT INTO users (id, school_id, name, email, phone, role, color)
           VALUES ($1, $2, $3, NULLIF($4, ''), NULLIF($5, ''), $6, $7)
           ON CONFLICT (id) DO NOTHING`,
          [user.id, schoolId, user.name, user.email || '', user.phone || '', user.role, user.color],
        );
      }
      const state = { ...sample };
      delete state.users;
      delete state.sessions;
      await client.query(
        `INSERT INTO school_state (school_id, state)
         VALUES ($1, $2::jsonb)
         ON CONFLICT (school_id) DO NOTHING`,
        [schoolId, JSON.stringify(state)],
      );
    }

    await client.query('COMMIT');
  } catch (error) {
    await client.query('ROLLBACK');
    throw error;
  } finally {
    client.release();
  }
}

export async function withRequestDatabase(req, callback) {
  if (!pool) return storage.run({ db: localState }, callback);

  const client = await pool.connect();
  const context = { client, db: emptyState(), school: null, actor: null };
  try {
    await client.query('BEGIN');
    const token = getSessionToken(req);
    if (token) {
      const tokenHash = hashSessionToken(token);
      const sessionResult = await client.query(
        `SELECT s.user_id, s.school_id, s.expires_at,
                u.name, u.email, u.phone, u.role, u.color, u.avatar,
                sc.name AS school_name, sc.invite_code, sc.owner_user_id,
                sc.trial_started_at, sc.trial_ends_at, sc.billing_status,
                sc.billing_cycle, sc.monthly_plan_id, sc.annual_plan_id,
                sc.monthly_price_paise, sc.annual_price_paise,
                sc.razorpay_subscription_id, sc.subscription_classroom_count,
                sc.subscription_start_at, sc.subscription_short_url
         FROM sessions s
         JOIN users u ON u.id = s.user_id AND u.school_id = s.school_id
         JOIN schools sc ON sc.id = s.school_id
         WHERE s.token_hash = $1 AND s.expires_at > NOW()`,
        [tokenHash],
      );
      const session = sessionResult.rows[0];
      if (session) {
        const [stateResult, usersResult] = await Promise.all([
          client.query('SELECT state FROM school_state WHERE school_id = $1 FOR UPDATE', [
            session.school_id,
          ]),
          client.query(
            `SELECT id, name, email, phone, role, color, avatar
             FROM users WHERE school_id = $1 ORDER BY id`,
            [session.school_id],
          ),
        ]);
        if (!stateResult.rows[0]) throw new Error('The school data record is missing.');
        context.db = {
          ...emptyState(),
          ...stateResult.rows[0].state,
          users: usersResult.rows.map(mapUser),
          sessions: {
            [tokenHash]: {
              userId: session.user_id,
              schoolId: session.school_id,
              expires: new Date(session.expires_at).getTime(),
            },
          },
        };
        context.school = {
          id: session.school_id,
          name: session.school_name,
          inviteCode: session.invite_code,
          ownerUserId: session.owner_user_id,
          trialStartedAt: session.trial_started_at,
          trialEndsAt: session.trial_ends_at,
          billingStatus: session.billing_status,
          billingCycle: session.billing_cycle,
          monthlyPlanId: session.monthly_plan_id,
          annualPlanId: session.annual_plan_id,
          monthlyPricePaise: session.monthly_price_paise,
          annualPricePaise: session.annual_price_paise,
          razorpaySubscriptionId: session.razorpay_subscription_id,
          subscriptionClassroomCount: session.subscription_classroom_count,
          subscriptionStartAt: session.subscription_start_at,
          subscriptionShortUrl: session.subscription_short_url,
        };
        context.db.school = context.school;
        context.actor = context.db.users.find((user) => user.id === session.user_id) || null;
      } else {
        await client.query('DELETE FROM sessions WHERE token_hash = $1', [tokenHash]);
      }
    }

    const result = await storage.run(context, callback);
    await client.query('COMMIT');
    return result;
  } catch (error) {
    await client.query('ROLLBACK').catch(() => {});
    throw error;
  } finally {
    client.release();
  }
}

export async function findUserByContact(method, contact) {
  const context = storage.getStore();
  if (!pool) {
    return (localState?.users || []).find((user) =>
      method === 'email' ? user.email?.toLowerCase() === contact : user.phone === contact,
    );
  }
  if (!context?.client) throw new Error('Database request context is unavailable.');

  const field = method === 'email' ? 'email' : 'phone';
  const result = await context.client.query(
    `SELECT id, school_id, name, email, phone, role, color, avatar
     FROM users WHERE ${field} = $1 LIMIT 1`,
    [contact],
  );
  return result.rows[0] ? mapUser(result.rows[0]) : null;
}

export async function findUserById(userId) {
  const context = storage.getStore();
  if (!pool) return (localState?.users || []).find((user) => user.id === userId) || null;
  if (!context?.client) throw new Error('Database request context is unavailable.');

  const result = await context.client.query(
    `SELECT id, school_id, name, email, phone, role, color, avatar
     FROM users WHERE id = $1`,
    [userId],
  );
  return result.rows[0] ? mapUser(result.rows[0]) : null;
}

export async function createSchoolAccount({ user, schoolName, inviteCode, role }) {
  const context = storage.getStore();
  if (!pool || !context?.client)
    throw new Error('PostgreSQL is required to create school accounts.');

  if (inviteCode) {
    const result = await context.client.query(
      'SELECT id, name, invite_code, owner_user_id FROM schools WHERE invite_code = $1',
      [inviteCode],
    );
    const school = result.rows[0];
    if (!school) return null;
    const account = { ...user, schoolId: school.id, role };
    await insertUser(context.client, account);
    return { user: account, school: mapSchool(school) };
  }

  const schoolId = `school_${randomBytes(12).toString('hex')}`;
  let code;
  for (let attempt = 0; attempt < 5; attempt++) {
    code = randomBytes(5).toString('hex').toUpperCase();
    const exists = await context.client.query('SELECT 1 FROM schools WHERE invite_code = $1', [
      code,
    ]);
    if (!exists.rowCount) break;
    code = null;
  }
  if (!code) throw new Error('Could not generate a unique school invite code.');

  const account = { ...user, schoolId, role: 'School Admin' };
  const schoolResult = await context.client.query(
    `INSERT INTO schools (id, name, invite_code, owner_user_id)
     VALUES ($1, $2, $3, $4)
     RETURNING id, name, invite_code, owner_user_id, trial_started_at, trial_ends_at`,
    [schoolId, schoolName, code, account.id],
  );
  await insertUser(context.client, account);
  await context.client.query(`INSERT INTO school_state (school_id, state) VALUES ($1, $2::jsonb)`, [
    schoolId,
    JSON.stringify(emptyState()),
  ]);
  return { user: account, school: mapSchool(schoolResult.rows[0]) };
}

export async function createSession(user, tokenHash, expiresAt) {
  const context = storage.getStore();
  if (!pool) {
    localState.sessions[tokenHash] = {
      userId: user.id,
      schoolId: user.schoolId || null,
      expires: expiresAt,
    };
    return;
  }
  if (!context?.client) throw new Error('Database request context is unavailable.');
  await context.client.query(
    `INSERT INTO sessions (token_hash, user_id, school_id, expires_at)
     VALUES ($1, $2, $3, to_timestamp($4 / 1000.0))`,
    [tokenHash, user.id, user.schoolId, expiresAt],
  );
}

export async function deleteSession(tokenHash) {
  const context = storage.getStore();
  if (!pool) {
    delete localState.sessions[tokenHash];
    return;
  }
  if (!context?.client) throw new Error('Database request context is unavailable.');
  await context.client.query('DELETE FROM sessions WHERE token_hash = $1', [tokenHash]);
}

export async function persistCurrentState() {
  const context = storage.getStore();
  if (!pool || !context?.client || !context.school) return false;

  const state = { ...context.db };
  delete state.users;
  delete state.sessions;
  delete state.school;
  await context.client.query(
    'UPDATE school_state SET state = $2::jsonb, updated_at = NOW() WHERE school_id = $1',
    [context.school.id, JSON.stringify(state)],
  );
  for (const user of context.db.users) {
    await context.client.query(
      `UPDATE users
       SET name = $3, email = NULLIF($4, ''), phone = NULLIF($5, ''),
           role = $6, color = $7, avatar = $8
       WHERE id = $1 AND school_id = $2`,
      [
        user.id,
        context.school.id,
        user.name,
        user.email || '',
        user.phone || '',
        user.role,
        user.color,
        user.avatar || null,
      ],
    );
  }
  return true;
}

export async function saveUserContact(userId, method, contact) {
  const context = storage.getStore();
  if (!pool || !context?.client) return false;
  const field = method === 'email' ? 'email' : 'phone';
  await context.client.query(`UPDATE users SET ${field} = $2 WHERE id = $1 AND school_id = $3`, [
    userId,
    contact,
    context.school.id,
  ]);
  return true;
}

export async function saveSchoolQuote(schoolId, quote) {
  const context = storage.getStore();
  if (!context?.client) throw new Error('Database request context is unavailable.');
  const result = await context.client.query(
    `UPDATE schools
     SET monthly_price_paise = $2, annual_price_paise = $3,
         monthly_plan_id = $4, annual_plan_id = $5, billing_status = 'quoted'
     WHERE id = $1 AND razorpay_subscription_id IS NULL
     RETURNING id`,
    [
      schoolId,
      quote.monthlyPricePaise,
      quote.annualPricePaise,
      quote.monthlyPlanId,
      quote.annualPlanId,
    ],
  );
  return result.rowCount > 0;
}

export async function schoolCanReceiveQuote(schoolId) {
  const context = storage.getStore();
  if (!context?.client) throw new Error('Database request context is unavailable.');
  const result = await context.client.query(
    'SELECT id, razorpay_subscription_id FROM schools WHERE id = $1',
    [schoolId],
  );
  return result.rows[0] || null;
}

export async function saveSchoolSubscription(schoolId, subscription) {
  const context = storage.getStore();
  if (!context?.client) throw new Error('Database request context is unavailable.');
  const result = await context.client.query(
    `UPDATE schools
     SET billing_status = 'pending_authorization', billing_cycle = $2,
         razorpay_subscription_id = $3, subscription_classroom_count = $4,
         subscription_start_at = to_timestamp($5), subscription_short_url = $6,
         trial_started_at = NULL, trial_ends_at = NULL
     WHERE id = $1 AND razorpay_subscription_id IS NULL
     RETURNING id`,
    [
      schoolId,
      subscription.billingCycle,
      subscription.id,
      subscription.classroomCount,
      subscription.startAt,
      subscription.shortUrl,
    ],
  );
  return result.rowCount > 0;
}

export async function saveSubscriptionTrialStart(schoolId, startAt) {
  const context = storage.getStore();
  if (!context?.client) throw new Error('Database request context is unavailable.');
  await context.client.query(
    `UPDATE schools
     SET billing_status = 'trialing', trial_started_at = to_timestamp($2 - 14 * 86400),
         trial_ends_at = to_timestamp($2), subscription_start_at = to_timestamp($2)
     WHERE id = $1`,
    [schoolId, startAt],
  );
  if (context.school) {
    context.school.billingStatus = 'trialing';
    context.school.trialStartedAt = new Date((startAt - 14 * 86400) * 1000);
    context.school.trialEndsAt = new Date(startAt * 1000);
    context.school.subscriptionStartAt = new Date(startAt * 1000);
  }
  if (context.db.school) context.db.school = context.school;
}

export async function updateSubscriptionClassroomCount(schoolId, count) {
  const context = storage.getStore();
  if (!context?.client) throw new Error('Database request context is unavailable.');
  await context.client.query('UPDATE schools SET subscription_classroom_count = $2 WHERE id = $1', [
    schoolId,
    count,
  ]);
  if (context.school) context.school.subscriptionClassroomCount = count;
  if (context.db.school) context.db.school.subscriptionClassroomCount = count;
}

export async function applyRazorpayWebhook(eventId, eventType, subscription, eventCreatedAt) {
  const context = storage.getStore();
  if (!context?.client) throw new Error('Database request context is unavailable.');
  const inserted = await context.client.query(
    `INSERT INTO razorpay_webhook_events (event_id, event_type, subscription_id)
     VALUES ($1, $2, $3)
     ON CONFLICT (event_id) DO NOTHING`,
    [eventId, eventType, subscription.id || null],
  );
  if (!inserted.rowCount) return false;

  const statusByEvent = {
    'subscription.authenticated': 'trialing',
    'subscription.activated': 'active',
    'subscription.charged': 'active',
    'subscription.halted': 'past_due',
    'subscription.cancelled': 'cancelled',
    'subscription.completed': 'completed',
    'subscription.paused': 'paused',
    'subscription.resumed': 'active',
  };
  const status = statusByEvent[eventType];
  if (!status || !subscription.id) return true;

  const updated = await context.client.query(
    `UPDATE schools
     SET billing_status = $2,
         trial_started_at = CASE
           WHEN $2 = 'trialing' THEN COALESCE(trial_started_at, to_timestamp($4 - 14 * 86400))
           ELSE trial_started_at
         END,
         trial_ends_at = CASE
           WHEN $2 = 'trialing' THEN to_timestamp($4)
           ELSE trial_ends_at
         END,
         subscription_start_at = CASE
           WHEN $2 = 'trialing' THEN to_timestamp($4)
           ELSE subscription_start_at
         END,
         razorpay_customer_id = COALESCE($3, razorpay_customer_id)
     WHERE razorpay_subscription_id = $1
     RETURNING id`,
    [subscription.id, status, subscription.customer_id || null, eventCreatedAt],
  );
  if (!updated.rowCount) {
    await context.client.query('DELETE FROM razorpay_webhook_events WHERE event_id = $1', [
      eventId,
    ]);
    return false;
  }
  return true;
}

export async function closeDatabase() {
  if (pool) await pool.end();
}

function getSessionToken(req) {
  return Object.fromEntries(
    (req.headers.cookie || '')
      .split(';')
      .map((value) => value.trim())
      .filter(Boolean)
      .map((value) => {
        const index = value.indexOf('=');
        return [value.slice(0, index), decodeURIComponent(value.slice(index + 1))];
      }),
  ).cw_session;
}

function hashSessionToken(token) {
  return createHash('sha256')
    .update(token || '')
    .digest('hex');
}

function mapUser(row) {
  return {
    id: row.id,
    schoolId: row.school_id || row.schoolId,
    name: row.name,
    email: row.email || '',
    phone: row.phone || '',
    role: row.role,
    color: row.color,
    ...(row.avatar ? { avatar: row.avatar } : {}),
  };
}

function mapSchool(row) {
  return {
    id: row.id,
    name: row.name,
    inviteCode: row.invite_code,
    ownerUserId: row.owner_user_id,
    trialStartedAt: row.trial_started_at,
    trialEndsAt: row.trial_ends_at,
    billingStatus: row.billing_status,
    billingCycle: row.billing_cycle,
    monthlyPlanId: row.monthly_plan_id,
    annualPlanId: row.annual_plan_id,
    monthlyPricePaise: row.monthly_price_paise,
    annualPricePaise: row.annual_price_paise,
    razorpaySubscriptionId: row.razorpay_subscription_id,
    subscriptionClassroomCount: row.subscription_classroom_count || 0,
    subscriptionStartAt: row.subscription_start_at,
    subscriptionShortUrl: row.subscription_short_url,
  };
}

async function insertUser(client, user) {
  await client.query(
    `INSERT INTO users (id, school_id, name, email, phone, role, color, avatar)
     VALUES ($1, $2, $3, NULLIF($4, ''), NULLIF($5, ''), $6, $7, $8)`,
    [
      user.id,
      user.schoolId,
      user.name,
      user.email || '',
      user.phone || '',
      user.role,
      user.color,
      user.avatar || null,
    ],
  );
}

function emptyState() {
  return {
    users: [],
    groups: [],
    messages: [],
    stories: [],
    meetings: [],
    polls: [],
    games: [],
    dms: [],
    settingsByUser: {},
    sessions: {},
  };
}
