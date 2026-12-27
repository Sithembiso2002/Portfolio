export default function GridPattern() {
  const cols = 19
  const rows = 15
  const cell = 34
  const size = 18

  const rects = []
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const x = c * cell + 7
      const y = r * cell + 7
      const hash = (r * 13 + c * 7) % 17
      const isHighlight = hash === 0 || hash === 5 || hash === 11
      const isSoftFill = hash === 3 || hash === 9

      rects.push(
        <rect
          key={`${r}-${c}`}
          x={x}
          y={y}
          width={size}
          height={size}
          rx="4.5"
          fill={
            isHighlight
              ? 'rgba(124,92,255,0.22)'
              : isSoftFill
                ? 'rgba(124,92,255,0.06)'
                : 'none'
          }
          stroke={
            isHighlight
              ? 'rgba(160,132,255,0.38)'
              : `rgba(116,104,210,${hash % 5 === 0 ? 0.2 : 0.11})`
          }
          strokeWidth="1.2"
        />
      )
    }
  }

  return (
    <div className="hero-grid-pattern" aria-hidden="true">
      <svg
        viewBox="0 0 660 540"
        width="100%"
        height="100%"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <radialGradient id="gridFade" cx="0.25" cy="0.28" r="0.85">
            <stop offset="0%" stopColor="#fff" stopOpacity="0.95" />
            <stop offset="45%" stopColor="#fff" stopOpacity="0.45" />
            <stop offset="78%" stopColor="#fff" stopOpacity="0.12" />
            <stop offset="100%" stopColor="#fff" stopOpacity="0" />
          </radialGradient>
          <mask id="gridMask">
            <rect width="660" height="540" fill="url(#gridFade)" />
          </mask>
        </defs>

        <g mask="url(#gridMask)" transform="rotate(-24 180 160)">
          {rects}
        </g>
      </svg>
    </div>
  )
}