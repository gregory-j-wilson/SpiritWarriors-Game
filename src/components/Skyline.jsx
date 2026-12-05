// A night skyline of downtown Wichita with the Keeper of the Plains at the rivers' meeting.
const BUILDINGS = [
  [0, 70], [38, 95], [70, 60], [104, 130], [140, 88], [176, 150], [210, 110], [246, 175],
  [286, 120], [320, 92], [352, 140], [390, 80], [700, 90], [734, 128], [770, 70], [800, 160],
  [840, 104], [874, 138], [910, 84], [944, 118], [980, 66], [1010, 96], [1044, 150], [1080, 76],
  [1112, 112], [1150, 90],
];

function windows(x, h, w, seed) {
  const out = [];
  let s = seed;
  for (let row = 10; row < h - 8; row += 14) {
    for (let col = 6; col < w - 6; col += 10) {
      s = (s * 9301 + 49297) % 233280;
      if (s / 233280 > 0.72) out.push(<rect key={`${row}-${col}`} x={x + col} y={300 - h + row} width="3" height="5" />);
    }
  }
  return out;
}

export default function Skyline({ glow = true }) {
  return (
    <svg className="skyline" viewBox="0 0 1200 320" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <defs>
        <linearGradient id="sky-river" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#2a4a6b" stopOpacity="0.6" />
          <stop offset="1" stopColor="#0b1324" stopOpacity="0.9" />
        </linearGradient>
        <radialGradient id="fire" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#ffd27a" />
          <stop offset="1" stopColor="#ff7a2e" stopOpacity="0" />
        </radialGradient>
      </defs>
      <g className="sk-buildings">
        {BUILDINGS.map(([x, h], i) => (
          <g key={i}>
            <rect x={x} y={300 - h} width="34" height={h} />
            <g className="sk-windows">{windows(x, h, 34, i * 97 + 13)}</g>
          </g>
        ))}
      </g>
      {/* rivers meeting */}
      <path d="M430 300 Q520 270 600 286 Q680 270 770 300 Z" fill="url(#sky-river)" />
      {/* the rock and the Keeper, arms raised */}
      <path className="sk-keeper" d="M560 300 L575 272 L625 272 L640 300 Z" />
      <g className="sk-keeper">
        <rect x="596" y="196" width="8" height="78" />
        <circle cx="600" cy="190" r="7" />
        <path d="M597 214 L572 150 L577 148 L602 208 Z" />
        <path d="M603 214 L628 150 L623 148 L598 208 Z" />
        <path d="M594 186 L586 168 M600 182 L600 162 M606 186 L614 168" stroke="currentColor" strokeWidth="3" />
      </g>
      {glow && (
        <g className="sk-fire">
          <circle cx="566" cy="276" r="12" fill="url(#fire)" />
          <circle cx="634" cy="276" r="12" fill="url(#fire)" />
          <circle cx="548" cy="290" r="10" fill="url(#fire)" />
          <circle cx="652" cy="290" r="10" fill="url(#fire)" />
        </g>
      )}
      <rect x="0" y="300" width="1200" height="20" className="sk-ground" />
    </svg>
  );
}
