// SpiritWarriors : THE GAME — user accounts and saved progress in Netlify Blobs.
//
// Routes (all under /api):
//   POST /api/register  { username, password }  -> { token, username, progress }
//   POST /api/login     { username, password }  -> { token, username, progress }
//   GET  /api/progress  (Authorization: Bearer <token>) -> { progress }
//   PUT  /api/progress  (Authorization: Bearer <token>) { progress } -> { ok }
//
// Stores:
//   sw-users     key = lowercase username -> { username, salt, hash, createdAt }
//   sw-progress  key = lowercase username -> progress JSON
//   sw-meta      key = "secret" -> random signing secret (created on first use)

import { getStore } from '@netlify/blobs';
import crypto from 'node:crypto';

const json = (status, body) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' },
  });

const users = () => getStore({ name: 'sw-users', consistency: 'strong' });
const progressStore = () => getStore({ name: 'sw-progress', consistency: 'strong' });
const meta = () => getStore({ name: 'sw-meta', consistency: 'strong' });

async function getSecret() {
  if (process.env.SW_TOKEN_SECRET) return process.env.SW_TOKEN_SECRET;
  const store = meta();
  let secret = await store.get('secret');
  if (!secret) {
    secret = crypto.randomBytes(32).toString('hex');
    await store.set('secret', secret);
  }
  return secret;
}

function hashPassword(password, salt) {
  return crypto.scryptSync(password, salt, 64).toString('hex');
}

async function makeToken(key) {
  const secret = await getSecret();
  const payload = Buffer.from(JSON.stringify({ u: key, t: Date.now() })).toString('base64url');
  const sig = crypto.createHmac('sha256', secret).update(payload).digest('base64url');
  return `${payload}.${sig}`;
}

async function readToken(req) {
  const auth = req.headers.get('authorization') || '';
  const token = auth.startsWith('Bearer ') ? auth.slice(7) : '';
  const [payload, sig] = token.split('.');
  if (!payload || !sig) return null;
  const secret = await getSecret();
  const expected = crypto.createHmac('sha256', secret).update(payload).digest('base64url');
  const a = Buffer.from(sig);
  const b = Buffer.from(expected);
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return null;
  try {
    return JSON.parse(Buffer.from(payload, 'base64url').toString()).u || null;
  } catch {
    return null;
  }
}

const cleanName = (s) => String(s || '').trim();
const validName = (s) => /^[A-Za-z0-9 _.-]{2,24}$/.test(s);

export default async (req) => {
  const url = new URL(req.url);
  const route = url.pathname.replace(/^\/api\/?/, '').replace(/\/$/, '');

  try {
    if (route === 'register' && req.method === 'POST') {
      const { username, password } = await req.json();
      const name = cleanName(username);
      if (!validName(name)) return json(400, { error: 'Pick a name of 2–24 letters or numbers.' });
      if (!password || String(password).length < 4)
        return json(400, { error: 'Your password needs at least 4 characters.' });
      const key = name.toLowerCase();
      const store = users();
      if (await store.get(key)) return json(409, { error: 'That name is already taken by another warrior.' });
      const salt = crypto.randomBytes(16).toString('hex');
      await store.setJSON(key, { username: name, salt, hash: hashPassword(String(password), salt), createdAt: new Date().toISOString() });
      return json(200, { token: await makeToken(key), username: name, progress: null });
    }

    if (route === 'login' && req.method === 'POST') {
      const { username, password } = await req.json();
      const key = cleanName(username).toLowerCase();
      const user = await users().get(key, { type: 'json' });
      if (!user) return json(401, { error: 'No warrior by that name yet. Create one?' });
      const attempt = hashPassword(String(password || ''), user.salt);
      if (!crypto.timingSafeEqual(Buffer.from(attempt), Buffer.from(user.hash)))
        return json(401, { error: 'That password does not match.' });
      const progress = await progressStore().get(key, { type: 'json' });
      return json(200, { token: await makeToken(key), username: user.username, progress: progress || null });
    }

    if (route === 'progress') {
      const key = await readToken(req);
      if (!key) return json(401, { error: 'Please sign in again.' });
      if (req.method === 'GET') {
        const progress = await progressStore().get(key, { type: 'json' });
        return json(200, { progress: progress || null });
      }
      if (req.method === 'PUT') {
        const { progress } = await req.json();
        const body = JSON.stringify(progress || {});
        if (body.length > 200000) return json(413, { error: 'Progress too large.' });
        await progressStore().set(key, body);
        return json(200, { ok: true });
      }
    }

    return json(404, { error: 'Not found' });
  } catch (err) {
    console.error(err);
    return json(500, { error: 'Something went wrong on the server.' });
  }
};

export const config = { path: '/api/*' };
