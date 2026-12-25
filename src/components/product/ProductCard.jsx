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
        <div className="relative flex h-[7.4rem] items-center justify-center rounded-[0.85rem] bg-[linear-gradient(180deg,#fffaf3,#efe6dc)] md:h-52 md:rounded-[1rem]">
          {product.featured ? (
            <span className="absolute left-1.5 top-1.5 rounded-full bg-cream px-1.5 py-0.5 text-[0.58rem] font-semibold uppercase tracking-wide text-ink">Fresh</span>
          ) : null}
          <ProductVisual
            product={product}
            className="h-[6.4rem] w-full md:h-48 md:transition-transform md:duration-500 md:group-hover:-translate-y-1"
            markClassName="h-20 md:h-36"
          />
        </div>
        <p className="mt-2 hidden text-[0.62rem] font-semibold uppercase tracking-[0.14em] text-ink/50 md:block">{product.grain}</p>
        <h3 className="mt-1.5 text-[0.82rem] font-semibold leading-snug text-ink md:display md:mt-2 md:text-[1.7rem] md:font-normal">{product.name}</h3>
        {product.nameKn ? <p className="kn mt-0.5 text-[0.72rem] text-ink/75 md:mt-1 md:text-base">{product.nameKn}</p> : null}
        <p className="mt-2 hidden min-h-10 text-sm leading-relaxed text-ink/65 md:block">{product.tagline}</p>
        {product.taglineKn ? <p className="kn mt-1 hidden text-sm leading-relaxed text-ink/65 md:block">{product.taglineKn}</p> : null}
      </Link>
      <div className="mt-auto flex items-center justify-between gap-2 px-2 pb-2 pt-1.5 md:px-4 md:pb-4 md:pt-3">
        <p className="text-[0.78rem] font-semibold md:text-sm">
          {inr(product.pricePerKg)}
          <span className="font-normal text-ink/45"> / kg</span>
        </p>
        <div className="md:hidden">
          <button
            type="button"
            className="btn btn-solid btn-icon"
            disabled={soldOut}
            aria-label={soldOut ? `${product.name} sold out` : `Add ${product.name}`}
            onClick={() => addItem(product, 1, 1)}
          >
            {soldOut ? '–' : '+'}
          </button>
        </div>
        <div className="hidden md:block">
          <button
            type="button"
            className="btn btn-solid !min-h-0 px-3 py-2 text-sm"
            disabled={soldOut}
            onClick={() => addItem(product, 1, 1)}
          >
            {soldOut ? <Bi en="Sold out" kn="ಮುಗಿದಿದೆ" knClassName="text-xs" /> : <Bi en="Add" kn="ಸೇರಿಸಿ" knClassName="text-xs" />}
          </button>
        </div>
      </div>
    </article>
  )
}
