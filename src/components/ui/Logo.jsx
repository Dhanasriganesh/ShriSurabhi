export default function Logo({ light = false }) {
  const mark = light ? '#E4C27A' : '#1C1712'
  const ear = light ? '#1C1712' : '#E4C27A'
  return (
    <span className="inline-flex items-center gap-3">
      <svg viewBox="0 0 36 36" className="h-9 w-9" aria-hidden="true">
        <circle cx="18" cy="18" r="17" fill={mark} />
        <path d="M18 7.5c1.6 3.4 1.6 5.2 0 8.6-1.6-3.4-1.6-5.2 0-8.6z" fill={ear} />
        <circle cx="18" cy="21" r="7.2" fill="none" stroke={ear} strokeWidth="1.3" />
        <path d="M18 16.5v8" stroke={ear} strokeWidth="1.3" strokeLinecap="round" />
      </svg>
      <span className="leading-none">
        <span className={`block font-display text-[1.15rem] tracking-tight ${light ? 'text-cream' : 'text-ink'}`}>Shri Surabhi</span>
        <span className={`mt-1 block text-[10px] tracking-[0.28em] uppercase ${light ? 'text-brass' : 'text-brass-deep'}`}>Flours</span>
      </span>
    </span>
  )
}
