export default function Field({ label, labelKn, hint, hintKn, children }) {
  return (
    <label className="block">
      <span className="mb-1 block text-[0.78rem] text-ink/70">
        {label}
        {labelKn ? <span className="kn mt-0.5 block text-xs">{labelKn}</span> : null}
      </span>
      {children}
      {hint ? <span className="mt-1 block text-xs text-ink/45">{hint}</span> : null}
      {hintKn ? <span className="kn mt-0.5 block text-xs text-ink/45">{hintKn}</span> : null}
    </label>
  )
}
