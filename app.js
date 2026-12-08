(() => {
  const colors = ['#805fe4', '#52a88b', '#e88763', '#4f89cf', '#ce6c99', '#e3b34f'];
  const themes = [
    { name: 'Dreamy', css: 'linear-gradient(140deg,#faf8ff,#fff8fc)' },
    { name: 'Lavender', css: 'linear-gradient(140deg,#eee8ff,#faf5ff)' },
    { name: 'Ocean', css: 'linear-gradient(140deg,#e6f4fa,#f0fbff)' },
    { name: 'Peach', css: 'linear-gradient(140deg,#fff0e5,#fff8f1)' },
    { name: 'Mint', css: 'linear-gradient(140deg,#e6f7ee,#f4fff7)' },
    { name: 'Night', css: 'linear-gradient(140deg,#25263c,#343251)' },
  ];
  const initial = {
    currentUser: 'u1',
    users: [
      {
        id: 'u1',
        name: 'Maya Chen',
        email: 'maya.chen@gmail.com',
        phone: '+1 555 010 2784',
        role: 'Student',
        color: '#df7a8d',
      },
      {
        id: 'u2',
        name: 'Avery Johnson',
        email: 'avery.j@gmail.com',
        phone: '+1 555 010 1042',
        role: 'Student',
        color: '#5da9a0',
      },
      {
        id: 'u3',
        name: 'Mr. Patel',
        email: 'rpatel@school.edu',
        phone: '+1 555 010 8870',
        role: 'Teacher',
        color: '#7d69d9',
      },
      {
        id: 'u4',
        name: 'Leo Kim',
        email: 'leo.kim@gmail.com',
        phone: '+1 555 010 6618',
        role: 'Student',
        color: '#d7904f',
      },
      {
        id: 'u5',
        name: 'Sofia Rivera',
        email: 'sofia.r@gmail.com',
        phone: '+1 555 010 2260',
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
      },
      {
        id: 'm2',
        groupId: 'g1',
        userId: 'u2',
        text: 'I spotted a tiny fern unfurling on my walk. I’ll bring a photo!',
        time: Date.now() - 2900000,
      },
      {
        id: 'm3',
        groupId: 'g1',
        userId: 'u1',
        text: 'That sounds so cool. We found some moss near the library too.',
        time: Date.now() - 2100000,
      },
      {
        id: 'm4',
        groupId: 'g2',
        userId: 'u5',
        text: 'Studio is open after school today if anyone wants to paint together.',
        time: Date.now() - 7800000,
      },
      {
        id: 'm5',
        groupId: 'g3',
        userId: 'u4',
        text: 'Made a tiny study playlist for our Friday review. Sharing it soon!',
        time: Date.now() - 6500000,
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
        date: futureDate(1),
        time: '10:30',
        description: 'Bring one thing you noticed growing outdoors.',
        creatorId: 'u3',
      },
      {
        id: 'mt2',
        groupId: 'g2',
        title: 'Open studio afternoon',
        date: futureDate(2),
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
    settings: { theme: 'Dreamy' },
  };
  function futureDate(days) {
    const d = new Date();
    d.setDate(d.getDate() + days);
    return [
      d.getFullYear(),
      String(d.getMonth() + 1).padStart(2, '0'),
      String(d.getDate()).padStart(2, '0'),
    ].join('-');
  }
  let data = structuredClone(initial),
    page = 'home',
    activeGroup = 'g1',
    activeThread = null,
    modal = null,
    replyTo = null,
    toastTimer,
    authChallenge = null,
    authDevCode = null,
    pendingContactChallenge = null,
    saveQueue = Promise.resolve(),
    refreshTimer = null,
    cameraStream = null,
    cameraRequestId = 0,
    cameraFacingMode = 'environment';
  const app = document.getElementById('app'),
    toastNode = document.getElementById('toast');
  const stickerDefinitions = [
    { id: 'well-done', label: 'Well done', title: 'Well done!', color: '#087f68' },
    { id: 'great-idea', label: 'Great idea', title: 'Great idea', color: '#7359dd' },
    { id: 'you-got-this', label: 'You got this', title: 'You got this', color: '#d66c4b' },
    { id: 'thank-you', label: 'Thank you', title: 'Thank you', color: '#3478a8' },
  ];
  let appearance = 'system',
    appearanceStorageAvailable = true;
  try {
    const savedAppearance = localStorage.getItem('chatswrap-appearance');
    if (['system', 'light', 'dark'].includes(savedAppearance)) appearance = savedAppearance;
  } catch {
    appearanceStorageAvailable = false;
  }
  async function requestJSON(url, options = {}) {
    const response = await fetch(url, {
      credentials: 'same-origin',
      cache: 'no-store',
      ...options,
      headers: { 'Content-Type': 'application/json', ...(options.headers || {}) },
    });
    let result = {};
    try {
      result = await response.json();
    } catch {}
    if (!response.ok) {
      const error = new Error(result.error || 'The server could not complete that request.');
      error.status = response.status;
      throw error;
    }
    return result;
  }
  async function hydrateState() {
    const next = await requestJSON('/api/bootstrap');
    data = next;
    activeGroup = data.groups.some((g) => g.id === activeGroup)
      ? activeGroup
      : data.groups[0]?.id || null;
    page = page === 'dm' && !data.dms.some((d) => d.id === activeThread) ? 'home' : page;
    render();
    if (!refreshTimer) refreshTimer = setInterval(pollState, 4000);
    return data;
  }
  function save() {
    const snapshot = JSON.stringify(data);
    saveQueue = saveQueue
      .then(() => requestJSON('/api/state', { method: 'PUT', body: snapshot }))
      .catch(async (error) => {
        toast(
          error.status === 401
            ? 'Your session expired. Sign in again.'
            : `Could not sync with the server: ${error.message}`,
        );
        if (error.status === 401) {
          data.currentUser = null;
          render();
        } else {
          try {
            const fresh = await requestJSON('/api/bootstrap');
            data = fresh;
            render();
          } catch {}
        }
      });
    return saveQueue;
  }
  function uid(prefix = 'id') {
    return prefix + '_' + Math.random().toString(36).slice(2, 9);
  }
  const me = () => data.users.find((u) => u.id === data.currentUser) || data.users[0];
  const group = (id = activeGroup) => data.groups.find((g) => g.id === id);
  const user = (id) =>
    data.users.find((u) => u.id === id) || {
      id,
      name: 'Former member',
      color: '#9b9bab',
      role: 'Student',
    };
  const isAdmin = (g = group()) => !!g?.admins.includes(me().id);
  const safe = (s) =>
    String(s ?? '').replace(
      /[&<>"']/g,
      (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c],
    );
  const sampleContentCopy = {
    m1: 'Good morning, everyone! Don’t forget to bring your plant observations for tomorrow.',
    m3: 'That sounds so cool. We found some moss near the library too.',
    m4: 'Studio is open after school today if anyone wants to paint together.',
    s1: 'Little wins count too.',
    s2: 'Our seedling experiment is looking great. New leaves every day!',
    s3: 'A peek at what we’re making in art club this week.',
  };
  function displayContent(id, text) {
    return sampleContentCopy[id] || text || '';
  }
  const initials = (n) =>
    String(n || '?')
      .split(/\s+/)
      .slice(0, 2)
      .map((x) => x[0])
      .join('')
      .toUpperCase();
  function avatar(u, size = '') {
    return u.avatar
      ? `<img class="avatar ${size}" alt="${safe(u.name)}" src="${safe(u.avatar)}">`
      : `
        <span
          class="avatar avatar-placeholder ${size}"
          role="img"
          aria-label="${safe(u.name)}"
        >
          <svg class="avatar-icon" viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="12" cy="8" r="4" />
            <path d="M4.5 21a7.5 7.5 0 0 1 15 0z" />
          </svg>
        </span>
      `;
  }
  function groupMark(g) {
    const label = String(g?.name || 'Classroom').replace(/[·•]/g, ' ');
    return `<span class="group-mark" aria-hidden="true">${safe(initials(label))}</span>`;
  }
  function stickerArtwork(sticker) {
    const definition = stickerDefinitions.find((item) => item.id === sticker);
    if (!definition) return '';
    return `
      <svg
        viewBox="0 0 180 120"
        role="img"
        aria-label="${safe(definition.label)} sticker"
      >
        <path
          d="M22 18h136a10 10 0 0 1 10 10v50a10 10 0 0 1-10 10h-70l-27 21v-21H22a10 10 0 0 1-10-10V28a10 10 0 0 1 10-10z"
          fill="${definition.color}"
        />
        <path
          d="m43 52 10 10 19-21"
          fill="none"
          stroke="#fff"
          stroke-width="7"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
        <text
          x="88"
          y="65"
          text-anchor="middle"
          fill="#fff"
          font-family="system-ui,sans-serif"
          font-size="16"
          font-weight="700"
        >${safe(definition.title)}</text>
      </svg>
    `;
  }
  function applyAppearance() {
    document.documentElement.dataset.appearance = appearance;
    const isDark =
      appearance === 'dark' ||
      (appearance === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches);
    document.documentElement.classList.toggle('dark-mode', isDark);
    syncBrandLogos();
    document.querySelectorAll('emoji-picker').forEach((picker) => {
      picker.classList.toggle('dark', isDark);
      picker.classList.toggle('light', !isDark);
    });
  }
  function syncBrandLogos() {
    const logoSource = document.documentElement.classList.contains('dark-mode')
      ? '/logo-dark.svg'
      : '/logo.svg';
    document.querySelectorAll('.brand-logo, .brand-lockup').forEach((logo) => {
      if (logo.getAttribute('src') !== logoSource) logo.setAttribute('src', logoSource);
    });
  }
  function composerPopovers(active = '') {
    const buttons = [
      ['choose-photo', 'image', 'Photos'],
      ['choose-camera', 'camera', 'Camera'],
      ['choose-file', 'file', 'Files'],
      ['toggle-stickers', 'sticker', 'Stickers'],
    ];
    const attachments = buttons
      .map(
        ([action, icon, label]) =>
          `
            <button
              type="button"
              class="attachment-option"
              data-action="${action}"
              ${action === 'toggle-stickers' ? 'aria-controls="sticker-picker" aria-expanded="false"' : ''}
            >
              ${uiIcon(icon)}
              <span>${label}</span>
            </button>
          `,
      )
      .join('');
    const stickers = stickerDefinitions
      .map(
        (sticker) =>
          `
            <button
              type="button"
              class="sticker-choice"
              data-sticker="${sticker.id}"
              aria-label="Send ${sticker.label} sticker"
            >
              ${stickerArtwork(sticker.id)}
              <span>${sticker.label}</span>
            </button>
          `,
      )
      .join('');
    return `
      <div
        class="composer-popover attachment-menu"
        id="attachment-menu"
        role="group"
        aria-label="Attachments"
        ${active === 'attachment-menu' ? '' : 'hidden'}
      >
        ${attachments}
      </div>
      <div
        class="composer-popover emoji-picker"
        id="emoji-picker"
        role="group"
        aria-label="Choose an emoji"
        ${active === 'emoji-picker' ? '' : 'hidden'}
      >
        <div class="picker-heading">Emoji available on this device</div>
        <emoji-picker data-source="/emoji-data.json" locale="en"></emoji-picker>
        <button type="button" class="device-emoji-keyboard" data-action="device-emoji-keyboard">
          Use your device’s emoji keyboard
        </button>
      </div>
      <div
        class="composer-popover sticker-picker"
        id="sticker-picker"
        role="group"
        aria-label="Choose a sticker"
        ${active === 'sticker-picker' ? '' : 'hidden'}
      >
        <div class="picker-heading">Stickers</div>
        <div class="sticker-grid">${stickers}</div>
        <button type="button" class="sticker-upload" data-action="choose-sticker-file">
          ${uiIcon('image')} Add a sticker from your phone
        </button>
      </div>
    `;
  }
  function toggleComposerPopover(id, button) {
    const panel = document.getElementById(id);
    if (!panel) return;
    const shouldOpen = panel.hidden;
    closeComposerPopovers();
    if (shouldOpen) {
      panel.hidden = false;
      button?.setAttribute('aria-expanded', 'true');
    }
  }
  function closeComposerPopovers() {
    document.querySelectorAll('.composer-popover').forEach((item) => (item.hidden = true));
    document
      .querySelectorAll('.composer [aria-expanded]')
      .forEach((item) => item.setAttribute('aria-expanded', 'false'));
  }
  function insertEmoji(emoji) {
    const input = document.getElementById('message-input');
    if (!input) return;
    const start = input.selectionStart;
    const end = input.selectionEnd;
    input.setRangeText(emoji, start, end, 'end');
    input.focus();
    closeComposerPopovers();
  }
  function niceDate(value, opts = { month: 'short', day: 'numeric' }) {
    return new Intl.DateTimeFormat(undefined, opts).format(new Date(value + 'T12:00:00'));
  }
  function niceTime(ts) {
    return new Intl.DateTimeFormat(undefined, { hour: 'numeric', minute: '2-digit' }).format(
      new Date(ts),
    );
  }
  function toast(msg) {
    toastNode.textContent = msg;
    toastNode.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastNode.classList.remove('show'), 2600);
  }
  function activeNav() {
    return page === 'chat' || page === 'dm' ? 'chats' : page;
  }
  function uiIcon(name) {
    const paths = {
      home: '<path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
      chats: [
        '<path d="M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 ',
        'a8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8 ',
        'a8.5 8.5 0 0 1 4.7-7.6 8.4 8.4 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8z"/>',
      ].join(''),
      stories: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/>',
      meetings:
        '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/>',
      polls: '<path d="M4 19V5m0 14h16M8 15v-3m4 3V7m4 8v-5"/>',
      games: [
        '<path d="M6 8h12a4 4 0 0 1 3.8 5l-1 3.5a2 2 0 0 1-3.2 1L15 15H9l-2.6 2.5a2 2 0 0 1-3.2-1L2.2 13A4 4 0 0 1 6 8z"/>',
        '<path d="M7 11v4m-2-2h4m7-1h.01M18 14h.01"/>',
      ].join(''),
      profile: '<circle cx="12" cy="8" r="4"/><path d="M5 21a7 7 0 0 1 14 0"/>',
      bell: '<path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9"/><path d="M10 21h4"/>',
      info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5m0-8h.01"/>',
      palette: [
        '<path d="M12 3a9 9 0 1 0 0 18h1a2 2 0 0 0 1.7-3.1 ',
        '1.7 1.7 0 0 1 1.4-2.6H18a3 3 0 0 0 3-3c0-5.1-4-9.3-9-9.3z"/>',
        '<path d="M7.5 10h.01M10 7h.01M14 7h.01M16.5 10h.01"/>',
      ].join(''),
      plus: '<path d="M12 5v14M5 12h14"/>',
      attach:
        '<path d="m21.4 11.1-8.5 8.5a5 5 0 0 1-7.1-7.1l9.2-9.2a3.5 3.5 0 0 1 5 5l-9.2 9.2a2 2 0 0 1-2.8-2.8l8.5-8.5"/>',
      send: '<path d="m22 2-7 20-4-9-9-4z"/><path d="M22 2 11 13"/>',
      reply: '<path d="m9 17-5-5 5-5"/><path d="M20 18v-2a4 4 0 0 0-4-4H4"/>',
      arrow: '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
      check: '<path d="m5 12 4 4L19 6"/>',
      school: '<path d="m3 9 9-5 9 5-9 5z"/><path d="M7 11v5c3.3 2.7 6.7 2.7 10 0v-5m5-2v7"/>',
      file: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 13h8m-8 4h8"/>',
      image:
        '<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="m21 15-5-5L5 21"/>',
      audio:
        '<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',
      more: '<circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/>',
      smile: '<circle cx="12" cy="12" r="9"/><path d="M8 14s1.5 2 4 2 4-2 4-2M9 9h.01M15 9h.01"/>',
      camera:
        '<path d="M14 4H8L6 7H4a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-2z"/><circle cx="12" cy="13" r="3"/>',
      sticker:
        '<path d="M20 13v5a2 2 0 0 1-2 2H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4h10a3 3 0 0 1 3 3z"/><path d="M20 13h-4a3 3 0 0 0-3 3v4"/>',
      plant:
        '<path d="M12 21v-9"/><path d="M12 14c-6 0-8-4-8-9 5 0 8 2 8 7"/><path d="M12 12c0-5 3-8 8-8 0 5-2 8-8 8"/>',
    };
    return `
      <svg
        class="ui-icon"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="1.8"
        stroke-linecap="round"
        stroke-linejoin="round"
        aria-hidden="true"
      >
        ${paths[name] || ''}
      </svg>
    `;
  }
  function navItems() {
    return [
      ['home', 'home', 'Home'],
      ['chats', 'chats', 'Chats'],
      ['stories', 'stories', 'Stories'],
      ['meetings', 'meetings', 'Meetings'],
      ['polls', 'polls', 'Polls'],
      ['games', 'games', 'Games'],
    ];
  }
  function navBtn(id, ico, label) {
    const badge = id === 'chats' ? '<span class="nav-badge">3</span>' : '';
    return [
      `<button data-nav="${id}" class="${activeNav() === id ? 'active' : ''}">`,
      `<span class="nav-ico">${uiIcon(ico)}</span>`,
      label,
      badge,
      '</button>',
    ].join('');
  }
  function shell(content, title, eyebrow = 'YOUR CLASSROOM, TOGETHER') {
    const nav = navItems()
      .map((n) => navBtn(...n))
      .join('');
    const classroomButtons = data.groups
      .map((g) => {
        const selected = activeNav() === 'chats' && g.id === activeGroup ? 'selected' : '';
        return `
          <button class="group-button ${selected}" data-group="${g.id}">
            <span class="group-dot" style="background:${g.color}">${groupMark(g)}</span>
            ${safe(g.name)}
          </button>
        `;
      })
      .join('');
    const mobileButtons = navItems()
      .map(
        ([id, icon, label]) => `
          <button class="${activeNav() === id ? 'active' : ''}" data-nav="${id}">
            <span>${uiIcon(icon)}</span>
            <span>${label}</span>
          </button>
        `,
      )
      .join('');
    const dateLabel = new Intl.DateTimeFormat(undefined, {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
    }).format(new Date());

    return `
      <div class="shell ${page === 'chat' ? 'chat-page-shell' : ''}">
        <aside class="sidebar">
          <div class="sidebar-main">
            <div class="brand">
              <img class="brand-logo" src="/logo.svg" alt="ChatsWrap">
            </div>
            <div class="side-label">MENU</div>
            <nav class="nav">${nav}</nav>
            <div class="side-label classrooms-label">
              YOUR CLASSROOMS
              <span class="classroom-actions">
                <button class="text-button" data-action="join-group">Join</button>
                <button
                  class="text-button"
                  data-action="new-group"
                  aria-label="Add classroom"
                >${uiIcon('plus')}</button>
              </span>
            </div>
            <div class="class-list">${classroomButtons}</div>
          </div>
          <div class="side-bottom">
            <div class="invite">
              <strong>Good things grow together</strong>
              <p>Bring your class into the conversation.</p>
              <button data-action="invite">Invite classmates ↗</button>
            </div>
            <div class="profile-mini">
              ${avatar(me())}
              <div>
                <strong>${safe(me().name)}</strong>
                <small>${safe(me().role)} · Profile</small>
              </div>
              <button class="more" data-nav="settings" aria-label="Account settings">
                ${uiIcon('more')}
              </button>
            </div>
          </div>
        </aside>
        <main class="main">
          <header class="topbar">
            <div>
              <div class="eyebrow">${eyebrow}</div>
              <h1 class="page-title">${title}</h1>
            </div>
            <div class="top-right">
              <div class="date-pill">${dateLabel}</div>
              <button
                class="icon-btn"
                aria-label="Notifications"
                data-action="notifications"
              >
                ${uiIcon('bell')}<span class="dot"></span>
              </button>
              ${avatar(me())}
            </div>
          </header>
          ${content}
        </main>
        <nav class="mobile-nav">
          ${mobileButtons}
          <button
            class="${activeNav() === 'settings' ? 'active' : ''}"
            data-nav="settings"
          >
            <span>${uiIcon('profile')}</span>
            <span>Profile</span>
          </button>
        </nav>
      </div>
    `;
  }
  function home() {
    const myStories = activeStories().filter((story) => story.ownerId !== me().id);
    const latest = [...data.groups].sort((a, b) => lastMessage(b.id) - lastMessage(a.id));
    const nearest = data.meetings
      .filter((m) => new Date(m.date + 'T' + m.time) > new Date())
      .sort((a, b) => a.date.localeCompare(b.date))
      .slice(0, 3);
    const weeklyStats = [
      ['Classrooms', data.groups.filter((g) => g.members.includes(me().id)).length],
      ['Stories shared', data.stories.filter((story) => story.ownerId === me().id).length],
      ['Meetups planned', data.meetings.length],
      ['Class polls', data.polls.length],
    ]
      .map(
        ([label, value]) => `
          <div class="stat">
            <b>${value}</b>
            <span>${label}</span>
          </div>
        `,
      )
      .join('');
    return shell(
      `<div class="content-grid">
        <div class="stack">
          ${storyStrip(myStories)}
          <section class="hero">
            <div class="hero-copy">
              <div class="hero-kicker">A little more connected</div>
              <h2>Your classroom, all in one place.</h2>
              <p>Catch up with your people, share the little things, and make this school year one to remember.</p>
            </div>
            <button class="hero-cta" data-nav="chats">Open your chats <span>${uiIcon('arrow')}</span></button>
          </section>
          <section class="card">
            <div class="card-head">
              <div>
                <h2>Recent chats</h2>
                <p>Pick up where your class left off</p>
              </div>
              <button class="text-button" data-nav="chats">View all →</button>
            </div>
            <div class="chat-list">${latest.map((g) => chatRow(g)).join('')}</div>
          </section>
          <section class="card">
            <div class="card-head">
              <div>
                <h2>Coming up</h2>
                <p>Make a little time together</p>
              </div>
              <button class="text-button" data-nav="meetings">All meetings →</button>
            </div>
            ${
              nearest.length
                ? nearest.slice(0, 2).map(meetingMini).join('')
                : '<p class="muted">No meetings scheduled yet.</p>'
            }
          </section>
        </div>
        <aside class="right-col">
          <section class="card welcome-card">
            <h3>Welcome back, ${safe(me().name.split(' ')[0])}</h3>
            <p>Every great classroom starts with a conversation. What will you share today?</p>
          </section>
          <section class="card">
            <div class="card-head">
              <h2>Your week</h2>
            </div>
            <div class="stat-grid">${weeklyStats}</div>
          </section>
          <section class="card">
            <div class="card-head">
              <h2>Next up</h2>
              <button class="text-button" data-nav="meetings">See all</button>
            </div>
            ${
              nearest.length
                ? nearest.map(eventMini).join('')
                : `
                  <div class="empty" style="padding:18px 8px">
                    <p>Nothing planned just yet.</p>
                  </div>
                `
            }
          </section>
          <section class="card">
            <div class="card-head">
              <h2>Classroom pulse</h2>
            </div>
            <p class="muted" style="font-size:10px;line-height:1.6;margin:0">
              A good day to say hi, share a photo, or ask your classmates what they think.
            </p>
            <button class="btn soft full" style="margin-top:13px" data-nav="polls">
              Start a conversation
            </button>
          </section>
        </aside>
      </div>`,
      'Welcome back',
    );
  }
  function activeStories() {
    return data.stories
      .filter(
        (story) =>
          story.expires > Date.now() &&
          (story.ownerId === me().id ||
            !story.groupId ||
            group(story.groupId)?.members.includes(me().id)),
      )
      .sort((a, b) => b.time - a.time);
  }
  function storyStrip(stories) {
    const bubbles = stories
      .map((story) => {
        const classroom = story.groupId ? group(story.groupId) : null;
        const author = user(story.ownerId);
        const label = classroom?.name || author.name.split(' ')[0];
        const photo = classroom
          ? `<span class="story-group-avatar" style="background:${classroom.color}">${groupMark(classroom)}</span>`
          : avatar(author, 'story-avatar');
        return `<button class="story-item" data-story="${story.id}" aria-label="View ${safe(label)} story">
          <span class="story-ring ${story.seen ? 'seen' : ''}"><span class="story-inner">${photo}</span></span>
          <span class="story-label">${safe(label)}</span>
        </button>`;
      })
      .join('');
    return `<section class="card stories-card" aria-labelledby="stories-heading">
      <div class="card-head story-section-head">
        <div><h2 id="stories-heading">Stories</h2><p>Little moments from your classroom</p></div>
        <div class="story-section-actions">
          <button class="story-scroll-control" data-scroll-stories="-1" aria-label="Scroll stories left">‹</button>
          <button class="story-scroll-control" data-scroll-stories="1" aria-label="Scroll stories right">›</button>
          <button class="text-button" data-nav="stories">See all →</button>
        </div>
      </div>
      <div class="stories-row" id="stories-row" aria-label="Classroom stories">
        <button class="story-item story-item-add" data-action="new-story" aria-label="Add your story">
          <span class="story-ring story-add"><span class="story-inner">${avatar(me(), 'story-avatar')}</span></span>
          <span class="story-label">Your story</span>
        </button>
        ${bubbles || '<span class="stories-empty">No new stories yet. Share a little moment with your class.</span>'}
      </div>
    </section>`;
  }
  function lastMessage(gid) {
    return Math.max(0, ...data.messages.filter((m) => m.groupId === gid).map((m) => m.time));
  }
  function unreadFor(gid) {
    return data.messages.filter(
      (m) => m.groupId === gid && m.userId !== me().id && !(m.readBy || []).includes(me().id),
    ).length;
  }
  function chatRow(g) {
    const m = data.messages.filter((x) => x.groupId === g.id).sort((a, b) => b.time - a.time)[0];
    const u = m ? user(m.userId) : null;
    const unread = unreadFor(g.id);
    return `
      <div class="chat-row" data-open-chat="${g.id}">
        <span
          class="group-dot"
          style="background:${g.color};width:42px;height:42px;border-radius:14px"
        >${groupMark(g)}</span>
        <div class="chat-info">
          <div class="chat-info-top">
            <span class="chat-title">${safe(g.name)}</span>
            <span class="chat-time">${m ? niceTime(m.time) : ''}</span>
          </div>
          <div class="chat-preview">
            ${
              m
                ? `<b>${m.userId === me().id ? 'You' : safe(u.name.split(' ')[0])}:</b> ${safe(
                    displayContent(m.id, m.text) || m.file?.name || 'Attachment',
                  )}`
                : safe(g.description)
            }
          </div>
        </div>
        ${
          unread
            ? `<span class="unread" aria-label="${unread} unread messages">${
                unread > 99 ? '99+' : unread
              }</span>`
            : ''
        }
      </div>
    `;
  }
  function chats() {
    const myGroups = data.groups.filter((g) => g.members.includes(me().id));
    const conversationRows = [
      ...myGroups.sort((a, b) => lastMessage(b.id) - lastMessage(a.id)).map(chatRow),
      ...data.dms.filter((d) => d.members.includes(me().id)).map(dmRow),
    ].join('');
    return shell(
      `
        <section class="card screen-card">
          <div class="card-head">
            <div>
              <h2>Your conversations</h2>
              <p>Classrooms and people you’re talking with</p>
            </div>
            <div class="toolbar">
              <button class="btn light" data-action="join-group">Join with code</button>
              <button class="btn" data-action="new-group">＋ New classroom</button>
            </div>
          </div>
          <div class="toolbar" style="margin-bottom:12px">
            <input
              class="search"
              id="chat-search"
              placeholder="Search classrooms…"
              aria-label="Search chats"
            />
            <button class="btn soft" data-action="new-dm">
              ${uiIcon('chats')} New message
            </button>
          </div>
          <div class="chat-list" id="chat-list">${conversationRows}</div>
        </section>
      `,
      'Chats',
    );
  }
  function dmRow(d) {
    const other = user(d.members.find((id) => id !== me().id));
    const ms = d.messages || [];
    const m = ms[ms.length - 1];
    return `
      <div class="chat-row" data-open-dm="${d.id}">
        ${avatar(other)}
        <div class="chat-info">
          <div class="chat-info-top">
            <span class="chat-title">
              ${safe(other.name)} <span class="tag">Private reply</span>
            </span>
            <span class="chat-time">${m ? niceTime(m.time) : ''}</span>
          </div>
          <div class="chat-preview">
            ${m ? safe(m.text) : 'Start your conversation'}
          </div>
        </div>
      </div>
    `;
  }
  function dm(d) {
    const other = user(d.members.find((id) => id !== me().id));
    return threadShell(
      `
        <div class="conversation-head">
          ${avatar(other)}
          <div>
            <strong>${safe(other.name)}</strong>
            <small>Private conversation</small>
          </div>
          <div class="conversation-tools">
            <button
              class="icon-btn"
              data-action="dm-context"
              aria-label="Show original message context"
            >ⓘ</button>
          </div>
        </div>
        <div class="messages" id="messages">
          ${
            d.context
              ? `
                <div class="day-divider">
                  PRIVATE REPLY · ${safe(group(d.context.groupId)?.name || 'Classroom')}
                </div>
                <div class="reply-quote">“${safe(d.context.text)}”</div>
              `
              : ''
          }
          ${(d.messages || []).map((m) => messageBubble(m, true)).join('')}
        </div>
        ${composer()}
      `,
      'Chats',
      null,
    );
  }
  function chat() {
    const g = group();
    if (!g) return chats();
    const msgs = data.messages.filter((m) => m.groupId === g.id).sort((a, b) => a.time - b.time);
    const messageStyle = g.background
      ? `background-image:url(${g.background});background-size:cover`
      : `background:${themes[g.theme || 0].css}`;
    const messageContent = msgs.length
      ? `
        <div class="day-divider">TODAY · ${safe(g.name.toUpperCase())}</div>
        ${msgs.map((message) => messageBubble(message, false)).join('')}
      `
      : `
        <div class="empty">
          <div class="empty-emoji">${uiIcon('chats')}</div>
          <h3>Start the conversation</h3>
          <p>Say hello to your classmates and make this space yours.</p>
        </div>
      `;
    const memberRows = g.members
      .map((id) => {
        const member = user(id);
        const adminBadge = g.admins.includes(id) ? '<span class="tag">Admin</span>' : '';

        return `
          <div class="member">
            ${avatar(member)}
            <div>
              <strong>${safe(member.name)}</strong>
              <small>${safe(member.role)}</small>
            </div>
            ${adminBadge}
          </div>
        `;
      })
      .join('');
    const manageClassroomButton = isAdmin(g)
      ? `
        <button class="btn soft full" style="margin-top:14px" data-action="edit-group">
          Manage classroom
        </button>
      `
      : '';
    const memberSummary = `${g.members.length} classmates · ${
      isAdmin(g) ? 'You’re an admin' : 'Classroom chat'
    }`;

    return shell(
      `
        <section class="card chat-screen-card">
          <div class="chat-layout">
            <div class="conversation">
              <div class="conversation-head">
                <span
                  class="group-dot conversation-group-dot"
                  style="background:${g.color}"
                >${groupMark(g)}</span>
                <div>
                  <strong>${safe(g.name)}</strong>
                  <small>${memberSummary}</small>
                </div>
                <div class="conversation-tools">
                  <button
                    class="icon-btn"
                    data-action="group-info"
                    aria-label="Group info"
                  >${uiIcon('info')}</button>
                  <button
                    class="icon-btn"
                    data-action="theme"
                    aria-label="Customize chat"
                  >${uiIcon('palette')}</button>
                </div>
              </div>
              <div class="messages" id="messages" style="${messageStyle}">
                ${messageContent}
              </div>
              ${composer()}
            </div>
            <aside class="group-info">
              <div class="group-cover">
                <span class="group-dot" style="background:${g.color}">${groupMark(g)}</span>
                <h3>${safe(g.name)}</h3>
                <p>${safe(g.description)}</p>
              </div>
              <section class="card">
                <div class="card-head">
                  <h2>Classmates</h2>
                  <span class="tag">${g.members.length}</span>
                </div>
                <div class="member-list">${memberRows}</div>
                ${manageClassroomButton}
              </section>
              <section class="card quick-links">
                <div class="card-head"><h2>Quick links</h2></div>
                <button class="text-button" data-nav="meetings">
                  ${uiIcon('meetings')}<span>Plan a meeting</span>
                </button>
                <button class="text-button" data-nav="polls">
                  ${uiIcon('polls')}<span>Create a poll</span>
                </button>
                <button class="text-button" data-nav="stories">
                  ${uiIcon('stories')}<span>Post a story</span>
                </button>
              </section>
            </aside>
          </div>
        </section>
      `,
      'Chats',
    );
  }
  function threadShell(inner, title, unused) {
    return shell(
      `<section class="card" style="padding:14px"><div class="conversation">${inner}</div></section>`,
      title,
    );
  }
  function messageBubble(m, privateMsg) {
    const u = user(m.userId),
      mine = m.userId === me().id;
    const fileIcon = m.file?.type?.startsWith('image/')
      ? 'image'
      : m.file?.type?.startsWith('audio/')
        ? 'audio'
        : 'file';
    const attachment = m.file
      ? `
        <div class="attachment-preview">
          <span class="file-icon">${uiIcon(fileIcon)}</span>
          <div>
            <b>${m.file.isSticker ? 'Sticker · ' : ''}${safe(m.file.name)}</b>
            <small>${safe(m.file.type || 'File')} · ${safe(
              m.file.sizeLabel || 'Attachment',
            )}</small>
            ${
              m.file.content &&
              !m.file.type?.startsWith('image/') &&
              !m.file.type?.startsWith('audio/')
                ? `
                  <a
                    class="attachment-download"
                    href="${safe(m.file.content)}"
                    download="${safe(m.file.name)}"
                  >Download file</a>
                `
                : ''
            }
          </div>
        </div>
        ${
          m.file.type?.startsWith('image/') && m.file.content
            ? `
              <img
                class="attachment-image ${m.file.isSticker ? 'sticker-photo' : ''}"
                src="${safe(m.file.content)}"
                alt="${safe(m.file.name)}"
              />
            `
            : ''
        }
        ${
          m.file.type?.startsWith('audio/') && m.file.content
            ? `
              <audio
                class="attachment-audio"
                controls
                src="${safe(m.file.content)}"
              ></audio>
            `
            : ''
        }
      `.trim()
      : '';
    const sticker = stickerArtwork(m.sticker);
    const statusIcon = m.status === 'read' || m.status === 'delivered' ? '✓✓' : '✓';
    const statusClass = m.status === 'read' ? ' read' : '';
    const status = mine
      ? `<span class="message-status${statusClass}" aria-label="${m.status || 'sent'}">${statusIcon}</span>`
      : '';
    const replyQuote = m.replyContext
      ? `<div class="reply-quote">${safe(m.replyContext.name)} · “${safe(
          displayContent(m.replyContext.id, m.replyContext.text),
        )}”</div>`
      : '';
    const messageSticker = sticker ? `<div class="message-sticker">${sticker}</div>` : '';
    const bubbleMeta = `<span class="bubble-meta">${niceTime(m.time)}${
      status ? ` ${status}` : ''
    }</span>`;
    const bubbleContent = [
      replyQuote,
      safe(displayContent(m.id, m.text)),
      messageSticker,
      attachment,
      bubbleMeta,
    ].join('');
    return `
      <div class="message ${mine ? 'mine' : ''}" tabindex="0" data-message="${m.id}">
        ${!mine ? avatar(u) : ''}
        <div class="bubble">${bubbleContent}</div>
        <div class="message-actions">
          <button
            data-reply="${m.id}"
            data-private="${privateMsg ? '1' : '0'}"
            aria-label="Reply"
          >
            ${uiIcon('reply')}<span>Reply</span>
          </button>
          ${
            m.file
              ? `
                <button
                  data-file-details="${m.id}"
                  data-private="${privateMsg ? '1' : '0'}"
                  aria-label="Attachment details"
                >${uiIcon('info')}</button>
              `
              : ''
          }
        </div>
      </div>
    `;
  }
  function composer() {
    return `
      ${
        replyTo
          ? `
            <div class="replying" id="replying">
              Replying to ${safe(replyTo.name)}: “${safe(replyTo.text.slice(0, 60))}”
              <button class="text-button" data-action="cancel-reply">Cancel</button>
              <button class="text-button" data-action="private-reply">Private reply</button>
            </div>
          `
          : ''
      }
      <div class="composer">
        ${composerPopovers()}
        <div class="compose-row">
          <button
            class="compose-icon composer-tool"
            data-action="attach"
            aria-label="Add attachment"
            aria-controls="attachment-menu"
            aria-expanded="false"
          >${uiIcon('plus')}</button>
          <textarea
            id="message-input"
            rows="1"
            placeholder="Write a message…"
            aria-label="Write a message"
          ></textarea>
          <button
            class="compose-icon composer-tool"
            data-action="toggle-emoji"
            aria-label="Choose emoji"
            aria-controls="emoji-picker"
            aria-expanded="false"
          >${uiIcon('smile')}</button>
          <button
            class="compose-icon composer-tool"
            data-action="toggle-stickers"
            aria-label="Choose sticker"
            aria-controls="sticker-picker"
            aria-expanded="false"
          >${uiIcon('sticker')}</button>
          <button class="send-btn" data-action="send" aria-label="Send message">
            ${uiIcon('send')}
          </button>
        </div>
      </div>
    `;
  }
  function stories() {
    const items = activeStories();
    const storyContent = items.length
      ? `<div class="story-grid">${items.map((story) => storyCard(story)).join('')}</div>`
      : `
        <div class="empty">
          <div class="empty-emoji">${uiIcon('stories')}</div>
          <h3>A fresh start</h3>
          <p>Share a moment or check back when your classmates post a story.</p>
          <button class="btn" data-action="new-story">Share a story</button>
        </div>
      `;
    return shell(
      `
        <section class="card screen-card">
          <div class="card-head">
            <div>
              <h2>Stories from your people</h2>
              <p>Moments disappear after 24 hours</p>
            </div>
            <button class="btn" data-action="new-story">＋ Share a story</button>
          </div>
          ${storyContent}
        </section>
      `,
      'Stories',
    );
  }
  function storyCard(s) {
    const owner = s.groupId ? group(s.groupId) : user(s.ownerId);
    const author = user(s.ownerId);
    return `<article class="story-card">
      <div class="story-top">
        <button class="story-author" data-profile="${author.id}" aria-label="View ${safe(author.name)}'s profile">
          ${avatar(author, 'story-card-avatar')}
          <span><strong>${safe(author.name)}</strong><small>${safe(author.role)}</small></span>
        </button>
        <span class="story-meta">${timeAgo(s.time)}</span>
      </div>
      <p class="story-card-context">${s.groupId ? `${safe(owner.name)} · Classroom story` : 'Personal story'}</p>
      <h3>${safe(s.text)}</h3>
      <div class="story-top">
        <span class="story-meta">Expires in 24 hours</span>
        <button data-story="${s.id}">View story ↗</button>
      </div>
    </article>`;
  }
  function timeAgo(ts) {
    const h = Math.floor((Date.now() - ts) / 3600000);
    return h < 1 ? 'Just now' : `${h}h ago`;
  }
  function meetings() {
    const list = data.meetings
      .slice()
      .sort((a, b) => a.date.localeCompare(b.date) || a.time.localeCompare(b.time));
    const meetingContent = list.length
      ? `<div class="meeting-grid">${list.map(meetingCard).join('')}</div>`
      : `
        <div class="empty">
          <div class="empty-emoji">${uiIcon('meetings')}</div>
          <h3>Your calendar is open</h3>
          <p>Plan a classroom meetup and give everyone something to look forward to.</p>
          <button class="btn" data-action="new-meeting">Plan a meeting</button>
        </div>
      `;
    return shell(
      `
        <section class="card screen-card">
          <div class="card-head">
            <div>
              <h2>Time together</h2>
              <p>Classroom meetups and moments to look forward to</p>
            </div>
            <button class="btn" data-action="new-meeting">＋ Plan a meeting</button>
          </div>
          ${meetingContent}
        </section>
      `,
      'Meetings',
    );
  }
  function meetingMini(m) {
    const g = group(m.groupId);
    return `
      <div class="meeting-mini">
        <span class="mini-tag">${safe(g?.name || 'Classroom')} · ${niceDate(m.date)}</span>
        <div class="mini-title">${safe(m.title)}</div>
        <div class="mini-desc">
          ${safe(m.time)}${m.description ? ' · ' + safe(m.description) : ''}
        </div>
      </div>
    `;
  }
  function eventMini(m) {
    const d = new Date(m.date + 'T12:00:00'),
      g = group(m.groupId);
    return `
      <div class="event-item">
        <div class="date-box">
          <b>${d.getDate()}</b>
          <small>${d.toLocaleDateString(undefined, { month: 'short' })}</small>
        </div>
        <div>
          <strong>${safe(m.title)}</strong>
          <small>${safe(g?.name || 'Classroom')} · ${safe(m.time)}</small>
        </div>
      </div>
    `;
  }
  function meetingCard(m) {
    const g = group(m.groupId),
      date = new Date(m.date + 'T12:00:00');
    const meetingLink = safeHttpUrl(m.link)
      ? `
        <p>
          <a href="${safeHttpUrl(m.link)}" target="_blank" rel="noopener">
            Open meeting link ↗
          </a>
        </p>
      `
      : '';
    const adminActions = isAdminFor(g)
      ? `
        <div class="meeting-actions">
          <button class="btn soft small" data-edit-meeting="${m.id}">Edit</button>
          <button class="btn danger small" data-cancel-meeting="${m.id}">Cancel</button>
        </div>
      `
      : '';
    return `
      <article class="meeting-card">
        <span class="tag green">${safe(g?.name || 'Classroom')}</span>
        <h3>${safe(m.title)}</h3>
        <p>${safe(m.description || 'A chance to connect with your classmates.')}</p>
        <div class="event-item" style="border:0;padding:0;margin-top:12px">
          <div class="date-box">
            <b>${date.getDate()}</b>
            <small>${date.toLocaleDateString(undefined, { month: 'short' })}</small>
          </div>
          <div>
            <strong>${date.toLocaleDateString(undefined, { weekday: 'long' })}</strong>
            <small>${safe(m.time)}</small>
          </div>
        </div>
        ${meetingLink}
        ${adminActions}
      </article>
    `;
  }
  function isAdminFor(g) {
    return !!g?.admins.includes(me().id);
  }
  function polls() {
    const list = data.polls.slice().sort((a, b) => b.created - a.created);
    const pollContent = list.length
      ? `<div class="poll-grid">${list.map(pollCard).join('')}</div>`
      : `
        <div class="empty">
          <div class="empty-emoji">${uiIcon('polls')}</div>
          <h3>Let the class decide</h3>
          <p>Create a poll and find out what your classmates think.</p>
          <button class="btn" data-action="new-poll">Create poll</button>
        </div>
      `;
    return shell(
      `
        <section class="card screen-card">
          <div class="card-head">
            <div>
              <h2>What do you think?</h2>
              <p>Small questions, big classroom energy</p>
            </div>
            <button class="btn" data-action="new-poll">＋ Make a poll</button>
          </div>
          ${pollContent}
        </section>
      `,
      'Polls',
    );
  }
  function pollCard(p) {
    const g = group(p.groupId),
      total = Object.values(p.votes).length,
      mine = Object.hasOwn(p.votes, me().id),
      show = p.resultsBeforeVote || mine,
      counts = p.options.map((_, i) => Object.values(p.votes).filter((x) => x === i).length);
    const results = show
      ? p.options
          .map((option, index) => {
            const percentage = total ? Math.round((counts[index] / total) * 100) : 0;
            const voteLabel = p.votes[me().id] === index ? ' · Your vote' : '';

            return `
              <div class="poll-option">
                <div class="poll-option-line">
                  <span>${safe(option)}${voteLabel}</span>
                  <span>${counts[index]} · ${percentage}%</span>
                </div>
                <div class="bar">
                  <i style="width:${percentage}%"></i>
                </div>
              </div>
            `;
          })
          .join('')
      : '<p class="muted">Vote to see the classroom results.</p>';
    const voteActions = p.options
      .map(
        (option, index) => `
          <button
            class="btn ${p.votes[me().id] === index ? '' : 'soft'} small"
            data-vote="${p.id}"
            data-option="${index}"
          >${safe(option)}</button>
        `,
      )
      .join('');
    const pollActions =
      mine && p.allowChange
        ? `<div class="poll-actions">${voteActions}</div>`
        : !mine
          ? `
            <div class="poll-actions">
              ${p.options
                .map(
                  (option, index) => `
                    <button
                      class="btn soft small"
                      data-vote="${p.id}"
                      data-option="${index}"
                    >Vote ${safe(option)}</button>
                  `,
                )
                .join('')}
            </div>
          `
          : '';
    return `
      <article class="poll-card">
        <span class="tag">${safe(g?.name || 'Classroom')}</span>
        <h3>${safe(p.question)}</h3>
        <p>
          ${total} vote${total === 1 ? '' : 's'} ·
          ${p.allowChange ? 'You can change your vote' : 'One vote per person'}
        </p>
        ${results}
        ${pollActions}
      </article>
    `;
  }
  function games() {
    const list = data.games;
    const gameContent = list.length
      ? `<div class="game-grid">${list.map(gameCard).join('')}</div>`
      : `
        <div class="empty">
          <div class="empty-emoji">${uiIcon('games')}</div>
          <h3>Make this a game day</h3>
          <p>
            Start a trivia round for one of your classrooms. Everyone can join and answer
            at their own pace.
          </p>
          <button class="btn" data-action="new-game">Start classroom trivia</button>
        </div>
      `;
    return shell(
      `
        <section class="card screen-card">
          <div class="card-head">
            <div>
              <h2>Play as a classroom</h2>
              <p>Quick games to make a little space for fun</p>
            </div>
            <button class="btn" data-action="new-game">＋ Start trivia</button>
          </div>
          ${gameContent}
        </section>
      `,
      'Games',
    );
  }
  const triviaBank = [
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
  function gameCard(g) {
    const gr = group(g.groupId),
      joined = g.players.includes(me().id),
      myAnswer = g.answers?.[me().id],
      allAnswered = g.players.length > 0 && g.players.every((id) => g.answers?.[id] !== undefined);
    const gameState = joined
      ? myAnswer !== undefined
        ? `Your answer is in · Question ${Math.min(g.index + 1, g.questions.length)} of ${g.questions.length}`
        : `You’re in! Question ${g.index + 1} of ${g.questions.length}`
      : 'Join your classmates to play together.';
    const gameControls = !joined
      ? `<button class="btn full" style="margin-top:11px" data-join-game="${g.id}">Join game</button>`
      : g.index < g.questions.length
        ? `
          <div class="game-options">
            <strong style="font-size:11px">${safe(g.questions[g.index].q)}</strong>
            ${g.questions[g.index].options
              .map(
                (option, index) => `
                  <button
                    class="game-option ${myAnswer === index ? 'selected' : ''}"
                    data-answer-game="${g.id}"
                    data-answer="${index}"
                    ${myAnswer !== undefined ? 'disabled' : ''}
                  >${safe(option)}</button>
                `,
              )
              .join('')}
            ${
              myAnswer !== undefined
                ? allAnswered
                  ? `
                    <button
                      class="btn soft small"
                      style="margin-top:4px"
                      data-next-game="${g.id}"
                    >Everyone’s ready · Next →</button>
                  `
                  : '<div class="muted">Waiting for classmates to answer…</div>'
                : ''
            }
          </div>
          <button
            class="text-button"
            style="margin-top:10px"
            data-leave-game="${g.id}"
          >Leave game</button>
        `
        : `
          <div class="game-state">
            Round complete · ${Object.values(g.scores || {}).reduce((a, b) => a + b, 0)}
            correct answers
          </div>
        `;
    return `
      <article class="game-card">
        <div class="game-icon">${uiIcon('games')}</div>
        <span class="tag green">${safe(gr?.name || 'Classroom')}</span>
        <h3>${safe(g.title || 'Classroom Trivia')}</h3>
        <p>
          ${g.players.length} player${g.players.length === 1 ? '' : 's'} joined ·
          ${g.questions.length} questions
        </p>
        <div class="game-state">${gameState}</div>
        ${gameControls}
      </article>
    `;
  }
  function settings() {
    const themeOptions = themes
      .map(
        (theme) => `
          <button
            class="theme-swatch ${data.settings.theme === theme.name ? 'active' : ''}"
            title="${theme.name}"
            aria-label="${theme.name} theme"
            style="background:${theme.css}"
            data-theme-global="${theme.name}"
          ></button>
        `,
      )
      .join('');
    const schoolDetails = data.school
      ? `
        <div class="settings-item">
          <h3>${safe(data.school.name)}</h3>
          <p>
            ${
              data.school.isAdmin
                ? 'You are the school administrator.'
                : 'You are a member of this school.'
            }
          </p>
          ${
            data.school.isAdmin
              ? `
                <div class="field">
                  <label>School invite code</label>
                  <input value="${safe(data.school.inviteCode)}" readonly />
                </div>
                <p>Share this code only with people who should join your school.</p>
              `
              : ''
          }
          ${
            data.school.trialEndsAt
              ? `
                <p>
                  Trial ends
                  ${safe(new Date(data.school.trialEndsAt).toLocaleDateString())} ·
                  ${safe(data.school.billingStatus || 'Billing not configured')}
                </p>
              `
              : ''
          }
        </div>
      `
      : '';
    const classroomRows = data.groups
      .filter((g) => g.members.includes(me().id))
      .map(
        (g) => `
          <div class="settings-classroom">
            ${groupMark(g)} ${safe(g.name)}
            ${g.admins.includes(me().id) ? '<span class="tag">Admin</span>' : ''}
          </div>
        `,
      )
      .join('');
    const privacyMessage =
      appConfig.otpMode === 'development'
        ? 'Development mode is active. No email or SMS is sent.'
        : 'One-time sign-in codes are delivered to your verified contact.';

    return shell(
      `
        <section class="card screen-card">
          <div class="card-head">
            <div>
              <h2>Your space</h2>
              <p>Make ChatsWrap feel a little more like you</p>
            </div>
          </div>
          <div class="settings-grid">
            <div class="settings-item" style="text-align:center">
              <div id="settings-avatar">${avatar(me(), 'profile-avatar-large')}</div>
              <h3>${safe(me().name)}</h3>
              <p>${safe(me().role)} · ${safe(me().email || me().phone)}</p>
              <button class="btn soft small" data-action="edit-profile">Edit profile</button>
            </div>
            <div class="settings-item appearance-settings">
              <h3>Appearance</h3>
              <p>Match your device, or choose a light or dark look.</p>
              <div class="field">
                <label for="appearance-mode">Color mode</label>
                <select id="appearance-mode">
                  <option value="system" ${appearance === 'system' ? 'selected' : ''}>
                    Use device setting
                  </option>
                  <option value="light" ${appearance === 'light' ? 'selected' : ''}>Light</option>
                  <option value="dark" ${appearance === 'dark' ? 'selected' : ''}>Dark</option>
                </select>
              </div>
            </div>
            <div class="settings-item">
              <h3>Chat theme</h3>
              <p>Choose a look that feels right for your classroom.</p>
              <div class="theme-list">
                ${themeOptions}
                <button class="btn light small" data-action="pick-background">
                  ＋ Photo for ${safe(group()?.name || 'classroom')}
                </button>
              </div>
            </div>
            <div class="settings-item">
              <h3>Account details</h3>
              <p>These details help classmates recognize you.</p>
              <div class="field">
                <label>Display name</label>
                <input value="${safe(me().name)}" disabled />
              </div>
              <div class="field">
                <label>Contact</label>
                <input value="${safe(me().email || me().phone || 'Not added')}" disabled />
              </div>
            </div>
            ${schoolDetails}
            <div class="settings-item">
              <h3>Sign in & privacy</h3>
              <p>${privacyMessage}</p>
              <button class="btn danger small" data-action="sign-out">Sign out</button>
            </div>
            <div class="settings-item">
              <h3>Your classrooms</h3>
              <p>Classrooms you’re a part of.</p>
              ${classroomRows}
              <button class="btn soft small" data-action="new-group">＋ Create classroom</button>
            </div>
            <div class="settings-item">
              <h3>About ChatsWrap</h3>
              <p>
                Your account and classroom content are stored by the ChatsWrap server and
                shared with members. Private replies stay one-to-one.
              </p>
            </div>
          </div>
        </section>
      `,
      'Profile & settings',
    );
  }
  async function markCurrentRead() {
    const activePage = page,
      activeId = activePage === 'chat' ? activeGroup : activeThread;
    const pending =
      activePage === 'chat'
        ? data.messages.some(
            (m) =>
              m.groupId === activeGroup &&
              m.userId !== me().id &&
              !(m.readBy || []).includes(me().id),
          )
        : activePage === 'dm'
          ? data.dms
              .find((d) => d.id === activeThread)
              ?.messages.some((m) => m.userId !== me().id && !(m.readBy || []).includes(me().id))
          : false;
    if (!pending) return;
    try {
      await requestJSON(
        activePage === 'chat'
          ? `/api/groups/${encodeURIComponent(activeId)}/read`
          : `/api/dms/${encodeURIComponent(activeId)}/read`,
        { method: 'POST' },
      );
      const next = await requestJSON('/api/bootstrap');
      if (
        page === activePage &&
        (activePage === 'chat' ? activeGroup : activeThread) === activeId
      ) {
        data = next;
        render();
      }
    } catch {}
  }
  function render() {
    if (!data.currentUser) {
      if (showLogin) renderAuth();
      else renderMarketing();
      return;
    }
    if (modal?.submitAction === 'camera-capture') closeModal();
    const selectedTheme = themes.find((t) => t.name === data.settings.theme);
    if (selectedTheme) document.documentElement.style.setProperty('--wash', selectedTheme.css);
    const pages = { home, chats, chat, dm, stories, meetings, polls, games, settings };
    app.innerHTML = (pages[page] || home)();
    syncBrandLogos();
    const emojiPicker = app.querySelector('emoji-picker');
    if (emojiPicker) {
      const isDark = document.documentElement.classList.contains('dark-mode');
      emojiPicker.classList.toggle('dark', isDark);
      emojiPicker.classList.toggle('light', !isDark);
      emojiPicker.addEventListener('emoji-click', (event) => {
        if (event.detail?.unicode) insertEmoji(event.detail.unicode);
      });
    }
    if (page === 'chat' || page === 'dm') {
      setTimeout(scrollMessages, 30);
      markCurrentRead();
    }
  }
  function scrollMessages() {
    const m = document.getElementById('messages');
    if (m) m.scrollTop = m.scrollHeight;
  }
  let authStep = 'start',
    authMethod = 'email',
    authContact = '',
    authCountryCode = '+1',
    authCustomCountryCode = '',
    appConfig = { demoAvailable: false, otpMode: 'provider', schoolAccountsAvailable: false },
    authDelivery = 'development',
    showLogin = false;
  const phoneCountryCodes = [
    ['Australia', '+61'],
    ['Bangladesh', '+880'],
    ['Brazil', '+55'],
    ['China', '+86'],
    ['France', '+33'],
    ['Germany', '+49'],
    ['India', '+91'],
    ['Indonesia', '+62'],
    ['Ireland', '+353'],
    ['Italy', '+39'],
    ['Japan', '+81'],
    ['Malaysia', '+60'],
    ['Mexico', '+52'],
    ['Nepal', '+977'],
    ['Netherlands', '+31'],
    ['New Zealand', '+64'],
    ['Nigeria', '+234'],
    ['Pakistan', '+92'],
    ['Philippines', '+63'],
    ['Poland', '+48'],
    ['Russia / Kazakhstan', '+7'],
    ['Saudi Arabia', '+966'],
    ['Singapore', '+65'],
    ['South Africa', '+27'],
    ['South Korea', '+82'],
    ['Spain', '+34'],
    ['Sri Lanka', '+94'],
    ['Sweden', '+46'],
    ['Switzerland', '+41'],
    ['Thailand', '+66'],
    ['Turkey', '+90'],
    ['United Arab Emirates', '+971'],
    ['United Kingdom', '+44'],
    ['United States / Canada', '+1'],
    ['Vietnam', '+84'],
  ];
  function renderMarketing() {
    const previewButton = appConfig.demoAvailable
      ? `
        <button class="btn marketing-primary" data-action="demo-login">
          Explore the sample classroom ${uiIcon('arrow')}
        </button>
      `
      : `
        <button class="btn marketing-primary" data-action="sign-in">
          Sign in to ChatsWrap ${uiIcon('arrow')}
        </button>
      `;
    const headerDemoButton = appConfig.demoAvailable
      ? `
        <button class="btn marketing-header-demo" data-action="demo-login">
          Open sample demo
        </button>
      `
      : '';
    const marketingFeatures = [
      {
        icon: 'chats',
        title: 'Classroom conversations',
        description:
          'Keep group chats, one-to-one replies, and shared files together with the right classroom.',
      },
      {
        icon: 'stories',
        title: 'Everyday classroom moments',
        description:
          'Share short-lived stories and updates with the classmates who need to see them.',
      },
      {
        icon: 'meetings',
        title: 'Make plans and decisions',
        description: 'Coordinate meetups and let your classroom weigh in with simple polls.',
      },
    ]
      .map(
        (feature) => `
          <article class="marketing-feature">
            <span class="marketing-feature-icon">${uiIcon(feature.icon)}</span>
            <h3>${feature.title}</h3>
            <p>${feature.description}</p>
          </article>
        `,
      )
      .join('');
    const planAction = appConfig.demoAvailable ? 'demo-login' : 'sign-in';

    app.innerHTML = `
      <div class="marketing-site">
        <header class="marketing-header">
          <a class="marketing-brand" href="/" aria-label="ChatsWrap home">
            <img class="brand-logo" src="/logo.svg" alt="">
          </a>
          <nav class="marketing-nav" aria-label="Main navigation">
            <a href="#product">Product</a>
            <a href="#schools">For schools</a>
            <a href="#plans">Plans</a>
          </nav>
          <div class="marketing-header-actions">
            <button class="marketing-signin" data-action="sign-in">Sign in</button>
            ${headerDemoButton}
          </div>
        </header>

        <main>
          <section class="marketing-hero" id="product">
            <div class="marketing-hero-copy">
              <span class="marketing-eyebrow">
                ${uiIcon('school')} A better way to stay connected
              </span>
              <h1>Make room for better classroom conversations.</h1>
              <p>
                ChatsWrap brings classroom chats, shared stories, meetings, and quick polls into
                one clear, welcoming space.
              </p>
              <div class="marketing-hero-actions">
                ${previewButton}
                <a class="marketing-secondary" href="#features">See what’s included</a>
              </div>
              <p class="marketing-footnote">
                For teachers, school teams, and the classroom communities they support.
              </p>
            </div>

            <div class="product-preview" aria-label="Preview of a classroom conversation">
              <div class="preview-sidebar">
                <span class="preview-sidebar-brand">
                  <img class="brand-lockup" src="/logo.svg" alt="">
                </span>
                <span class="preview-label">YOUR CLASSROOMS</span>
                <span class="preview-room selected"><i>Bi</i> Biology · Period 3</span>
                <span class="preview-room"><i>Ar</i> Art Club</span>
                <span class="preview-room"><i>St</i> Study Squad</span>
                <div class="preview-profile">
                  <span class="avatar-placeholder">${uiIcon('profile')}</span>
                  <span>Maya Chen<small>Student</small></span>
                </div>
              </div>
              <div class="preview-conversation">
                <div class="preview-conversation-head">
                  <span class="preview-room-icon">Bi</span>
                  <span>
                    <strong>Biology · Period 3</strong>
                    <small>5 classmates · Classroom chat</small>
                  </span>
                  <span class="preview-dots">•••</span>
                </div>
                <div class="preview-day">TODAY</div>
                <div class="preview-message">
                  <strong>Mr. Patel</strong>
                  <p>What did you notice growing outside this week?</p>
                  <small>9:12 AM</small>
                </div>
                <div class="preview-message preview-message-mine">
                  <p>I found a tiny fern near the library</p>
                  <small>9:14 AM&nbsp; ✓✓</small>
                </div>
                <div class="preview-message">
                  <strong>Avery</strong>
                  <p>I’ll bring a photo to class!</p>
                  <small>9:16 AM</small>
                </div>
                <div class="preview-composer">
                  <span>＋</span>
                  <span>Write a message…</span>
                  <b>↑</b>
                </div>
              </div>
            </div>
          </section>

          <section class="marketing-section" id="features">
            <div class="marketing-section-heading">
              <span class="marketing-kicker">ONE SHARED SPACE</span>
              <h2>Everything your classroom needs to keep the conversation going.</h2>
              <p>
                Useful everyday tools, organized around the people and groups that make up a
                school.
              </p>
            </div>
            <div class="marketing-feature-grid">${marketingFeatures}</div>
          </section>

          <section class="school-section" id="schools">
            <div class="school-section-copy">
              <span class="marketing-kicker">MADE FOR SCHOOL COMMUNITIES</span>
              <h2>Less noise. More of the moments that matter.</h2>
              <p>
                ChatsWrap gives each classroom a familiar home, while teachers and admins can
                organize membership, share updates, and keep plans visible.
              </p>
            </div>
            <ul class="school-benefits">
              <li>${uiIcon('check')} Separate spaces for each classroom</li>
              <li>${uiIcon('check')} Admin controls for membership and invites</li>
              <li>${uiIcon('check')} Stories, meetings, polls, and private replies</li>
            </ul>
          </section>

          <section class="marketing-section plans-section" id="plans">
            <div class="marketing-section-heading">
              <span class="marketing-kicker">PLANS FOR YOUR COMMUNITY</span>
              <h2>Start with one classroom. Grow with your school.</h2>
              <p>
                Planned for India: monthly or annual per-classroom billing, with one 14-day trial
                per school.
              </p>
            </div>
            <div class="marketing-plan-grid">
              <article class="marketing-plan">
                <span class="plan-label">A focused start</span>
                <h3>Classroom</h3>
                <p>For a teacher-led classroom or a small pilot.</p>
                <ul>
                  <li>${uiIcon('check')} Classroom messaging</li>
                  <li>${uiIcon('check')} Stories and file sharing</li>
                  <li>${uiIcon('check')} Meetings and polls</li>
                </ul>
                <button class="btn marketing-plan-button" data-action="${planAction}">
                  Preview the classroom
                </button>
              </article>
              <article class="marketing-plan marketing-plan-featured">
                <span class="plan-label">For school communities</span>
                <h3>School</h3>
                <p>For school teams bringing multiple classrooms together.</p>
                <ul>
                  <li>${uiIcon('check')} Multiple classroom groups</li>
                  <li>${uiIcon('check')} Admin and invite controls</li>
                  <li>${uiIcon('check')} Shared school activities</li>
                </ul>
                <button class="btn marketing-plan-button" data-action="${planAction}">
                  Explore the sample app
                </button>
              </article>
            </div>
            <p class="pricing-note">
              Razorpay is selected for the India launch, but checkout is not active. Trial signup
              is planned to require payment authorization, with the first charge after 14 days.
              Classroom rates remain quote-based until approved.
            </p>
          </section>

          <section class="marketing-trust">
            <span class="marketing-feature-icon">${uiIcon('info')}</span>
            <p>
              <strong>Built for real school communities.</strong>
              Review your school’s privacy, consent, and retention requirements before inviting
              students. This preview does not claim regulatory certification.
            </p>
          </section>
        </main>

        <footer class="marketing-footer">
          <a class="marketing-brand" href="/" aria-label="ChatsWrap home">
            <img class="brand-logo" src="/logo.svg" alt="">
          </a>
          <span>Classrooms, together.</span>
          <button data-action="sign-in">Sign in</button>
        </footer>
      </div>
    `;
    syncBrandLogos();
  }
  function renderAuth() {
    const development = authDelivery === 'development';
    const countryCodeOptions = phoneCountryCodes
      .map(
        ([country, code]) => `
        <button
          type="button"
          class="country-code-option"
          role="option"
          tabindex="-1"
          aria-selected="${authCountryCode === code}"
          data-country-code="${code}"
        >
          <span>${country}</span>
          <span class="country-code-value">${code}</span>
        </button>
      `,
      )
      .join('');
    const displayedCountryCode =
      authCountryCode === 'other' ? authCustomCountryCode || '+' : authCountryCode;
    const otherCountryOption = `
      <button
        type="button"
        class="country-code-option"
        role="option"
        tabindex="-1"
        aria-selected="${authCountryCode === 'other'}"
        data-country-code="other"
      >
        <span>Other country code</span>
        <span class="country-code-value">+</span>
      </button>
    `;
    const countryCodeMenu = `
      <div
        class="country-code-menu"
        id="auth-country-code-menu"
        role="listbox"
        aria-label="Select country calling code"
        hidden
      >
        ${countryCodeOptions}
        ${otherCountryOption}
      </div>
    `;
    const phoneContactField = `
      <div class="field">
        <label for="auth-contact">Phone number</label>
        <div class="phone-input-row">
          <div class="phone-country-picker">
            <button
              id="auth-country-code-trigger"
              class="country-code-trigger"
              type="button"
              aria-label="Country calling code ${safe(displayedCountryCode)}"
              aria-haspopup="listbox"
              aria-expanded="false"
              aria-controls="auth-country-code-menu"
            >${safe(displayedCountryCode)}</button>
            ${countryCodeMenu}
          </div>
          <input
            id="auth-contact"
            required
            type="tel"
            inputmode="tel"
            placeholder="555 010 1234"
            value="${safe(authContact)}"
            autocomplete="tel-national"
          />
        </div>
        <input
          class="phone-custom-code"
          id="auth-custom-country-code"
          type="tel"
          inputmode="tel"
          pattern="[+]?[1-9][0-9]{0,2}"
          maxlength="4"
          placeholder="Country code, e.g. +998"
          aria-label="Enter country calling code"
          value="${safe(authCustomCountryCode)}"
          ${authCountryCode === 'other' ? 'required' : 'hidden'}
        />
        <div class="field-help phone-number-help">
          Choose your country code and enter your number. You can also paste a number starting with +.
        </div>
      </div>
    `;
    const emailContactField = `
      <div class="field">
        <label for="auth-contact">Gmail address</label>
        <input
          id="auth-contact"
          required
          type="email"
          placeholder="you@gmail.com"
          value="${safe(authContact)}"
          autocomplete="email"
        />
      </div>
    `;
    const contactField = authMethod === 'phone' ? phoneContactField : emailContactField;
    const authStartForm = `
      <div class="auth-tabs">
        <button
          class="${authMethod === 'email' ? 'active' : ''}"
          data-auth-method="email"
        >Gmail address</button>
        <button
          class="${authMethod === 'phone' ? 'active' : ''}"
          data-auth-method="phone"
        >Phone number</button>
      </div>
      <form id="auth-form">
        ${contactField}
        <button class="btn full" type="submit">Continue</button>
      </form>
      <div class="auth-note">
        ${
          development
            ? '<b>Development mode:</b> no text or email is sent. A code appears here after you continue.'
            : 'We will send a one-time verification code to your selected contact.'
        }
      </div>
      ${
        appConfig.demoAvailable
          ? '<button class="text-button auth-demo" data-action="demo-login">Continue with sample classroom</button>'
          : ''
      }
    `;
    const schoolSignupNote = appConfig.schoolAccountsAvailable
      ? ''
      : `
        <p class="auth-note">
          School signup is disabled in local demo mode. Use the sample classroom or configure
          PostgreSQL for school accounts.
        </p>
      `;
    const authCodeForm = `
      <form id="otp-form">
        <div class="auth-note">
          ${
            development
              ? `
                <b>Development mode · no message was sent.</b><br />
                Use code <b>${safe(authDevCode || 'request a new code')}</b>.
              `
              : 'A verification code was sent to your selected contact.'
          }
        </div>
        <div class="field">
          <label>6-digit verification code</label>
          <input
            id="auth-code"
            inputmode="numeric"
            pattern="[0-9]{6}"
            maxlength="6"
            required
            placeholder="••••••"
          />
        </div>
        <div class="field">
          <label>Display name</label>
          <input
            id="auth-name"
            required
            maxlength="40"
            placeholder="What should classmates call you?"
          />
        </div>
        <p class="auth-note">
          New here? Enter a school name to create its workspace, or use a school invite code to
          join an existing one. Existing accounts can leave both blank.
        </p>
        ${schoolSignupNote}
        <div class="field">
          <label>School name</label>
          <input
            id="auth-school-name"
            maxlength="120"
            placeholder="Enter only when creating a school"
            autocomplete="organization"
          />
        </div>
        <div class="field">
          <label>School invite code</label>
          <input
            id="auth-school-code"
            maxlength="20"
            placeholder="Enter only when joining a school"
            autocomplete="off"
          />
        </div>
        <div class="field">
          <label>Your role when joining</label>
          <select id="auth-school-role">
            <option value="Student">Student</option>
            <option value="Teacher">Teacher</option>
          </select>
        </div>
        <button class="btn full" type="submit">Verify & continue</button>
      </form>
      <button class="text-button auth-demo" data-action="auth-back">Use a different contact</button>
    `;
    const form = authStep === 'start' ? authStartForm : authCodeForm;
    const authHeading = authStep === 'code' ? 'Verify your account' : 'Come on in';
    const authDescription =
      authStep === 'code'
        ? 'Enter the verification code to continue.'
        : 'Sign in or create an account to find your classroom.';

    app.innerHTML = `
      <main class="auth">
        <section class="auth-card">
          <button class="auth-return" data-action="marketing-home">
            ${uiIcon('arrow')} Back to overview
          </button>
          <div class="auth-logo">
            <div class="brand">
              <img class="brand-logo" src="/logo.svg" alt="ChatsWrap">
            </div>
            <p>Your classroom, all in one place.</p>
          </div>
          <h2>${authHeading}</h2>
          <p>${authDescription}</p>
          ${form}
        </section>
      </main>
    `;
    syncBrandLogos();
  }
  function closeCountryCodeMenu(returnFocus = false) {
    const menu = document.getElementById('auth-country-code-menu');
    const trigger = document.getElementById('auth-country-code-trigger');
    if (!menu || !trigger) return;
    menu.hidden = true;
    trigger.setAttribute('aria-expanded', 'false');
    if (returnFocus) trigger.focus();
  }
  function chooseCountryCode(code) {
    authCountryCode = code;
    const trigger = document.getElementById('auth-country-code-trigger');
    const customCode = document.getElementById('auth-custom-country-code');
    if (trigger) {
      const displayedCode = code === 'other' ? authCustomCountryCode || '+' : code;
      trigger.textContent = displayedCode;
      trigger.setAttribute('aria-label', `Country calling code ${displayedCode}`);
    }
    document.querySelectorAll('#auth-country-code-menu [data-country-code]').forEach((option) => {
      option.setAttribute('aria-selected', String(option.dataset.countryCode === code));
    });
    if (customCode) {
      customCode.hidden = code !== 'other';
      customCode.required = code === 'other';
      if (code === 'other') customCode.focus();
    }
    closeCountryCodeMenu();
    if (code !== 'other') trigger?.focus();
  }
  function showModal(
    title,
    description,
    body,
    submitLabel = 'Save',
    submitAction = 'submit-modal',
    id = null,
  ) {
    modal = { title, description, body, submitLabel, submitAction, id };
    renderModal();
  }
  function renderModal() {
    if (!modal) return;
    const el = document.createElement('div');
    el.className = 'overlay';
    el.id = 'modal-overlay';
    el.innerHTML = `
      <section
        class="modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
      >
        <div class="modal-head">
          <h2 id="modal-title">${safe(modal.title)}</h2>
          <button class="close" data-action="close-modal" aria-label="Close">×</button>
        </div>
        <p>${safe(modal.description || '')}</p>
        <form id="modal-form">
          ${modal.body}
          <div class="modal-actions">
            <button type="button" class="btn light" data-action="close-modal">Cancel</button>
            <button
              class="btn"
              type="submit"
              ${modal.submitAction === 'camera-capture' ? 'id="camera-capture-button"' : ''}
            >${safe(modal.submitLabel)}</button>
          </div>
        </form>
      </section>
    `;
    app.appendChild(el);
    const first = el.querySelector('input,textarea,select,button');
    if (first) setTimeout(() => first.focus(), 20);
  }
  function closeModal() {
    cameraRequestId += 1;
    stopCameraStream();
    document.getElementById('modal-overlay')?.remove();
    modal = null;
  }
  function groupOptions(selected = activeGroup) {
    return data.groups
      .filter((g) => g.members.includes(me().id))
      .map(
        (g) =>
          `<option value="${g.id}" ${g.id === selected ? 'selected' : ''}>${safe(g.name)}</option>`,
      )
      .join('');
  }
  function createGroupModal(edit = false) {
    const g = edit ? group() : null;
    if (edit && !isAdmin(g)) {
      toast('Only classroom admins can change its settings.');
      return;
    }
    const members = g?.members || [me().id];
    const memberFields = data.users
      .map((u) => {
        const memberField = `
          <label class="check-row">
            <input
              type="checkbox"
              name="members"
              value="${u.id}"
              ${members.includes(u.id) ? 'checked' : ''}
              ${u.id === me().id ? 'disabled' : ''}
            />
            ${safe(u.name)} ${u.id === me().id ? '(you)' : ''}
          </label>
        `;
        const adminField = edit
          ? `
            <label class="check-row">
              <input
                type="checkbox"
                name="admins"
                value="${u.id}"
                ${g.admins.includes(u.id) ? 'checked' : ''}
                ${u.id === me().id ? 'checked disabled' : ''}
              />
              Make ${u.id === me().id ? 'you' : 'this member'} an admin
            </label>
          `
          : '';
        return `${memberField}${adminField}`;
      })
      .join('');
    const inviteCodeField = edit
      ? `
        <div class="field">
          <label>Classroom invite code</label>
          <div class="toolbar">
            <input
              class="search"
              readonly
              value="${safe(g.joinCode || 'Ask an admin to create an invite code')}"
            />
            <button type="button" class="btn soft" data-action="copy-invite">Copy</button>
          </div>
          <div class="field-help">Anyone with this code can join this classroom.</div>
        </div>
      `
      : '';
    const body = `
      <div class="field">
        <label>Classroom name</label>
        <input
          name="name"
          required
          maxlength="50"
          value="${safe(g?.name || '')}"
          placeholder="e.g. Biology · Period 3"
        />
      </div>
      <div class="field">
        <label>Description</label>
        <textarea name="description" maxlength="180">${safe(g?.description || '')}</textarea>
      </div>
      <div class="field">
        <label>Invite classmates</label>
        <div class="field-help">
          Choose people to add who are already in your classroom network. Others can join with
          an invite code.
        </div>
        ${memberFields}
      </div>
      ${inviteCodeField}
    `;
    showModal(
      edit ? 'Manage classroom' : 'Create a classroom',
      edit
        ? 'Update the classroom details, membership, and admin roles.'
        : 'Start a welcoming space for your classmates. You’ll be its first admin.',
      body,
      edit ? 'Save changes' : 'Create classroom',
      'group-save',
      g?.id || null,
    );
  }
  function joinGroupModal() {
    showModal(
      'Join a classroom',
      'Paste the invite code shared by a classroom admin.',
      `
        <div class="field">
          <label>Classroom invite code</label>
          <input
            name="code"
            required
            maxlength="24"
            autocomplete="off"
            placeholder="e.g. BIO3-MOSS"
          />
        </div>
      `,
      'Join classroom',
      'join-save',
    );
  }
  function newStoryModal() {
    const classroomOptions = data.groups
      .filter((g) => g.admins.includes(me().id))
      .map((g) => `<option value="${g.id}">${safe(g.name)} classroom story</option>`)
      .join('');
    showModal(
      'Share a story',
      'A small moment from your day. Stories disappear after 24 hours.',
      `
        <div class="field">
          <label>What would you like to share?</label>
          <textarea
            name="text"
            required
            maxlength="240"
            placeholder="A little win, a question, a moment…"
          ></textarea>
        </div>
        <div class="field">
          <label>Share as</label>
          <select name="owner">
            <option value="personal">Your personal story</option>
            ${classroomOptions}
          </select>
          <div class="field-help">
            Only a classroom admin can post on behalf of a classroom.
          </div>
        </div>
      `,
      'Share story',
      'story-save',
    );
  }
  function newMeetingModal(id = null) {
    if (!data.groups.length) {
      toast('Create or join a classroom first.');
      return;
    }
    const m = id ? data.meetings.find((x) => x.id === id) : null;
    if (m && !isAdminFor(group(m.groupId))) {
      toast('Only classroom admins can manage meetings.');
      return;
    }
    const meetingBody = `
      <div class="field">
        <label>Classroom</label>
        <select name="groupId" required>${groupOptions(m?.groupId || activeGroup)}</select>
      </div>
      <div class="field">
        <label>Meeting title</label>
        <input
          name="title"
          required
          maxlength="70"
          value="${safe(m?.title || '')}"
          placeholder="Friday study circle"
        />
      </div>
      <div class="field">
        <label>Date</label>
        <input
          name="date"
          required
          type="date"
          min="${futureDate(0)}"
          value="${safe(m?.date || futureDate(1))}"
        />
      </div>
      <div class="field">
        <label>Time</label>
        <input
          name="time"
          required
          type="time"
          value="${safe(m?.time || '15:30')}"
        />
      </div>
      <div class="field">
        <label>Description (optional)</label>
        <textarea name="description" maxlength="240">${safe(m?.description || '')}</textarea>
      </div>
      <div class="field">
        <label>Meeting link (optional)</label>
        <input
          name="link"
          type="url"
          value="${safe(m?.link || '')}"
          placeholder="https://…"
        />
        <div class="field-help">ChatsWrap does not host video calls.</div>
      </div>
    `;
    showModal(
      m ? 'Edit meeting' : 'Plan a meeting',
      m
        ? 'Update this classroom meetup.'
        : 'Choose a time to gather. This creates a classroom event, not a video call.',
      meetingBody,
      m ? 'Save changes' : 'Schedule meeting',
      'meeting-save',
      id,
    );
  }
  function newPollModal() {
    if (!data.groups.length) {
      toast('Create or join a classroom first.');
      return;
    }
    const answerOptions = [0, 1, 2, 3, 4]
      .map(
        (index) => `
          <input
            name="option"
            ${index < 2 ? 'required' : ''}
            maxlength="60"
            placeholder="Option ${index + 1}"
            style="margin:4px 0"
          />
        `,
      )
      .join('');
    showModal(
      'Make a poll',
      'Ask your classroom a question and let everyone weigh in.',
      `
        <div class="field">
          <label>Classroom</label>
          <select name="groupId">${groupOptions()}</select>
        </div>
        <div class="field">
          <label>Question</label>
          <input
            name="question"
            required
            maxlength="120"
            placeholder="What should we do next?"
          />
        </div>
        <div class="field">
          <label>Answer options (2–5)</label>
          ${answerOptions}
        </div>
        <label class="check-row">
          <input name="allowChange" type="checkbox" />
          Let members change their vote
        </label>
        <label class="check-row">
          <input name="resultsBeforeVote" type="checkbox" checked />
          Show results before voting
        </label>
      `,
      'Create poll',
      'poll-save',
    );
  }
  function newGameModal() {
    if (!data.groups.length) {
      toast('Create or join a classroom first.');
      return;
    }
    showModal(
      'Start classroom trivia',
      'Invite classmates to join this quick round. Everyone answers at their own pace.',
      `
        <div class="field">
          <label>Classroom</label>
          <select name="groupId">${groupOptions()}</select>
        </div>
        <div class="field">
          <label>Game</label>
          <input value="Classroom nature trivia" disabled />
        </div>
        <div class="field-help">
          Three questions · individual answers · shared classroom round
        </div>
      `,
      'Start trivia',
      'game-save',
    );
  }
  function profileModal() {
    const u = me();
    const profileBody = `
      <div class="field">
        <label>Display name</label>
        <input name="name" required maxlength="40" value="${safe(u.name)}" />
      </div>
      <div class="field">
        <label>Verified email</label>
        <input readonly value="${safe(u.email || 'Not added')}" />
      </div>
      <div class="field">
        <label>Verified phone</label>
        <input readonly value="${safe(u.phone || 'Not added')}" />
      </div>
      <div class="field">
        <label>Profile picture</label>
        <input
          type="file"
          name="photo"
          accept="image/png,image/jpeg,image/gif,image/webp"
        />
      </div>
      <button class="btn light small" type="button" data-action="change-contact">
        Change sign-in contact
      </button>
      <div class="field-help">Contact changes are verified before they take effect.</div>
    `;
    showModal(
      'Edit your profile',
      'Update the name and picture classmates see.',
      profileBody,
      'Save profile',
      'profile-save',
    );
  }
  function viewProfileModal(userId) {
    const profile = user(userId);
    if (!profile) {
      toast('This profile is not available.');
      return;
    }
    const sharedGroups = data.groups.filter(
      (classroom) => classroom.members.includes(profile.id) && classroom.members.includes(me().id),
    );
    const contact = profile.id === me().id ? profile.email || profile.phone : '';
    showModal(
      `${profile.name}'s profile`,
      'Profile details shared with your classroom community.',
      `<div class="profile-view">
        <div class="profile-view-header">
          ${avatar(profile, 'profile-view-avatar')}
          <div><h3>${safe(profile.name)}</h3><p>${safe(profile.role)}</p></div>
        </div>
        ${contact ? `<div class="profile-view-detail"><span>Verified contact</span><strong>${safe(contact)}</strong></div>` : ''}
        <div class="profile-view-detail">
          <span>Shared classrooms</span>
          <strong>${sharedGroups.length ? sharedGroups.map((classroom) => safe(classroom.name)).join(', ') : 'None yet'}</strong>
        </div>
      </div>`,
      'Close',
      'theme-close',
    );
  }
  function changeContactModal() {
    showModal(
      'Change sign-in contact',
      appConfig.otpMode === 'development'
        ? 'A development verification code will appear here. No email or text is sent.'
        : 'A verification code will be sent to your new contact.',
      `
        <div class="field">
          <label>Contact type</label>
          <select name="method">
            <option value="email">Gmail address</option>
            <option value="phone">Phone number</option>
          </select>
        </div>
        <div class="field">
          <label>New contact</label>
          <input
            name="contact"
            required
            maxlength="254"
            autocomplete="off"
            placeholder="you@gmail.com or +1 555 010 1234"
          />
        </div>
      `,
      'Request code',
      'contact-request',
    );
  }
  function newDmModal() {
    if (data.users.filter((u) => u.id !== me().id).length === 0) {
      toast('Join a classroom to find classmates first.');
      return;
    }
    const classmates = data.users
      .filter((u) => u.id !== me().id)
      .map((u) => `<option value="${u.id}">${safe(u.name)}</option>`)
      .join('');
    showModal(
      'Start a private conversation',
      'Choose a classmate. This opens a separate one-to-one chat.',
      `
        <div class="field">
          <label>Classmate</label>
          <select name="memberId" required>${classmates}</select>
        </div>
      `,
      'Open conversation',
      'dm-save',
    );
  }
  function themeModal() {
    const g = group();
    const themeOptions = themes
      .map(
        (theme, index) => `
          <button
            type="button"
            title="${theme.name}"
            class="theme-swatch ${(g.theme || 0) === index && !g.background ? 'active' : ''}"
            style="background:${theme.css}"
            data-set-theme="${index}"
          ></button>
        `,
      )
      .join('');
    showModal(
      'Make this chat yours',
      'Choose a gradient or use one of your own photos.',
      `
        <div class="field">
          <label>Chat background</label>
          <div class="theme-picker">${themeOptions}</div>
        </div>
        <button type="button" class="btn light" data-action="pick-background">
          ＋ Choose a background image
        </button>
        <div class="field-help" style="margin-top:9px">Photos are stored on this device.</div>
      `,
      'Done',
      'theme-close',
    );
  }
  // handlers
  function submitModal(form) {
    if (!modal) return;
    const fd = new FormData(form),
      action = modal.submitAction;
    const val = (k) => String(fd.get(k) || '').trim();
    if (action === 'camera-capture') {
      captureCameraPhoto();
      return;
    }
    if (action === 'join-save') {
      closeModal();
      requestJSON('/api/groups/join', {
        method: 'POST',
        body: JSON.stringify({ code: val('code') }),
      })
        .then(async (result) => {
          activeGroup = result.groupId;
          page = 'chat';
          await hydrateState();
          toast('You joined the classroom.');
        })
        .catch((error) => toast(error.message));
      return;
    }
    if (action === 'group-save') {
      const name = val('name');
      if (!name) {
        toast('Add a classroom name first.');
        return;
      }
      const members = fd.getAll('members').map(String);
      if (!members.includes(me().id)) members.push(me().id);
      if (modal.id) {
        const g = group(modal.id);
        g.name = name;
        g.description = val('description');
        g.members = [...new Set(members)];
        g.admins = [...new Set([...fd.getAll('admins').map(String), me().id])];
        activeGroup = g.id;
        toast('Classroom updated.');
      } else {
        const g = {
          id: uid('g'),
          name,
          description: val('description') || 'A classroom to learn and grow together.',
          color: ['#e7e3fa', '#e1f3eb', '#f8e9dc', '#e1edf8'][data.groups.length % 4],
          admins: [me().id],
          joinCode: Math.random().toString(36).slice(2, 10).toUpperCase(),
          members: [...new Set(members)],
          theme: 0,
          background: null,
        };
        data.groups.push(g);
        activeGroup = g.id;
        page = 'chat';
        toast('Your classroom is ready!');
      }
      save();
      closeModal();
      render();
      return;
    }
    if (action === 'story-save') {
      const owner = val('owner'),
        g = owner === 'personal' ? null : group(owner);
      if (g && !isAdminFor(g)) {
        toast('Only an admin can post a classroom story.');
        return;
      }
      data.stories.unshift({
        id: uid('s'),
        ownerId: me().id,
        groupId: g?.id || null,
        text: val('text'),
        time: Date.now(),
        expires: Date.now() + 86400000,
        seen: false,
      });
      save();
      closeModal();
      render();
      toast('Your story is up for 24 hours.');
      return;
    }
    if (action === 'meeting-save') {
      const link = val('link');
      if (link && !safeHttpUrl(link)) {
        toast('Meeting links must use http:// or https://.');
        return;
      }
      const g = group(val('groupId'));
      if (!isAdminFor(g)) {
        toast('Only a classroom admin can schedule its meetings.');
        return;
      }
      const m = {
        id: modal.id || uid('mt'),
        groupId: g.id,
        title: val('title'),
        date: val('date'),
        time: val('time'),
        description: val('description'),
        link: val('link'),
        creatorId: me().id,
      };
      if (modal.id) data.meetings[data.meetings.findIndex((x) => x.id === modal.id)] = m;
      else data.meetings.push(m);
      const edited = !!modal.id;
      save();
      closeModal();
      render();
      toast(edited ? 'Meeting updated.' : 'Meeting scheduled.');
      return;
    }
    if (action === 'poll-save') {
      const opts = fd
        .getAll('option')
        .map((x) => String(x).trim())
        .filter(Boolean);
      if (new Set(opts.map((o) => o.toLowerCase())).size !== opts.length) {
        toast('Each poll option needs to be different.');
        return;
      }
      if (opts.length < 2) {
        toast('Add at least two answer options.');
        return;
      }
      const g = group(val('groupId'));
      if (!g?.members.includes(me().id)) {
        toast('Join the classroom before creating a poll.');
        return;
      }
      data.polls.unshift({
        id: uid('p'),
        groupId: g.id,
        question: val('question'),
        options: opts,
        votes: {},
        creatorId: me().id,
        allowChange: fd.has('allowChange'),
        resultsBeforeVote: fd.has('resultsBeforeVote'),
        created: Date.now(),
      });
      save();
      closeModal();
      render();
      toast('Poll shared with the classroom.');
      return;
    }
    if (action === 'game-save') {
      const g = group(val('groupId'));
      data.games.unshift({
        id: uid('game'),
        groupId: g.id,
        title: 'Classroom nature trivia',
        questions: triviaBank.map((q) => ({ ...q })),
        index: 0,
        players: [me().id],
        answers: {},
        scores: {},
      });
      save();
      closeModal();
      page = 'games';
      render();
      toast('Trivia is ready. Invite your classmates to join!');
      return;
    }
    if (action === 'profile-save') {
      const apply = () => {
        me().name = val('name');
        save();
        closeModal();
        render();
        toast('Profile saved.');
      };
      const photo = fd.get('photo');
      if (photo && photo.size)
        readImage(photo, (result) => {
          me().avatar = result;
          apply();
        });
      else apply();
      return;
    }
    if (action === 'contact-request') {
      const method = val('method'),
        contact = val('contact');
      closeModal();
      requestJSON('/api/profile/request-contact-otp', {
        method: 'POST',
        body: JSON.stringify({ method, contact }),
      })
        .then((result) => {
          pendingContactChallenge = result.challengeId;
          const deliveryNote =
            result.delivery === 'development'
              ? `
                <b>Development code:</b> ${safe(result.developmentCode || 'Unavailable')}
                <br />No email or text was sent.
              `
              : 'A verification code was sent to your new contact.';
          const body = `
            <div class="auth-note">${deliveryNote}</div>
            <div class="field">
              <label>6-digit code</label>
              <input
                name="code"
                inputmode="numeric"
                pattern="[0-9]{6}"
                maxlength="6"
                required
              />
            </div>
          `;
          showModal(
            'Verify your new contact',
            'Enter the code to confirm that you can access this contact.',
            body,
            'Verify contact',
            'contact-verify',
          );
        })
        .catch((error) => toast(error.message));
      return;
    }
    if (action === 'contact-verify') {
      requestJSON('/api/profile/verify-contact-otp', {
        method: 'POST',
        body: JSON.stringify({ challengeId: pendingContactChallenge, code: val('code') }),
      })
        .then(async () => {
          pendingContactChallenge = null;
          closeModal();
          await hydrateState();
          toast('Your sign-in contact is verified and updated.');
        })
        .catch((error) => toast(error.message));
      return;
    }
    if (action === 'dm-save') {
      const id = val('memberId');
      let d = data.dms.find((x) => x.members.includes(me().id) && x.members.includes(id));
      if (!d) {
        d = { id: uid('dm'), members: [me().id, id], messages: [] };
        data.dms.push(d);
      }
      save();
      closeModal();
      activeThread = d.id;
      page = 'dm';
      render();
      return;
    }
    if (action === 'theme-close') {
      closeModal();
      return;
    }
  }
  function setChatTheme(index) {
    const g = group();
    if (!g) return;
    g.theme = index;
    g.background = null;
    save();
    closeModal();
    render();
    toast(`${themes[index].name} theme applied.`);
  }
  function readImage(file, callback) {
    if (!file || !/^image\/(png|jpeg|gif|webp)$/i.test(file.type)) {
      toast('Choose a PNG, JPG, GIF, or WebP image.');
      return;
    }
    if (file.size > 2 * 1024 * 1024) {
      toast('That image is larger than 2 MB. Choose a smaller one.');
      return;
    }
    const r = new FileReader();
    r.onload = () => callback(r.result);
    r.onerror = () => toast('The image could not be opened. Try another file.');
    r.readAsDataURL(file);
  }
  function sendMessage(text, file = null, sticker = null) {
    if (!text.trim() && !file && !sticker) return;
    const msg = { id: uid('m'), userId: me().id, text: text.trim(), time: Date.now() };
    if (file) msg.file = file;
    if (sticker && stickerDefinitions.some((item) => item.id === sticker)) msg.sticker = sticker;
    if (replyTo) {
      msg.replyContext = {
        id: replyTo.id,
        name: replyTo.name,
        text: replyTo.text,
        groupId: activeGroup,
      };
      replyTo = null;
    }
    if (page === 'dm') {
      data.dms.find((x) => x.id === activeThread).messages.push(msg);
    } else {
      msg.groupId = activeGroup;
      data.messages.push(msg);
    }
    save();
    render();
  }
  function privateReply() {
    if (!replyTo) return;
    if (replyTo.userId === me().id) {
      replyTo = null;
      toast('Choose a classmate’s message to send a private reply.');
      return;
    }
    let d = data.dms.find((x) => x.members.includes(me().id) && x.members.includes(replyTo.userId));
    if (!d) {
      d = {
        id: uid('dm'),
        members: [me().id, replyTo.userId],
        messages: [],
        context: { text: replyTo.text, groupId: activeGroup, messageId: replyTo.id },
      };
      data.dms.push(d);
    } else if (!d.context)
      d.context = { text: replyTo.text, groupId: activeGroup, messageId: replyTo.id };
    activeThread = d.id;
    replyTo = null;
    page = 'dm';
    save();
    render();
    toast('Private reply opened with the original message context.');
  }
  function handleReply(id, privateMsg) {
    const messages = privateMsg
      ? data.dms.find((d) => d.id === activeThread)?.messages || []
      : data.messages.filter((m) => m.groupId === activeGroup);
    const m = messages.find((x) => x.id === id);
    if (!m) return;
    if (privateMsg) {
      toast('Replies can be sent directly in this private chat.');
      return;
    }
    replyTo = {
      id: m.id,
      userId: m.userId,
      name: user(m.userId).name,
      text: displayContent(m.id, m.text) || 'Attachment',
    };
    render();
    document.getElementById('message-input')?.focus();
  }
  async function handleSubmit(e) {
    e.preventDefault();
    try {
      if (e.target.id === 'modal-form') {
        submitModal(e.target);
        return;
      }
      if (e.target.id === 'auth-form') {
        let contact = document.getElementById('auth-contact').value.trim();
        if (authMethod === 'phone' && !contact.startsWith('+')) {
          const selectedCode =
            authCountryCode === 'other'
              ? document.getElementById('auth-custom-country-code').value.trim()
              : authCountryCode;
          contact = `+${selectedCode.replace(/\D/g, '')}${contact.replace(/\D/g, '')}`;
        } else if (authMethod === 'phone') {
          contact = `+${contact.replace(/\D/g, '')}`;
        }
        const result = await requestJSON('/api/auth/request-otp', {
          method: 'POST',
          body: JSON.stringify({ method: authMethod, contact }),
        });
        authContact = contact;
        authChallenge = result.challengeId;
        authDevCode = result.developmentCode || null;
        authDelivery = result.delivery || 'provider';
        authStep = 'code';
        renderAuth();
        document.getElementById('auth-name').focus();
        return;
      }
      if (e.target.id === 'otp-form') {
        await requestJSON('/api/auth/verify-otp', {
          method: 'POST',
          body: JSON.stringify({
            challengeId: authChallenge,
            code: document.getElementById('auth-code').value,
            name: document.getElementById('auth-name').value.trim(),
            schoolName: document.getElementById('auth-school-name').value.trim(),
            schoolInviteCode: document.getElementById('auth-school-code').value.trim(),
            schoolRole: document.getElementById('auth-school-role').value,
          }),
        });
        authStep = 'start';
        authDevCode = null;
        page = 'home';
        activeGroup = null;
        await hydrateState();
        toast('You’re signed in. Welcome to ChatsWrap!');
      }
    } catch (error) {
      toast(error.message);
    }
  }
  function fileSize(n) {
    return n < 1024
      ? `${n} B`
      : n < 1024 * 1024
        ? `${(n / 1024).toFixed(1)} KB`
        : `${(n / 1024 / 1024).toFixed(1)} MB`;
  }
  function attachmentType(file) {
    const supported = new RegExp(
      [
        '^image/(png|jpeg|gif|webp|heic|heif)$',
        '^audio/(mpeg|ogg|wav|webm|mp4)$',
        '^application/pdf$',
        '^text/(plain|csv)$',
        '^application/(msword|vnd\\.ms-excel|vnd\\.ms-powerpoint|vnd\\.openxml-officedocument\\.[^;]+|zip)$',
      ].join('|'),
      'i',
    );
    if (supported.test(file.type)) return file.type;
    const extension = file.name.toLowerCase().split('.').pop();
    return (
      {
        png: 'image/png',
        jpg: 'image/jpeg',
        jpeg: 'image/jpeg',
        gif: 'image/gif',
        webp: 'image/webp',
        heic: 'image/heic',
        heif: 'image/heif',
        avif: 'image/avif',
        mp3: 'audio/mpeg',
        wav: 'audio/wav',
        ogg: 'audio/ogg',
        webm: 'audio/webm',
        mp4: 'audio/mp4',
        m4a: 'audio/mp4',
        pdf: 'application/pdf',
        txt: 'text/plain',
        csv: 'text/csv',
        doc: 'application/msword',
        docx: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
        xls: 'application/vnd.ms-excel',
        xlsx: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
        ppt: 'application/vnd.ms-powerpoint',
        pptx: 'application/vnd.openxmlformats-officedocument.presentationml.presentation',
        zip: 'application/zip',
      }[extension] || ''
    );
  }
  async function attachmentPicked(file, asSticker = false) {
    if (!file) return;
    const type = attachmentType(file);
    const accepted =
      /^image\/(png|jpeg|gif|webp|heic|heif|avif)$/i.test(type) ||
      /^audio\/(mpeg|ogg|wav|webm|mp4)$/i.test(type) ||
      type === 'application/pdf' ||
      type === 'text/plain' ||
      type === 'text/csv' ||
      /^application\/(msword|vnd\.ms-excel|vnd\.ms-powerpoint|vnd\.openxmlformats-officedocument\.[^;]+|zip)$/i.test(
        type,
      );
    if (!accepted) {
      toast('Unsupported file. Try an image, audio clip, PDF, or document.');
      return;
    }
    if (file.size > 2 * 1024 * 1024) {
      toast('Files are limited to 2 MB in this local demo.');
      return;
    }
    let content;
    try {
      content = await new Promise((resolve, reject) => {
        const r = new FileReader();
        r.onload = () => resolve(r.result);
        r.onerror = () => reject(new Error('The selected file could not be read.'));
        r.readAsDataURL(new Blob([file], { type }));
      });
    } catch (error) {
      toast(error.message);
      return;
    }
    sendMessage('', {
      name: file.name,
      type,
      size: file.size,
      sizeLabel: fileSize(file.size),
      content,
      ...(asSticker ? { isSticker: true } : {}),
    });
  }
  function stopCameraStream() {
    if (cameraStream) {
      cameraStream.getTracks().forEach((track) => track.stop());
      cameraStream = null;
    }
    const preview = document.getElementById('camera-preview');
    if (preview) preview.srcObject = null;
  }
  function setCameraStatus(message, canRetry = false) {
    const status = document.getElementById('camera-status');
    if (status) {
      status.textContent = message;
      status.hidden = !message;
    }
    const retryButton = document.getElementById('camera-retry');
    if (retryButton) retryButton.hidden = !canRetry;
  }
  function cameraErrorMessage(error) {
    if (!window.isSecureContext) return 'Camera access requires HTTPS or localhost.';
    switch (error?.name) {
      case 'NotAllowedError':
      case 'PermissionDeniedError':
      case 'SecurityError':
        return 'Camera access was denied. Allow camera access in your browser settings and try again.';
      case 'NotFoundError':
        return 'No camera was found on this device.';
      case 'NotReadableError':
        return 'The camera is already in use by another app.';
      case 'OverconstrainedError':
      case 'ConstraintNotSatisfiedError':
        return 'No alternate front or rear camera is available on this device.';
      default:
        return 'Could not open the camera. Check the camera connection and browser permissions.';
    }
  }
  async function startCamera(facingMode, requireFacing = false) {
    const mediaDevices = navigator.mediaDevices;
    if (!mediaDevices?.getUserMedia) {
      throw new Error('Live camera access is unavailable in this browser.');
    }
    const requestId = ++cameraRequestId;
    const switchButton = document.getElementById('camera-switch');
    const captureButton = document.getElementById('camera-capture-button');
    const previousStream = cameraStream;
    if (switchButton) switchButton.disabled = true;
    if (captureButton) captureButton.disabled = true;
    setCameraStatus(previousStream ? 'Switching camera…' : 'Requesting camera access…');

    let nextStream;
    try {
      nextStream = await mediaDevices.getUserMedia({
        video: {
          facingMode: requireFacing ? { exact: facingMode } : { ideal: facingMode },
        },
        audio: false,
      });
      const preview = document.getElementById('camera-preview');
      if (requestId !== cameraRequestId || !preview) {
        nextStream.getTracks().forEach((track) => track.stop());
        return;
      }

      preview.srcObject = nextStream;
      preview.hidden = false;
      cameraStream = nextStream;
      cameraFacingMode = facingMode;
      previousStream?.getTracks().forEach((track) => track.stop());
      setCameraStatus('');
      preview.play().catch(() => {
        if (cameraStream === nextStream) {
          setCameraStatus('The camera preview could not start. Tap Try again.', true);
        }
      });
    } catch (error) {
      nextStream?.getTracks().forEach((track) => track.stop());
      if (requestId === cameraRequestId) {
        const preview = document.getElementById('camera-preview');
        if (preview) preview.srcObject = cameraStream;
      } else {
        return;
      }
      throw error;
    } finally {
      if (requestId === cameraRequestId) {
        if (switchButton) switchButton.disabled = false;
        const currentCaptureButton = document.getElementById('camera-capture-button');
        if (currentCaptureButton) currentCaptureButton.disabled = !cameraStream;
      }
    }
  }
  function openCameraModal() {
    if (!navigator.mediaDevices?.getUserMedia) {
      toast('Live camera preview is unavailable. Opening the device camera picker instead.');
      document.getElementById('camera-input')?.click();
      return;
    }
    cameraFacingMode = 'environment';
    showModal(
      'Take a photo',
      'Allow camera access when prompted. Switch between cameras before capturing.',
      `<div class="camera-stage">
        <video
          class="camera-preview"
          id="camera-preview"
          aria-label="Camera preview"
          autoplay
          playsinline
          muted
          hidden
        ></video>
        <div class="camera-status" id="camera-status" role="status">Waiting for camera access…</div>
      </div>
      <div class="camera-controls">
        <button class="btn light" type="button" id="camera-switch" data-action="switch-camera">Switch camera</button>
        <button class="btn light" type="button" id="camera-retry" data-action="retry-camera" hidden>Try again</button>
      </div>`,
      'Take photo',
      'camera-capture',
    );
    startCamera(cameraFacingMode).catch((error) => {
      setCameraStatus(cameraErrorMessage(error), true);
    });
  }
  async function switchCamera() {
    const nextFacingMode = cameraFacingMode === 'environment' ? 'user' : 'environment';
    try {
      await startCamera(nextFacingMode, true);
    } catch (error) {
      setCameraStatus(cameraErrorMessage(error), true);
    }
  }
  function captureCameraPhoto() {
    const preview = document.getElementById('camera-preview');
    if (!cameraStream || !preview?.videoWidth || !preview.videoHeight) {
      setCameraStatus('Wait for the camera preview to be ready before taking a photo.', true);
      return;
    }

    const scale = Math.min(1, 1280 / Math.max(preview.videoWidth, preview.videoHeight));
    const canvas = document.createElement('canvas');
    canvas.width = Math.round(preview.videoWidth * scale);
    canvas.height = Math.round(preview.videoHeight * scale);
    const context = canvas.getContext('2d');
    if (!context) {
      setCameraStatus('The photo could not be captured. Try again.', true);
      return;
    }
    context.drawImage(preview, 0, 0, canvas.width, canvas.height);
    const requestId = cameraRequestId;
    const captureButton = document.getElementById('camera-capture-button');
    if (captureButton) captureButton.disabled = true;
    canvas.toBlob(
      (blob) => {
        if (requestId !== cameraRequestId) return;
        if (!blob) {
          if (captureButton) captureButton.disabled = false;
          setCameraStatus('The photo could not be captured. Try again.', true);
          return;
        }
        const file = new File([blob], `camera-${Date.now()}.jpg`, { type: 'image/jpeg' });
        closeModal();
        attachmentPicked(file);
      },
      'image/jpeg',
      0.78,
    );
  }
  app.addEventListener('submit', handleSubmit);
  app.addEventListener('input', (e) => {
    if (e.target.id === 'chat-search') {
      const q = e.target.value.toLowerCase();
      document
        .querySelectorAll('#chat-list .chat-row')
        .forEach(
          (r) => (r.style.display = r.textContent.toLowerCase().includes(q) ? 'flex' : 'none'),
        );
    }
  });
  app.addEventListener('keydown', (e) => {
    const picker = e.target.closest('.phone-country-picker');
    if (picker) {
      const menu = picker.querySelector('.country-code-menu');
      const trigger = picker.querySelector('.country-code-trigger');
      const options = [...picker.querySelectorAll('.country-code-option')];
      const activeIndex = options.indexOf(document.activeElement);
      if (e.key === 'Escape') {
        closeCountryCodeMenu(true);
        return;
      }
      if (
        (e.target === trigger && ['ArrowDown', 'ArrowUp'].includes(e.key)) ||
        (activeIndex >= 0 && ['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(e.key))
      ) {
        e.preventDefault();
        menu.hidden = false;
        trigger.setAttribute('aria-expanded', 'true');
        const selectedIndex = options.findIndex(
          (option) => option.dataset.countryCode === authCountryCode,
        );
        const nextIndex =
          e.key === 'Home'
            ? 0
            : e.key === 'End'
              ? options.length - 1
              : e.key === 'ArrowUp'
                ? (activeIndex >= 0 ? activeIndex : selectedIndex) <= 0
                  ? options.length - 1
                  : (activeIndex >= 0 ? activeIndex : selectedIndex) - 1
                : ((activeIndex >= 0 ? activeIndex : selectedIndex) + 1) % options.length;
        options[nextIndex]?.focus();
        options[nextIndex]?.scrollIntoView({ block: 'nearest' });
        return;
      }
    }
    if (e.target.id === 'message-input' && e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage(e.target.value);
    }
  });
  app.addEventListener('click', (e) => {
    const action = e.target.closest('button[data-action]')?.dataset.action;
    if (action === 'sign-in') {
      showLogin = true;
      authStep = 'start';
      renderAuth();
    } else if (action === 'marketing-home') {
      showLogin = false;
      render();
    } else return;
    e.stopImmediatePropagation();
  });
  app.addEventListener('click', (e) => {
    const countryOption = e.target.closest('button[data-country-code]');
    if (countryOption) {
      chooseCountryCode(countryOption.dataset.countryCode);
      return;
    }
    const countryTrigger = e.target.closest('#auth-country-code-trigger');
    if (countryTrigger) {
      const menu = document.getElementById('auth-country-code-menu');
      const shouldOpen = menu.hidden;
      menu.hidden = !shouldOpen;
      countryTrigger.setAttribute('aria-expanded', String(shouldOpen));
      if (shouldOpen) {
        const selectedOption = [...menu.querySelectorAll('[data-country-code]')].find(
          (option) => option.dataset.countryCode === authCountryCode,
        );
        (selectedOption || menu.querySelector('[data-country-code]'))?.focus();
      }
      return;
    }
    const t = e.target.closest('button,[data-open-chat],[data-open-dm],[data-story]');
    if (!t) return;
    if (t.dataset.sticker) {
      sendMessage('', null, t.dataset.sticker);
      return;
    }
    if (t.dataset.nav) {
      page = t.dataset.nav;
      replyTo = null;
      render();
      return;
    }
    if (t.dataset.group) {
      activeGroup = t.dataset.group;
      page = 'chat';
      replyTo = null;
      render();
      return;
    }
    if (t.dataset.openChat) {
      activeGroup = t.dataset.openChat;
      page = 'chat';
      replyTo = null;
      render();
      return;
    }
    if (t.dataset.openDm) {
      activeThread = t.dataset.openDm;
      page = 'dm';
      render();
      return;
    }
    if (t.dataset.scrollStories) {
      document.getElementById('stories-row')?.scrollBy({
        left: Number(t.dataset.scrollStories) * 220,
        behavior: 'smooth',
      });
      return;
    }
    if (t.dataset.profile) {
      closeModal();
      viewProfileModal(t.dataset.profile);
      return;
    }
    if (t.dataset.story) {
      const s = data.stories.find((x) => x.id === t.dataset.story);
      if (s) {
        const author = user(s.ownerId);
        s.seen = true;
        save();
        const storyContext = `${
          s.groupId ? `${group(s.groupId)?.name} · ` : ''
        }${timeAgo(s.time)} · expires after 24 hours`;
        const storyBody = `
          <div class="story-viewer">
            <button
              type="button"
              class="story-viewer-profile"
              data-profile="${author.id}"
              aria-label="View ${safe(author.name)}'s full profile"
            >
              ${avatar(author, 'story-viewer-avatar')}
              <span>
                <strong>${safe(author.name)}</strong>
                <small>${safe(author.role)} · View full profile</small>
              </span>
            </button>
            <p class="story-viewer-text">${safe(displayContent(s.id, s.text))}</p>
          </div>
        `;
        showModal('Classroom story', storyContext, storyBody, 'Close', 'theme-close');
      }
      return;
    }
    if (t.dataset.action) {
      const a = t.dataset.action;
      if (a === 'new-group') createGroupModal();
      else if (a === 'join-group') joinGroupModal();
      else if (a === 'edit-group') createGroupModal(true);
      else if (a === 'new-story') newStoryModal();
      else if (a === 'new-meeting') newMeetingModal();
      else if (a === 'new-poll') newPollModal();
      else if (a === 'new-game') newGameModal();
      else if (a === 'edit-profile') profileModal();
      else if (a === 'change-contact') changeContactModal();
      else if (a === 'new-dm') newDmModal();
      else if (a === 'theme') themeModal();
      else if (a === 'group-info')
        document.querySelector('.group-info')?.classList.toggle('mobile-open');
      else if (a === 'close-modal') closeModal();
      else if (a === 'copy-invite') {
        const code = group()?.joinCode;
        if (code) {
          navigator.clipboard
            ?.writeText(code)
            .then(() => toast('Invite code copied.'))
            .catch(() => toast('Invite code: ' + code));
        } else toast('This classroom has no invite code yet.');
      } else if (a === 'cancel-reply') {
        replyTo = null;
        render();
      } else if (a === 'private-reply') privateReply();
      else if (a === 'attach') toggleComposerPopover('attachment-menu', t);
      else if (a === 'toggle-emoji') toggleComposerPopover('emoji-picker', t);
      else if (a === 'device-emoji-keyboard') {
        closeComposerPopovers();
        document.getElementById('message-input')?.focus();
      } else if (a === 'send') {
        const input = document.getElementById('message-input');
        if (input) sendMessage(input.value);
      } else if (a === 'toggle-stickers') toggleComposerPopover('sticker-picker', t);
      else if (a === 'choose-photo') {
        closeComposerPopovers();
        document.getElementById('photo-input').click();
      } else if (a === 'choose-camera') {
        closeComposerPopovers();
        openCameraModal();
      } else if (a === 'switch-camera') {
        switchCamera();
      } else if (a === 'retry-camera') {
        startCamera(cameraFacingMode).catch((error) => {
          setCameraStatus(cameraErrorMessage(error), true);
        });
      } else if (a === 'choose-file') {
        closeComposerPopovers();
        document.getElementById('file-input').click();
      } else if (a === 'choose-sticker-file') {
        closeComposerPopovers();
        document.getElementById('sticker-input').click();
      } else if (a === 'pick-background') document.getElementById('background-input').click();
      else if (a === 'sign-out') {
        requestJSON('/api/auth/logout', { method: 'POST' }).finally(() => {
          data.currentUser = null;
          authStep = 'start';
          render();
        });
      } else if (a === 'auth-back') {
        authStep = 'start';
        renderAuth();
      } else if (a === 'demo-login') {
        requestJSON('/api/auth/demo-login', { method: 'POST' })
          .then(() => {
            page = 'home';
            activeGroup = 'g1';
            return hydrateState();
          })
          .catch((error) => toast(error.message));
      } else if (a === 'invite') {
        const g = group();
        if (g && isAdmin(g)) createGroupModal(true);
        else toast('Ask a classroom admin for an invite code, then choose Join with code.');
      } else if (a === 'notifications') toast('You’re all caught up.');
      else if (a === 'dm-context') {
        const d = data.dms.find((x) => x.id === activeThread);
        toast(
          d?.context
            ? `Private reply to a message in ${group(d.context.groupId)?.name || 'your classroom'}.`
            : 'Private conversation.',
        );
      }
      return;
    }
    if (t.dataset.reply) {
      handleReply(t.dataset.reply, t.dataset.private === '1');
      return;
    }
    if (t.dataset.fileDetails) {
      const m =
        page === 'dm'
          ? data.dms
              .find((d) => d.id === activeThread)
              ?.messages.find((x) => x.id === t.dataset.fileDetails)
          : data.messages.find((x) => x.id === t.dataset.fileDetails);
      if (m?.file)
        showModal(
          'Attachment details',
          'This file is stored in your browser for this local demo.',
          `
            <div style="padding:14px;background:#f7f6fb;border-radius:12px;font-size:11px">
              <b>${safe(m.file.name)}</b>
              <br />
              <span class="muted">
                ${safe(m.file.type || 'Unknown type')} · ${safe(m.file.sizeLabel)}
              </span>
            </div>
          `,
          'Done',
          'theme-close',
        );
      return;
    }
    if (t.dataset.themeGlobal) {
      data.settings.theme = t.dataset.themeGlobal;
      save();
      render();
      toast(`${t.dataset.themeGlobal} theme selected.`);
      return;
    }
    if (t.dataset.setTheme !== undefined) {
      setChatTheme(Number(t.dataset.setTheme));
      return;
    }
    if (t.dataset.editMeeting) {
      newMeetingModal(t.dataset.editMeeting);
      return;
    }
    if (t.dataset.cancelMeeting) {
      const m = data.meetings.find((x) => x.id === t.dataset.cancelMeeting);
      if (m && isAdminFor(group(m.groupId)) && confirm(`Cancel “${m.title}” for the classroom?`)) {
        data.meetings = data.meetings.filter((x) => x.id !== m.id);
        data.deletedMeetingIds ||= [];
        data.deletedMeetingIds.push(m.id);
        save();
        render();
        toast('Meeting cancelled.');
      }
      return;
    }
    if (t.dataset.vote !== undefined) {
      const p = data.polls.find((x) => x.id === t.dataset.vote);
      if (!p) return;
      if (!group(p.groupId)?.members.includes(me().id)) {
        toast('Join this classroom to vote.');
        return;
      }
      if (Object.hasOwn(p.votes, me().id) && !p.allowChange) {
        toast('You’ve already voted in this poll.');
        return;
      }
      p.votes[me().id] = Number(t.dataset.option);
      save();
      render();
      toast('Your vote has been counted.');
      return;
    }
    if (t.dataset.joinGame) {
      const g = data.games.find((x) => x.id === t.dataset.joinGame);
      if (g && !g.players.includes(me().id)) {
        g.players.push(me().id);
        save();
        render();
        toast('You joined the classroom game.');
      }
      return;
    }
    if (t.dataset.leaveGame) {
      const g = data.games.find((x) => x.id === t.dataset.leaveGame);
      if (g) {
        g.players = g.players.filter((id) => id !== me().id);
        save();
        render();
        toast('You left the classroom game.');
      }
      return;
    }
    if (t.dataset.answerGame !== undefined) {
      const g = data.games.find((x) => x.id === t.dataset.answerGame);
      if (!g || !g.players.includes(me().id) || g.answers[me().id] !== undefined) return;
      const ans = Number(t.dataset.answer);
      g.answers[me().id] = ans;
      g.scores[me().id] = (g.scores[me().id] || 0) + (ans === g.questions[g.index].answer ? 1 : 0);
      save();
      render();
      return;
    }
    if (t.dataset.nextGame) {
      const g = data.games.find((x) => x.id === t.dataset.nextGame);
      if (g) {
        if (g.index < g.questions.length - 1) {
          g.index++;
          g.answers = {};
        } else g.index = g.questions.length;
        save();
        render();
      }
      return;
    }
    if (t.dataset.authMethod) {
      authMethod = t.dataset.authMethod;
      renderAuth();
      return;
    }
    if (t.id === 'send') {
      const input = document.getElementById('message-input');
      if (input) sendMessage(input.value);
      return;
    }
  });
  document.addEventListener('click', (e) => {
    if (e.target.id === 'modal-overlay') closeModal();
    if (!e.target.closest('.phone-country-picker')) closeCountryCodeMenu();
  });
  ['photo-input', 'camera-input', 'file-input'].forEach((id) => {
    document.getElementById(id).addEventListener('change', (e) => {
      attachmentPicked(e.target.files?.[0]);
      e.target.value = '';
    });
  });
  document.getElementById('sticker-input').addEventListener('change', (e) => {
    attachmentPicked(e.target.files?.[0], true);
    e.target.value = '';
  });
  document.addEventListener('click', (e) => {
    if (e.target.closest('.composer')) return;
    closeComposerPopovers();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    closeComposerPopovers();
  });
  document.getElementById('background-input').addEventListener('change', (e) => {
    const file = e.target.files?.[0];
    if (file)
      readImage(file, (result) => {
        if (!group()) {
          toast('Create or join a classroom first.');
          return;
        }
        group().background = result;
        save();
        closeModal();
        render();
        toast('Your photo background is ready.');
      });
    e.target.value = '';
  });
  app.addEventListener('change', (e) => {
    if (e.target.id === 'appearance-mode') {
      appearance = e.target.value;
      try {
        localStorage.setItem('chatswrap-appearance', appearance);
        appearanceStorageAvailable = true;
      } catch {
        appearanceStorageAvailable = false;
        toast('This browser cannot save your appearance preference.');
      }
      applyAppearance();
      return;
    }
    if (
      e.target.name === 'owner' &&
      e.target.value !== 'personal' &&
      !isAdminFor(group(e.target.value))
    ) {
      e.target.value = 'personal';
      toast('Only classroom admins can post group stories.');
    }
  });
  app.addEventListener('input', (e) => {
    if (e.target.id === 'auth-custom-country-code') {
      authCustomCountryCode = e.target.value.trim();
      if (authCountryCode === 'other') {
        const trigger = document.getElementById('auth-country-code-trigger');
        if (trigger) {
          trigger.textContent = authCustomCountryCode || '+';
          trigger.setAttribute(
            'aria-label',
            `Country calling code ${authCustomCountryCode || '+'}`,
          );
        }
      }
    }
  });
  function safeHttpUrl(value) {
    try {
      const u = new URL(value);
      return ['http:', 'https:'].includes(u.protocol) ? u.href : '';
    } catch {
      return '';
    }
  }
  async function pollState() {
    if (
      !data.currentUser ||
      modal ||
      ['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName)
    )
      return;
    try {
      const next = await requestJSON('/api/bootstrap');
      if (JSON.stringify(next) !== JSON.stringify(data)) {
        data = next;
        render();
      }
    } catch (error) {
      if (error.status === 401) {
        data.currentUser = null;
        clearInterval(refreshTimer);
        render();
      }
    }
  }
  async function setup() {
    try {
      const config = await fetch('/api/health', { credentials: 'same-origin', cache: 'no-store' });
      if (config.ok) appConfig = await config.json();
      const response = await fetch('/api/bootstrap', {
        credentials: 'same-origin',
        cache: 'no-store',
      });
      if (response.status === 401) {
        data.currentUser = null;
        render();
        return;
      }
      if (!response.ok) throw new Error('Server returned ' + response.status);
      data = await response.json();
      activeGroup = data.groups[0]?.id || null;
      page = 'home';
      render();
      refreshTimer = setInterval(pollState, 4000);
    } catch {
      app.innerHTML = `
        <main class="auth">
          <section class="auth-card">
            <div class="auth-logo">
              <div class="brand">
                <img class="brand-logo" src="/logo.svg" alt="ChatsWrap">
              </div>
              <p>Your classroom, all in one place.</p>
            </div>
            <h2>Start the ChatsWrap server</h2>
            <p>
              Open a terminal in the ChatsWrap folder and run <code>npm start</code>, then
              visit <code>http://localhost:3000</code>.
            </p>
          </section>
        </main>
      `;
      syncBrandLogos();
    }
  }
  applyAppearance();
  if (!appearanceStorageAvailable)
    toast('Appearance preference storage is unavailable in this browser.');
  const systemAppearance = window.matchMedia('(prefers-color-scheme: dark)');
  const onSystemAppearanceChange = () => {
    if (appearance === 'system') applyAppearance();
  };
  if (systemAppearance.addEventListener)
    systemAppearance.addEventListener('change', onSystemAppearanceChange);
  else systemAppearance.addListener(onSystemAppearanceChange);
  setup();
})();
