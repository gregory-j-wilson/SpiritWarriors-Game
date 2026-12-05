import { useEffect, useRef, useState } from 'react';
import { Paras } from '../text.jsx';
import Battle from './Battle.jsx';
import { stepsFor, maxLightFor } from '../story/index.js';
import { byId } from '../story/characters.js';

function Leaves({ n }) {
  return (
    <div className="leaves" aria-label={`The plant has ${n} leaves`}>
      {Array.from({ length: 10 }, (_, i) => (
        <span key={i} className={`leaf ${i < n ? 'on' : ''}`} />
      ))}
    </div>
  );
}

// Plays one warrior's route through one episode, step by step.
export default function Player({ ep, charId, resume, onProgress, onFinish, onExit, onSword }) {
  const steps = stepsFor(ep, charId);
  const char = byId[charId];
  const [index, setIndex] = useState(resume?.step ?? 0);
  const [light, setLight] = useState(resume?.light ?? 0);
  const [victories, setVictories] = useState(resume?.victories ?? 0);
  const [choiceResult, setChoiceResult] = useState(null);
  const [stepKey, setStepKey] = useState(0);
  const topRef = useRef(null);
  const step = steps[index];
  const max = maxLightFor(ep, charId);
  const battles = steps.filter((s) => s.k === 'battle').length;

  useEffect(() => {
    topRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, [index, choiceResult]);

  const advance = (gain = 0, won = 0) => {
    const nextLight = light + gain;
    const nextV = victories + won;
    const next = index + 1;
    setLight(nextLight);
    setVictories(nextV);
    setChoiceResult(null);
    setIndex(next);
    setStepKey((k) => k + 1);
    onProgress({ step: next, light: nextLight, victories: nextV });
  };

  const finish = () => onFinish({ light, max, victories, battles });

  return (
    <div className="player" style={{ '--hero': char.color }}>
      <div ref={topRef} className="scroll-anchor" />
      <header className="ep-head">
        <button className="link" onClick={onExit}>← Episodes</button>
        <div className="ep-kicker">
          Volume One · Episode {ep.num} · as <strong style={{ color: char.color }}>{char.short}</strong>
        </div>
        <h1 className="ep-title">{ep.title}</h1>
        <div className="ep-when">{ep.when}</div>
        <div className="ep-meter">
          <div className="meter-track">
            <div className="meter-fill" style={{ width: `${Math.min(100, (light / max) * 100)}%` }} />
          </div>
          <span className="meter-num">{light} light</span>
          <span className="meter-steps">
            {Math.min(index + 1, steps.length)} / {steps.length}
          </span>
        </div>
      </header>

      <article className="page" key={stepKey}>
        {step.k === 'scene' && (
          <>
            <Paras list={step.p} />
            <button className="btn primary" onClick={() => advance()}>Continue</button>
          </>
        )}

        {step.k === 'choice' && !choiceResult && (
          <div className="choice">
            <div className="choice-prompt">{step.prompt}</div>
            {step.options.map((o, i) => (
              <button key={i} className="btn option" onClick={() => setChoiceResult(o)}>
                <span className="opt-letter">{String.fromCharCode(65 + i)}</span>
                <span>{o.label}</span>
              </button>
            ))}
          </div>
        )}
        {step.k === 'choice' && choiceResult && (
          <>
            <div className="chosen">You chose: {choiceResult.label}</div>
            <Paras list={choiceResult.p} />
            <div className="gain">+{choiceResult.light || 0} light</div>
            <button className="btn primary" onClick={() => advance(choiceResult.light || 0)}>Continue</button>
          </>
        )}

        {step.k === 'battle' && (
          <Battle
            step={step}
            seed={`${ep.num}-${charId}-${index}`}
            onDone={(card, gain) => {
              onSword(card, card.tier === 1);
              advance(gain, card.tier === 1 ? 1 : 0);
            }}
          />
        )}

        {step.k === 'end' && (
          <div className="ending">
            <Paras list={step.p} />
            <div className="song-line">
              <div className="song-kicker">John's song, line {ep.num}</div>
              <div className="song-text">"{ep.song}"</div>
            </div>
            <div className="plant">
              <div className="plant-label">The plant in John's window</div>
              <Leaves n={ep.leaves} />
            </div>
            <div className="summary">
              <div><strong>{light}</strong> / {max} light</div>
              <div><strong>{victories}</strong> / {battles} perfect strikes</div>
            </div>
            {ep.finale && <div className="end-volume">End of Volume One</div>}
            <button className="btn primary" onClick={finish}>
              {ep.finale ? 'Finish Volume One' : 'Episode complete'}
            </button>
          </div>
        )}
      </article>
    </div>
  );
}
