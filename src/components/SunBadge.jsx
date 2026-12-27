export default function SunBadge() {
  return (
    <svg viewBox="0 0 64 64" className="sun-badge-svg" aria-hidden="true">
      <defs>
        <radialGradient id="badgeBg" cx="35%" cy="30%" r="75%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="55%" stopColor="#e7e9ff" />
          <stop offset="100%" stopColor="#b7bcdf" />
        </radialGradient>
        <radialGradient id="badgeInner" cx="50%" cy="45%" r="60%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#cfd3f2" stopOpacity="0.15" />
        </radialGradient>
      </defs>

      <circle cx="32" cy="32" r="30" fill="url(#badgeBg)" />
      <circle
        cx="32"
        cy="32"
        r="28.5"
        fill="none"
        stroke="rgba(70,76,120,0.35)"
        strokeWidth="1.6"
      />
      <circle cx="32" cy="32" r="23" fill="url(#badgeInner)" />

      <g className="sun-rays">
        {Array.from({ length: 8 }).map((_, i) => (
          <g key={i} transform={`rotate(${i * 45} 32 32)`}>
            <line
              x1="32"
              y1="15.5"
              x2="32"
              y2="22"
              stroke="#23263b"
              strokeWidth="4.6"
              strokeLinecap="round"
            />
            <circle cx="32" cy="14.5" r="2.4" fill="#23263b" />
          </g>
        ))}
        <circle cx="32" cy="32" r="8.5" fill="#23263b" />
        <circle cx="32" cy="32" r="3.2" fill="#d7daff" />
      </g>
    </svg>
  )
}