import { Link } from 'react-router-dom'
import FlourMark from '../ui/FlourMark'
import { useCart } from '../../context/CartContext'
import { inr } from '../../lib/format'

export default function ProductCard({ product }) {
  const { addItem } = useCart()
  const soldOut = Number(product.stockKg) < 1

  return (
    <article className="card group flex flex-col border border-line bg-foam">
      <Link to={`/flours/${product.slug || product.id}`} className="block px-4 pb-2 pt-4">
        <div
          className="flex h-44 items-center justify-center"
          style={{ background: `linear-gradient(180deg, ${product.color}55, transparent)` }}
        >
          <FlourMark color={product.color} className="h-36 transition-transform duration-500 group-hover:-translate-y-1" />
        </div>
        <p className="eyebrow mt-4">{product.grain}</p>
        <h3 className="display mt-2 text-3xl text-ink">{product.name}</h3>
        <p className="mt-2 min-h-10 text-sm leading-relaxed text-ink/65">{product.tagline}</p>
      </Link>
      <div className="mt-auto flex items-center justify-between gap-3 px-4 pb-4 pt-3">
        <p className="text-sm">
          From {inr(product.pricePerKg)}
          <span className="text-ink/50"> / kg</span>
        </p>
        <button
          type="button"
          className="btn btn-solid !min-h-0 px-3 py-2 text-sm"
          disabled={soldOut}
          onClick={() => addItem(product, 1, 1)}
        >
          {soldOut ? 'Milled out' : 'Add 1 kg'}
        </button>
      </div>
    </article>
  )
}
