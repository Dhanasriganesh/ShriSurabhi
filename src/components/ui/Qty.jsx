export default function Qty({ value, onChange, min = 1, max = 30 }) {
  return (
    <div className="inline-flex items-center border border-line bg-foam">
      <button
        type="button"
        className="px-3 py-2 text-lg leading-none"
        onClick={() => onChange(Math.max(min, value - 1))}
        aria-label="Decrease quantity"
      >
        −
      </button>
      <span className="min-w-8 text-center text-sm">{value}</span>
      <button
        type="button"
        className="px-3 py-2 text-lg leading-none"
        onClick={() => onChange(Math.min(max, value + 1))}
        aria-label="Increase quantity"
      >
        +
      </button>
    </div>
  )
}
