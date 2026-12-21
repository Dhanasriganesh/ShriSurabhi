import { Link } from 'react-router-dom'
import ProductVisual from './ProductVisual'
import Bi from '../ui/Bi'
import { useCart } from '../../context/CartContext'
import { inr } from '../../lib/format'

export default function ProductCard({ product }) {
  const { addItem } = useCart()
  const soldOut = Number(product.stockKg) < 1

  return (
    <article className="card group flex flex-col">
      <Link to={`/flours/${product.slug || product.id}`} className="block px-2 pb-1 pt-2 md:px-4 md:pb-2 md:pt-4">
        <div className="flex h-32 items-center justify-center rounded-[1.1rem] bg-paper md:h-52">
          <ProductVisual
            product={product}
            className="h-28 w-full md:h-48 md:transition-transform md:duration-500 md:group-hover:-translate-y-1"
            markClassName="h-24 md:h-36"
          />
        </div>
        <p className="eyebrow mt-2 hidden md:mt-4 md:block">{product.grain}</p>
        <h3 className="mt-2 text-[0.95rem] font-medium leading-snug text-ink md:display md:mt-2 md:text-3xl">{product.name}</h3>
        {product.nameKn ? <p className="kn mt-0.5 text-sm text-ink md:mt-1 md:text-lg">{product.nameKn}</p> : null}
        <p className="mt-2 hidden min-h-10 text-sm leading-relaxed text-ink/65 md:block">{product.tagline}</p>
        {product.taglineKn ? <p className="kn mt-1 hidden text-sm leading-relaxed text-ink/65 md:block">{product.taglineKn}</p> : null}
      </Link>
      <div className="mt-auto flex flex-col gap-2 px-2 pb-2 pt-2 md:flex-row md:items-center md:justify-between md:gap-3 md:px-4 md:pb-4 md:pt-3">
        <p className="text-sm">
          {inr(product.pricePerKg)}
          <span className="text-ink/50"> / kg</span>
        </p>
        <button
          type="button"
          className="btn btn-solid !min-h-0 w-full px-3 py-2 text-sm md:w-auto"
          disabled={soldOut}
          onClick={() => addItem(product, 1, 1)}
        >
          {soldOut ? <Bi en="Sold out" kn="ಮುಗಿದಿದೆ" knClassName="text-xs" /> : <Bi en="Add" kn="ಸೇರಿಸಿ" knClassName="text-xs" />}
        </button>
      </div>
    </article>
  )
}
