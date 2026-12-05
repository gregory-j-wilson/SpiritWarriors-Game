import { useEffect, useMemo, useRef, useState } from 'react';
import { Paras, Rich, seededShuffle } from '../text.jsx';
import { TIER_LABEL, TIER_LIGHT } from '../story/characters.js';

function SwordGlyph() {
  return (
    <svg viewBox="0 0 24 64" className="sword-glyph" aria-hidden="true">
      <path d="M12 2 L15 8 L15 42 L9 42 L9 8 Z" />
      <rect x="3" y="42" width="18" height="4" rx="1.5" />
      <rect x="10.5" y="46" width="3" height="11" />
      <circle cx="12" cy="60" r="3" />
    </svg>
  );
}

// One sword-card battle: the dark tower with its lie, and the hand of cards rising from the bottom.
export default function Battle({ step, seed, onDone }) {
  const cards = useMemo(() => seededShuffle(step.cards, seed), [step, seed]);
  const best = step.cards.find((c) => c.tier === 1);
  const [picked, setPicked] = useState(null);
  const [zoom, setZoom] = useState(null);
  const towerRef = useRef(null);
  useEffect(() => {
    const t = setTimeout(() => towerRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' }), 450);
    return () => clearTimeout(t);
  }, []);

  const choose = (card) => {
    if (picked) return;
    setPicked(card);
    setZoom(null);
  };

  return (
    <div className="battle">
      <Paras list={step.p} />

      <div ref={towerRef} className={`tower ${picked ? (picked.tier === 1 ? 'fallen' : picked.tier === 2 ? 'cracked' : 'shaken') : ''}`}>
        <div className="tower-shape" aria-hidden="true">
          <span className="tower-flag" />
        </div>
        <div className="tower-body">
          <div className="tower-name">{step.foe}</div>
          <div className="tower-lie">{step.lie}</div>
        </div>
      </div>

      {!picked && <div className="battle-prompt">{step.prompt || 'Which sword do you draw?'}</div>}

      {picked && (
        <div className={`verdict tier-${picked.tier}`}>
          <div className="verdict-head">
            <span className="verdict-label">{TIER_LABEL[picked.tier]}</span>
            <span className="verdict-light">+{TIER_LIGHT[picked.tier]} light</span>
          </div>
          <div className="verdict-card">
            <div className="vc-ref">{picked.ref} <span className="nkjv">NKJV</span></div>
            <div className="vc-text">{picked.text}</div>
          </div>
          <p className="verdict-why"><Rich text={picked.why} /></p>
          {picked.tier !== 1 && (
            <div className="best-blade">
              <div className="bb-title">Why {best.ref} is the sharpest sword here</div>
              <div className="vc-text">{best.text}</div>
              <p><Rich text={best.why} /></p>
            </div>
          )}
          <div className="after">
            <Paras list={step.after} />
          </div>
          <button className="btn primary" onClick={() => onDone(picked, TIER_LIGHT[picked.tier])}>
            Continue
          </button>
        </div>
      )}

      {!picked && (
        <>
          <div className="hand-spacer" />
          <div className="hand" role="list" aria-label="Your sword cards">
            {cards.map((card, i) => (
              <button
                key={card.ref}
                role="listitem"
                className={`sword-card ${zoom === card.ref ? 'zoom' : ''}`}
                style={{ '--i': i, '--n': cards.length }}
                onClick={() => (zoom === card.ref ? choose(card) : setZoom(card.ref))}
                onMouseEnter={() => setZoom(card.ref)}
                onMouseLeave={() => setZoom((z) => (z === card.ref ? null : z))}
                aria-label={`Sword card ${card.ref}`}
              >
                <div className="sc-top">
                  <SwordGlyph />
                  <span className="sc-ref">{card.ref}</span>
                </div>
                <div className="sc-text">{card.text}</div>
                <div className="sc-play">{zoom === card.ref ? '⚔ Strike with this sword' : 'Raise this sword'}</div>
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
