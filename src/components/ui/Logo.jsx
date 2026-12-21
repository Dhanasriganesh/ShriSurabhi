import logo from '../../assets/ssplogo-crop.jpg'

export default function Logo({ light = false, size = 'header' }) {
  const height = size === 'hero' ? 'h-24 md:h-44' : size === 'footer' ? 'h-16 md:h-28' : size === 'mark' ? 'h-10' : 'h-10 md:h-14'
  const showWord = size !== 'mark'
  return (
    <span className="inline-flex items-center gap-2 md:gap-3">
      <img
        src={logo}
        alt="Shri Surabhi Products"
        className={`${height} w-auto rounded-xl ${light ? 'ring-1 ring-cream/40' : 'shadow-sm'}`}
      />
      {showWord ? (
        <span className="leading-tight">
          <span className={`block font-display text-[0.98rem] tracking-tight md:text-[1.05rem] ${light ? 'text-cream' : 'text-ink'}`}>Shri Surabhi</span>
          <span className={`kn mt-0.5 block text-[0.75rem] md:text-[0.8rem] ${light ? 'text-cream' : 'text-ink'}`}>ಶ್ರೀ ಸುರಭಿ</span>
          <span className={`mt-0.5 hidden text-[10px] tracking-[0.22em] uppercase md:block ${light ? 'text-cream/80' : 'text-ink/70'}`}>Products</span>
        </span>
      ) : null}
    </span>
  )
}
