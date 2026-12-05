import { useState } from 'react';
import Skyline from './Skyline.jsx';
import { CHARACTERS, byId } from '../story/characters.js';
import { EPISODES } from '../story/index.js';
import { Rich } from '../text.jsx';

export function Title({ session, onStart, onAuth, onGuest, onLogout, music, setMusic }) {
  return (
    <div className="title-screen">
      <div className="title-sky">
        <div className="stars" />
        <Skyline />
      </div>
      <div className="title-card">
        <div className="title-kicker">Volume One</div>
        <h1 className="game-title">
          SpiritWarriors <span className="colon">:</span> <span className="the-game">THE GAME</span>
        </h1>
        <p className="title-sub">
          Walk the streets of Wichita by night. Choose your warrior. When the lies rise up like dark towers, draw the right sword.
        </p>
        <p className="title-verse">
          <em>"For we do not wrestle against flesh and blood, but against principalities, against powers, against the rulers of the darkness of this age, against spiritual hosts of wickedness in the heavenly places."</em>
          <span> — Ephesians 6:12 (NKJV)</span>
        </p>
        <label className="music-check">
          <input type="checkbox" checked={music} onChange={(e) => setMusic(e.target.checked)} />
          <span>Play the SpiritWarriors theme song while I play</span>
        </label>
        {session ? (
          <div className="title-actions">
            <button className="btn primary big" onClick={onStart}>Continue as {session.username}</button>
            <button className="btn ghost" onClick={onLogout}>Sign out</button>
          </div>
        ) : (
          <div className="title-actions">
            <button className="btn primary big" onClick={onAuth}>Sign in / Create a warrior</button>
            <button className="btn ghost" onClick={onGuest}>Play as a guest</button>
          </div>
        )}
      </div>
    </div>
  );
}

export function Auth({ onBack, onSubmit }) {
  const [mode, setMode] = useState('login');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setError('');
    setBusy(true);
    try {
      await onSubmit(mode, username, password);
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="panel-screen">
      <form className="auth" onSubmit={submit}>
        <button type="button" className="link" onClick={onBack}>← Back</button>
        <h2>{mode === 'login' ? 'Sign in' : 'Create your warrior'}</h2>
        <p className="muted">Your progress, light and sword cards are saved to your account so you can pick up on any device.</p>
        <label>
          Name
          <input value={username} onChange={(e) => setUsername(e.target.value)} autoComplete="username" required />
        </label>
        <label>
          Password
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
            required
          />
        </label>
        {error && <div className="error">{error}</div>}
        <button className="btn primary big" disabled={busy}>
          {busy ? '…' : mode === 'login' ? 'Sign in' : 'Create warrior'}
        </button>
        <button type="button" className="link" onClick={() => setMode(mode === 'login' ? 'register' : 'login')}>
          {mode === 'login' ? 'New here? Create a warrior' : 'Already have a warrior? Sign in'}
        </button>
      </form>
    </div>
  );
}

function completedCount(progress, id) {
  return Object.keys(progress.chars[id]?.completed || {}).length;
}

export function Select({ progress, onPick, onArmory }) {
  return (
    <div className="panel-screen select">
      <div className="select-head">
        <h2>Choose your SpiritWarrior</h2>
        <p className="muted">Each warrior lives Volume One from his own point of view — different streets, different towers, different swords.</p>
        <button className="btn ghost small" onClick={onArmory}>⚔ The Armory ({Object.keys(progress.swords).length} swords)</button>
      </div>
      <div className="warriors">
        {CHARACTERS.map((c) => {
          const done = completedCount(progress, c.id);
          return (
            <button key={c.id} className="warrior" style={{ '--hero': c.color }} onClick={() => onPick(c.id)}>
              <div className="w-dot">{c.initial}</div>
              <div className="w-role">{c.role}</div>
              <div className="w-name">{c.name}</div>
              <div className="w-tag">{c.tagline}</div>
              <dl>
                <dt>Gift</dt>
                <dd>{c.gift}</dd>
                <dt>Battle within</dt>
                <dd>{c.struggle}</dd>
              </dl>
              <div className="w-progress">
                <div className="w-bar"><span style={{ width: `${done * 10}%` }} /></div>
                {done}/10 episodes
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function EpisodeMap({ progress, charId, onPlay, onBack }) {
  const c = byId[charId];
  const mine = progress.chars[charId] || {};
  const completed = mine.completed || {};
  const current = mine.current;

  return (
    <div className="panel-screen map" style={{ '--hero': c.color }}>
      <button className="link" onClick={onBack}>← Warriors</button>
      <div className="map-head">
        <div className="w-dot">{c.initial}</div>
        <div>
          <div className="w-role">{c.role}</div>
          <h2>{c.name}</h2>
          <div className="muted">{c.home}</div>
        </div>
      </div>
      <ol className="episodes">
        {EPISODES.map((ep) => {
          const done = completed[ep.num];
          const unlocked = ep.num === 1 || completed[ep.num - 1];
          const inProgress = current && current.ep === ep.num && current.step > 0;
          return (
            <li key={ep.num} className={`episode ${done ? 'done' : ''} ${unlocked ? '' : 'locked'}`}>
              <div className="ep-num">{ep.num}</div>
              <div className="ep-info">
                <div className="ep-name">{ep.title}</div>
                <div className="ep-meta">{ep.when} · {ep.places}</div>
                {done && (
                  <div className="ep-score">
                    ✦ {done.light}/{done.max} light · {done.victories}/{done.battles} perfect strikes
                  </div>
                )}
                {done && <div className="ep-song">"<Rich text={ep.song} />"</div>}
              </div>
              <div className="ep-actions">
                {unlocked ? (
                  <>
                    {inProgress && (
                      <button className="btn primary small" onClick={() => onPlay(ep.num, true)}>Resume</button>
                    )}
                    <button className={`btn small ${inProgress ? 'ghost' : 'primary'}`} onClick={() => onPlay(ep.num, false)}>
                      {done ? 'Play again' : inProgress ? 'Restart' : 'Play'}
                    </button>
                  </>
                ) : (
                  <span className="lock">🔒</span>
                )}
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

export function Armory({ progress, onBack }) {
  const swords = Object.entries(progress.swords).sort((a, b) => b[1].count - a[1].count);
  return (
    <div className="panel-screen armory">
      <button className="link" onClick={onBack}>← Back</button>
      <h2>The Armory</h2>
      <p className="muted">
        Every sword you've struck a perfect blow with. <em>"For the word of God is living and powerful, and sharper than any two-edged sword..."</em> — Hebrews 4:12 (NKJV)
      </p>
      {swords.length === 0 && <p className="muted">No swords yet. Go win a battle.</p>}
      <div className="armory-grid">
        {swords.map(([ref, s]) => (
          <div key={ref} className="armory-card">
            <div className="sc-ref">{ref}</div>
            <div className="sc-text">{s.text}</div>
            <div className="armory-count">Struck true ×{s.count}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
