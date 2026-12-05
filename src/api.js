// Accounts and saved progress. Signed-in warriors save to Netlify Blobs through /api;
// guests (or local dev without Netlify) save to this browser's localStorage.

const SESSION_KEY = 'sw-session';
const GUEST_KEY = 'sw-guest-progress';

export const EMPTY_PROGRESS = {
  character: null,
  chars: {},
  swords: {},
  settings: { music: true, volume: 0.45 },
};

function safeGet(key) {
  try {
    const v = localStorage.getItem(key);
    return v ? JSON.parse(v) : null;
  } catch {
    return null;
  }
}
function safeSet(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* storage unavailable */
  }
}
function safeRemove(key) {
  try {
    localStorage.removeItem(key);
  } catch {
    /* storage unavailable */
  }
}

export function normalize(p) {
  const base = structuredClone(EMPTY_PROGRESS);
  if (!p || typeof p !== 'object') return base;
  return {
    ...base,
    ...p,
    chars: p.chars || {},
    swords: p.swords || {},
    settings: { ...base.settings, ...(p.settings || {}) },
  };
}

export function loadSession() {
  return safeGet(SESSION_KEY);
}

export function loadGuest() {
  return normalize(safeGet(GUEST_KEY));
}

async function call(path, options = {}) {
  const res = await fetch(`/api/${path}`, {
    ...options,
    headers: { 'Content-Type': 'application/json', ...(options.headers || {}) },
  });
  let body = {};
  try {
    body = await res.json();
  } catch {
    throw new Error('The game server is not reachable here. You can still play as a guest.');
  }
  if (!res.ok) throw new Error(body.error || 'Something went wrong.');
  return body;
}

export async function register(username, password) {
  const r = await call('register', { method: 'POST', body: JSON.stringify({ username, password }) });
  safeSet(SESSION_KEY, { token: r.token, username: r.username });
  return { username: r.username, token: r.token, progress: normalize(r.progress) };
}

export async function login(username, password) {
  const r = await call('login', { method: 'POST', body: JSON.stringify({ username, password }) });
  safeSet(SESSION_KEY, { token: r.token, username: r.username });
  return { username: r.username, token: r.token, progress: normalize(r.progress) };
}

export async function fetchProgress(token) {
  const r = await call('progress', { headers: { Authorization: `Bearer ${token}` } });
  return normalize(r.progress);
}

export function logout() {
  safeRemove(SESSION_KEY);
}

let saveTimer = null;
export function saveProgress(session, progress) {
  if (!session) {
    safeSet(GUEST_KEY, progress);
    return;
  }
  safeSet(`sw-cache-${session.username.toLowerCase()}`, progress);
  clearTimeout(saveTimer);
  saveTimer = setTimeout(() => {
    fetch('/api/progress', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${session.token}` },
      body: JSON.stringify({ progress }),
    }).catch(() => {});
  }, 700);
}
