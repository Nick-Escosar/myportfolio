/**
 * Architectural backdrop for the hero (adapted from the Stitch design):
 * a dark brutalist block rising into a cloudy sky, drawn in code so there are no image licences.
 */
export function HeroArt({ className }: { className?: string }) {
  const floors = Array.from({ length: 9 }, (_, i) => i);
  const mullions = Array.from({ length: 13 }, (_, i) => i);
  return (
    <svg
      className={className}
      viewBox="0 0 600 500"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="ha-sky" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#3a3f48" />
          <stop offset="0.55" stopColor="#1b1e24" />
          <stop offset="1" stopColor="#0b0c0e" />
        </linearGradient>
        <radialGradient id="ha-cloud" cx="0.3" cy="0.15" r="0.6">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.16" />
          <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="ha-face" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#272a33" />
          <stop offset="1" stopColor="#0a0b0e" />
        </linearGradient>
        <linearGradient id="ha-side" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#14161b" />
          <stop offset="1" stopColor="#07080a" />
        </linearGradient>
        <linearGradient id="ha-ground" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0b0c0e" stopOpacity="0" />
          <stop offset="1" stopColor="#0b0c0e" stopOpacity="0.85" />
        </linearGradient>
        <clipPath id="ha-front">
          <polygon points="150,500 150,175 400,120 400,500" />
        </clipPath>
      </defs>

      <rect width="600" height="500" fill="url(#ha-sky)" />
      <rect width="600" height="500" fill="url(#ha-cloud)" />
      <ellipse cx="520" cy="80" rx="190" ry="70" fill="#fff" opacity="0.05" />

      {/* side volume */}
      <polygon points="400,120 600,170 600,500 400,500" fill="url(#ha-side)" />
      {/* front facade */}
      <polygon points="150,500 150,175 400,120 400,500" fill="url(#ha-face)" />
      <g clipPath="url(#ha-front)" stroke="#8c97ab" strokeOpacity="0.28" strokeWidth="1">
        {floors.map((i) => (
          <line key={`f${i}`} x1="150" x2="400" y1={205 + i * 38} y2={150 + i * 40} />
        ))}
        {mullions.map((i) => (
          <line key={`m${i}`} x1={150 + i * 19.5} x2={150 + i * 19.5} y1={175 - i * 4.2} y2="500" strokeOpacity="0.16" />
        ))}
      </g>
      {/* lit edge */}
      <polygon points="400,120 400,500 392,500 392,121" fill="#cfd6e2" fillOpacity="0.55" />
      <polygon points="150,175 400,120 400,128 150,184" fill="#e2e8f0" fillOpacity="0.4" />
      {/* ground fade */}
      <rect y="330" width="600" height="170" fill="url(#ha-ground)" />
    </svg>
  );
}
