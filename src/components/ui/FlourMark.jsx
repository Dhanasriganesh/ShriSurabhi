export default function FlourMark({ color = '#E4C27A', className = '' }) {
  return (
    <svg viewBox="0 0 120 160" className={className} aria-hidden="true">
      <path
        d="M36 40c1-12 10-18 24-18s23 6 24 18c1 5 8 9 8 16 0 8-3 14-5 26-4 24-3 42 2 54 3 8-2 16-15 20-9 3-20 3-28 0-13-4-18-12-15-20 5-12 6-30 2-54-2-12-5-18-5-26 0-7 7-11 8-16z"
        fill={color}
        stroke="#1c1712"
        strokeOpacity="0.2"
      />
      <path d="M44 38c6 8 26 8 32 0" fill="none" stroke="#1c1712" strokeOpacity="0.35" strokeWidth="1.5" />
      <path d="M50 30h20" stroke="#7a5528" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M48 92h24M46 102h28" stroke="#1c1712" strokeOpacity="0.12" strokeWidth="2" />
    </svg>
  )
}
