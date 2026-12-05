import { useCallback, useEffect, useRef, useState } from 'react';
import { Title, Auth, Select, EpisodeMap, Armory } from './components/Screens.jsx';
import Player from './components/Player.jsx';
import { EPISODES } from './story/index.js';
import { byId } from './story/characters.js';
import * as api from './api.js';

const THEME_SRC = '/audio/spirit-warriors-theme.mp3';

export default function App() {
  const [session, setSession] = useState(() => api.loadSession());
  const [progress, setProgress] = useState(() => api.loadGuest());
  const [screen, setScreen] = useState('title');
  const [charId, setCharId] = useState(null);
  const [epNum, setEpNum] = useState(null);
  const [resume, setResume] = useState(null);
  const [armoryBack, setArmoryBack] = useState('select');
  const audioRef = useRef(null);

  // If a session exists, load its saved progress from Netlify Blobs.
  useEffect(() => {
    if (!session) return;
    api
      .fetchProgress(session.token)
      .then((p) => setProgress(p))
      .catch(() => {
        api.logout();
        setSession(null);
      });
  }, [session?.token]); // eslint-disable-line react-hooks/exhaustive-deps

  const update = useCallback(
    (fn) => {
      setProgress((prev) => {
        const next = fn(structuredClone(prev));
        api.saveProgress(session, next);
        return next;
      });
    },
    [session]
  );

  // ── Theme song ──────────────────────────────────────────────
  const music = progress.settings.music;
  const volume = progress.settings.volume;
  useEffect(() => {
    const a = audioRef.current;
    if (!a) return;
    a.volume = volume;
    if (music) a.play().catch(() => {});
    else a.pause();
  }, [music, volume]);
  useEffect(() => {
    // Browsers only allow audio after a tap or click, so try again on the first one.
    const kick = () => {
      if (progress.settings.music && audioRef.current?.paused) audioRef.current.play().catch(() => {});
    };
    window.addEventListener('pointerdown', kick);
    window.addEventListener('keydown', kick);
    return () => {
      window.removeEventListener('pointerdown', kick);
      window.removeEventListener('keydown', kick);
    };
  }, [progress.settings.music]);
  const setMusic = (on) => update((p) => ({ ...p, settings: { ...p.settings, music: on } }));
  const setVolume = (v) => update((p) => ({ ...p, settings: { ...p.settings, volume: v } }));

  // ── Navigation ──────────────────────────────────────────────
  const pickChar = (id) => {
    setCharId(id);
    update((p) => ({ ...p, character: id }));
    setScreen('map');
  };

  const play = (num, wantResume) => {
    const cur = progress.chars[charId]?.current;
    const r = wantResume && cur && cur.ep === num ? cur : null;
    setEpNum(num);
    setResume(r);
    if (!r) {
      update((p) => {
        p.chars[charId] = p.chars[charId] || { completed: {} };
        p.chars[charId].current = { ep: num, step: 0, light: 0, victories: 0 };
        return p;
      });
    }
    setScreen('play');
  };

  const onStepProgress = (state) =>
    update((p) => {
      p.chars[charId] = p.chars[charId] || { completed: {} };
      p.chars[charId].current = { ep: epNum, ...state };
      return p;
    });

  const onSword = (card, perfect) => {
    if (!perfect) return;
    update((p) => {
      const s = p.swords[card.ref] || { text: card.text, count: 0 };
      p.swords[card.ref] = { ...s, count: s.count + 1 };
      return p;
    });
  };

  const onFinish = (result) => {
    update((p) => {
      const mine = (p.chars[charId] = p.chars[charId] || { completed: {} });
      mine.completed = mine.completed || {};
      const prev = mine.completed[epNum];
      if (!prev || result.light >= prev.light) mine.completed[epNum] = result;
      mine.current = null;
      return p;
    });
    setScreen('map');
  };

  const handleAuth = async (mode, username, password) => {
    const r = mode === 'login' ? await api.login(username, password) : await api.register(username, password);
    // A brand-new account inherits anything played as a guest on this device.
    let prog = r.progress;
    if (mode === 'register') {
      prog = { ...api.loadGuest(), settings: progress.settings };
      api.saveProgress({ username: r.username, token: r.token }, prog);
    }
    setSession({ username: r.username, token: r.token });
    setProgress(prog);
    setScreen('select');
  };

  const ep = EPISODES.find((e) => e.num === epNum);

  return (
    <div className={`app screen-${screen}`}>
      <audio ref={audioRef} src={THEME_SRC} loop preload="auto" />

      {screen !== 'title' && (
        <nav className="topbar">
          <button className="brand" onClick={() => setScreen('title')}>
            SpiritWarriors <span>: THE GAME</span>
          </button>
          <div className="topbar-right">
            {charId && screen !== 'select' && (
              <button className="chip" onClick={() => setScreen('select')} style={{ '--hero': byId[charId].color }}>
                <span className="chip-dot">{byId[charId].initial}</span> {byId[charId].short}
              </button>
            )}
            <button
              className={`chip music ${music ? 'on' : ''}`}
              onClick={() => setMusic(!music)}
              aria-pressed={music}
              title={music ? 'Turn the theme song off' : 'Play the theme song'}
            >
              {music ? '♪ Theme on' : '♪ Theme off'}
            </button>
            {music && (
              <input
                className="vol"
                type="range"
                min="0"
                max="1"
                step="0.05"
                value={volume}
                onChange={(e) => setVolume(Number(e.target.value))}
                aria-label="Music volume"
              />
            )}
            <span className="who">{session ? session.username : 'Guest'}</span>
          </div>
        </nav>
      )}

      {screen === 'title' && (
        <Title
          session={session}
          music={music}
          setMusic={setMusic}
          onStart={() => setScreen('select')}
          onAuth={() => setScreen('auth')}
          onGuest={() => {
            setProgress((p) => ({ ...api.loadGuest(), settings: p.settings }));
            setScreen('select');
          }}
          onLogout={() => {
            api.logout();
            setSession(null);
            setProgress(api.loadGuest());
            setCharId(null);
          }}
        />
      )}
      {screen === 'auth' && <Auth onBack={() => setScreen('title')} onSubmit={handleAuth} />}
      {screen === 'select' && (
        <Select
          progress={progress}
          onPick={pickChar}
          onArmory={() => {
            setArmoryBack('select');
            setScreen('armory');
          }}
        />
      )}
      {screen === 'map' && charId && (
        <EpisodeMap progress={progress} charId={charId} onPlay={play} onBack={() => setScreen('select')} />
      )}
      {screen === 'play' && ep && (
        <Player
          key={`${charId}-${epNum}-${resume ? 'r' : 'n'}`}
          ep={ep}
          charId={charId}
          resume={resume}
          onProgress={onStepProgress}
          onSword={onSword}
          onFinish={onFinish}
          onExit={() => setScreen('map')}
        />
      )}
      {screen === 'armory' && <Armory progress={progress} onBack={() => setScreen(armoryBack)} />}

      <footer className="legal">
        Scripture taken from the New King James Version®. Copyright © 1982 by Thomas Nelson. Used by permission. All rights reserved.
        <br />
        SpiritWarriors © Gregory John Wilson · Selah Creative Services
      </footer>
    </div>
  );
}
