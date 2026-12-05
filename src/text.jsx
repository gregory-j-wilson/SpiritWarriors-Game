// Renders a story paragraph, turning *text* into italics.
export function Rich({ text }) {
  const parts = String(text).split(/(\*[^*]+\*)/g);
  return parts.map((part, i) =>
    part.startsWith('*') && part.endsWith('*') && part.length > 2 ? (
      <em key={i}>{part.slice(1, -1)}</em>
    ) : (
      <span key={i}>{part}</span>
    )
  );
}

export function Paras({ list, className = '' }) {
  return (list || []).map((p, i) => (
    <p key={i} className={`para ${className}`} style={{ animationDelay: `${Math.min(i, 8) * 90}ms` }}>
      <Rich text={p} />
    </p>
  ));
}

// Small seeded shuffle so card order is stable per battle but never "best first" by habit.
export function seededShuffle(arr, seedStr) {
  let seed = 0;
  for (const ch of seedStr) seed = (seed * 31 + ch.charCodeAt(0)) >>> 0;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  const out = [...arr];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}
