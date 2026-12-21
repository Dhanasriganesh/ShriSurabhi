export default function Bi({ en, kn, className = '', knClassName = '' }) {
  return (
    <span className={className}>
      <span className="block">{en}</span>
      {kn ? <span className={`kn mt-0.5 block font-normal tracking-normal ${knClassName}`}>{kn}</span> : null}
    </span>
  )
}
