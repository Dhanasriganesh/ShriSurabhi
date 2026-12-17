import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import ProductCard from '../product/ProductCard'
import FlourMark from '../ui/FlourMark'
import Qty from '../ui/Qty'
import { useCart } from '../../context/CartContext'
import { useCatalog } from '../../context/CatalogContext'
import { byShelf, linePrice, PACKS, packNote } from '../../data/catalogue'
import { inr } from '../../lib/format'
import { useTitle } from '../../lib/useTitle'

export default function ProductDetail() {
  const { slug } = useParams()
  const { products, loading } = useCatalog()
  const { addItem } = useCart()
  const product = products.find((item) => item.slug === slug || item.id === slug)
  const [pack, setPack] = useState(1)
  const [qty, setQty] = useState(1)
  useTitle(product ? `${product.name} · Shri Surabhi Flours` : 'Flour · Shri Surabhi Flours')

  if (loading) return <div className="pt-36 wrap"><div className="h-80 animate-pulse bg-paper" /></div>
  if (!product || product.active === false) {
    return (
      <div className="wrap py-36">
        <h1 className="display text-5xl">That flour isn't on the shelf.</h1>
        <Link to="/flours" className="btn btn-solid mt-8">Back to flours</Link>
      </div>
    )
  }

  const related = products
    .filter((item) => item.active !== false && item.id !== product.id && item.family === product.family)
    .sort(byShelf)
    .slice(0, 3)
  const maxPacks = Math.max(1, Math.floor(Number(product.stockKg) / pack))

  return (
    <div className="pb-20 pt-28">
      <div className="wrap grid items-center gap-12 md:grid-cols-2">
        <div
          className="flex min-h-[420px] items-center justify-center border border-line"
          style={{ background: `linear-gradient(180deg, ${product.color}66, #fbf7f1 70%)` }}
        >
          <FlourMark color={product.color} className="h-72" />
        </div>
        <div>
          <p className="eyebrow">{product.grain}</p>
          <h1 className="display mt-3 text-5xl md:text-6xl">{product.name}</h1>
          <p className="mt-4 text-lg text-ink/70">{product.tagline}</p>
          <p className="mt-4 max-w-lg leading-relaxed text-ink/80">{product.description}</p>

          <div className="mt-6 flex gap-6 text-sm">
            {product.protein ? <p><span className="text-ink/45">Protein</span><br />{product.protein}</p> : null}
            {product.fiber ? <p><span className="text-ink/45">Fibre</span><br />{product.fiber}</p> : null}
            <p><span className="text-ink/45">In the mill</span><br />{product.stockKg} kg</p>
          </div>
          <p className="mt-2 text-xs text-ink/45">Protein and fibre are approximate, per 100 g of this kind of flour.</p>

          <div className="mt-6 flex flex-wrap gap-2">
            {(product.bestFor || []).map((item) => (
              <span key={item} className="border border-line px-3 py-1 text-sm">{item}</span>
            ))}
          </div>

          <div className="mt-8">
            <p className="text-sm text-ink/60">Pack</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {PACKS.map((kg) => (
                <button
                  key={kg}
                  type="button"
                  onClick={() => { setPack(kg); setQty(1) }}
                  className={`px-4 py-3 text-left text-sm ${pack === kg ? 'bg-ink text-cream' : 'border border-line'}`}
                >
                  <span className="block">{kg} kg</span>
                  <span className={`block text-xs ${pack === kg ? 'text-cream/70' : 'text-ink/50'}`}>{inr(linePrice(product, kg))} · {packNote(kg)}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-4">
            <Qty value={qty} max={Math.min(20, maxPacks)} onChange={setQty} />
            <button
              type="button"
              className="btn btn-solid"
              disabled={Number(product.stockKg) < pack}
              onClick={() => addItem(product, pack, qty)}
            >
              Add {inr(linePrice(product, pack) * qty)}
            </button>
          </div>
          <p className="mt-4 text-sm text-ink/55">5 kg is 6% less per kilo. 10 kg is 10% less. Delivery is arranged from the mill.</p>
        </div>
      </div>

      {related.length > 0 ? (
        <div className="wrap mt-20">
          <h2 className="display text-4xl">Alongside it</h2>
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((item) => <ProductCard key={item.id} product={item} />)}
          </div>
        </div>
      ) : null}
    </div>
  )
}
