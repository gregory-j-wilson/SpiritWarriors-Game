import { useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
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
  const [view, setView] = useState(null);
  const towerRef = useRef(null);
  useEffect(() => {
    const t = setTimeout(() => towerRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' }), 450);
    return () => clearTimeout(t);
  }, []);

  const choose = (card) => {
    if (picked) return;
    setPicked(card);
    setView(null);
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
          {createPortal(
          <div className="battle-layer" style={{ display: 'contents' }}>
          {view && <div className="spot-backdrop" onClick={() => setView(null)} />}
          {view && (
            <div className="spotlight" role="dialog" aria-label={`Sword card ${view.ref}`} key={view.ref}>
              <div className="sc-top">
                <SwordGlyph />
                <span className="sc-ref">{view.ref}</span>
                <span className="nkjv">NKJV</span>
              </div>
              <div className="spot-text">{view.text}</div>
              <div className="spot-actions">
                <button className="btn primary big" onClick={() => choose(view)}>⚔ Strike with this sword</button>
                <button className="btn ghost" onClick={() => setView(null)}>Back to hand</button>
              </div>
              <div className="spot-hint">Or tap another card below to compare.</div>
            </div>
          )}
          <div className="hand" role="list" aria-label="Your sword cards">
            <div className="hand-hint">
              <span className="tap-icon" aria-hidden="true">👆</span> TAP a sword card to view it full
            </div>
            <div className="hand-cards">
              {cards.map((card, i) => (
                <button
                  key={card.ref}
                  role="listitem"
                  className={`sword-card ${view?.ref === card.ref ? 'viewing' : ''}`}
                  style={{ '--i': i, '--n': cards.length }}
                  onClick={() => setView(view?.ref === card.ref ? null : card)}
                  aria-label={`View sword card ${card.ref}`}
                  aria-pressed={view?.ref === card.ref}
                >
                  <div className="sc-top">
                    <SwordGlyph />
                    <span className="sc-ref">{card.ref}</span>
                  </div>
                  <div className="sc-text">{card.text}</div>
                  <div className="sc-play">{view?.ref === card.ref ? 'Viewing ▲' : 'Tap to view'}</div>
                </button>
              ))}
            </div>
          </div>
          </div>,
          document.body
          )}
        </>
      )}
    </div>
  );
}
