export default function Qty({ value, onChange, min = 1, max = 30 }) {
  return (
    <div className="inline-flex items-center rounded-full bg-paper p-1 shadow-inner">
      <button
        type="button"
        className="grid h-8 w-8 place-items-center rounded-full bg-white text-lg leading-none shadow-sm"
        onClick={() => onChange(Math.max(min, value - 1))}
        aria-label="Decrease quantity / ಪ್ರಮಾಣ ಕಡಿಮೆ ಮಾಡಿ"
      >
        −
      </button>
      <span className="min-w-8 text-center text-sm">{value}</span>
      <button
        type="button"
        className="grid h-8 w-8 place-items-center rounded-full bg-white text-lg leading-none shadow-sm"
        onClick={() => onChange(Math.min(max, value + 1))}
        aria-label="Increase quantity / ಪ್ರಮಾಣ ಹೆಚ್ಚಿಸಿ"
      >
        +
      </button>
    </div>
  )
}
