import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import ProductCard from '../product/ProductCard'
import ProductVisual from '../product/ProductVisual'
import Qty from '../ui/Qty'
import Bi from '../ui/Bi'
import { useCart } from '../../context/CartContext'
import { useCatalog } from '../../context/CatalogContext'
import { byShelf, linePrice, PACKS, packNote, packNoteKn } from '../../data/catalogue'
import { inr } from '../../lib/format'
import { useTitle } from '../../lib/useTitle'

export default function ProductDetail() {
  const { slug } = useParams()
  const { products, loading } = useCatalog()
  const { addItem } = useCart()
  const product = products.find((item) => item.slug === slug || item.id === slug)
  const [pack, setPack] = useState(1)
  const [qty, setQty] = useState(1)
  useTitle(product ? `${product.name} · Shri Surabhi Products` : 'Product · Shri Surabhi Products')

  if (loading) return <div className="wrap pt-[calc(4.2rem+env(safe-area-inset-top))] md:pt-40"><div className="h-56 animate-pulse rounded-[1.05rem] bg-paper md:h-80" /></div>
  if (!product || product.active === false) {
    return (
      <div className="wrap py-24 md:py-36">
        <h1 className="display text-4xl md:text-5xl">That product isn't on the shelf.</h1>
        <p className="kn mt-3 text-xl md:text-2xl">ಆ ಉತ್ಪನ್ನ ಕಪಾಟಿನಲ್ಲಿ ಇಲ್ಲ.</p>
        <Link to="/flours" className="btn btn-solid mt-8"><Bi en="Back to products" kn="ಉತ್ಪನ್ನಗಳಿಗೆ ಹಿಂತಿರುಗಿ" /></Link>
      </div>
    )
  }

  const related = products
    .filter((item) => item.active !== false && item.id !== product.id && item.family === product.family)
    .sort(byShelf)
    .slice(0, 3)
  const maxPacks = Math.max(1, Math.floor(Number(product.stockKg) / pack))
  const grainPack = product.id === 'jowar'
    ? products.find((item) => item.id === 'cleaned-jowar' && item.active !== false)
    : null
  const soldOut = Number(product.stockKg) < pack
  const total = inr(linePrice(product, pack) * qty)

  return (
    <div className="pb-28 pt-[calc(3.9rem+env(safe-area-inset-top))] md:pb-20 md:pt-40">
      <div className="wrap grid items-center gap-4 md:grid-cols-2 md:gap-12">
        <div className="panel flex min-h-[180px] items-center justify-center p-3 md:min-h-[420px] md:p-6">
          <ProductVisual product={product} className="max-h-48 w-full md:max-h-[28rem]" markClassName="h-36 md:h-72" />
        </div>
        <div>
          <p className="eyebrow">{product.grain}</p>
          {product.grainKn ? <p className="kn mt-0.5 text-xs text-ink/70 md:text-sm">{product.grainKn}</p> : null}
          <h1 className="display mt-1 text-[1.85rem] md:mt-3 md:text-6xl">{product.name}</h1>
          {product.nameKn ? <p className="kn mt-1 text-base md:mt-3 md:text-3xl">{product.nameKn}</p> : null}
          <p className="mt-3 hidden text-lg text-ink/70 md:block">{product.tagline}</p>
          {product.taglineKn ? <p className="kn mt-2 hidden text-base text-ink/70 md:block">{product.taglineKn}</p> : null}
          <p className="mt-4 hidden max-w-lg leading-relaxed text-ink/80 md:block">{product.description}</p>
          {product.descriptionKn ? <p className="kn mt-3 hidden max-w-lg leading-relaxed text-ink/80 md:block">{product.descriptionKn}</p> : null}

          <div className="mt-4 hidden gap-6 text-sm md:mt-6 md:flex">
            {product.protein ? <p><span className="text-ink/45">Protein</span><span className="kn block text-xs text-ink/45">ಪ್ರೋಟೀನ್</span>{product.protein}</p> : null}
            {product.fiber ? <p><span className="text-ink/45">Fibre</span><span className="kn block text-xs text-ink/45">ನಾರು</span>{product.fiber}</p> : null}
            <p><span className="text-ink/45">In the mill</span><span className="kn block text-xs text-ink/45">ಗಿರಣಿಯಲ್ಲಿ</span>{product.stockKg} kg</p>
          </div>
          <p className="mt-2 hidden text-xs text-ink/45 md:block">Protein and fibre are approximate, per 100 g of this kind of flour.</p>
          <p className="kn mt-1 hidden text-xs text-ink/45 md:block">ಪ್ರೋಟೀನ್ ಮತ್ತು ನಾರು ಅಂದಾಜು, ಈ ಹಿಟ್ಟಿನ 100 ಗ್ರಾಂಗೆ.</p>

          <div className="mt-4 hidden flex-wrap gap-2 md:mt-6 md:flex">
            {(product.bestFor || []).map((item, index) => (
              <span key={item} className="chip bg-white px-3 py-1 text-sm shadow-sm">
                {item}
                {product.bestForKn?.[index] ? <span className="kn mt-0.5 block text-xs">{product.bestForKn[index]}</span> : null}
              </span>
            ))}
          </div>

          <div className="mt-4 md:mt-8">
            <p className="text-xs text-ink/60">Pack · <span className="kn">ಪ್ಯಾಕ್</span></p>
            <div className="mt-2 grid grid-cols-3 gap-1.5 md:flex md:flex-wrap">
              {PACKS.map((kg) => (
                <button
                  key={kg}
                  type="button"
                  onClick={() => { setPack(kg); setQty(1) }}
                  className={`rounded-[0.85rem] px-2 py-2.5 text-left text-sm md:px-4 ${pack === kg ? 'bg-ink text-cream shadow-md' : 'border border-line bg-white'}`}
                >
                  <span className="block font-medium">{kg} kg</span>
                  <span className={`block text-xs ${pack === kg ? 'text-cream/80' : 'text-ink/50'}`}>{inr(linePrice(product, kg))}</span>
                  <span className={`hidden text-xs md:block ${pack === kg ? 'text-cream/80' : 'text-ink/50'}`}>{packNote(kg)}</span>
                  <span className={`kn hidden text-xs md:block ${pack === kg ? 'text-cream/80' : 'text-ink/50'}`}>{packNoteKn(kg)}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="mt-5 hidden flex-wrap items-center gap-4 md:mt-6 md:flex">
            <Qty value={qty} max={Math.min(20, maxPacks)} onChange={setQty} />
            <button
              type="button"
              className="btn btn-solid"
              disabled={soldOut}
              onClick={() => addItem(product, pack, qty)}
            >
              <Bi en={`Add ${total}`} kn={`${total} ಸೇರಿಸಿ`} />
            </button>
          </div>
          <div className="mt-4 flex items-center gap-3 md:hidden">
            <Qty value={qty} max={Math.min(20, maxPacks)} onChange={setQty} />
            <p className="text-sm text-ink/60">{product.stockKg} kg left</p>
          </div>
          <p className="mt-4 hidden text-sm text-ink/55 md:block">5 kg is 6% less per kilo. 10 kg is 10% less. Delivery is arranged from the mill.</p>
          <p className="kn mt-1 hidden text-sm text-ink/55 md:block">5 ಕೆಜಿಗೆ ಪ್ರತಿ ಕೆಜಿ 6% ಕಡಿಮೆ. 10 ಕೆಜಿಗೆ 10% ಕಡಿಮೆ. ವಿತರಣೆಯನ್ನು ಗಿರಣಿಯಿಂದ ವ್ಯವಸ್ಥೆ ಮಾಡಲಾಗುತ್ತದೆ.</p>
        </div>
      </div>

      {grainPack ? (
        <div className="wrap panel mt-8 p-4 md:mt-16 md:flex md:items-center md:gap-8 md:p-6">
          <ProductVisual product={grainPack} className="mx-auto h-36 w-32 md:h-56 md:w-48" markClassName="h-28 md:h-40" />
          <div>
            <p className="eyebrow mt-3 md:mt-0">Also from the mill</p>
            <p className="kn mt-1 text-sm">ಗಿರಣಿಯಿಂದ ಇನ್ನೊಂದು</p>
            <h2 className="display mt-2 text-3xl md:mt-3 md:text-4xl">{grainPack.name}</h2>
            <p className="kn mt-1 text-lg md:mt-2 md:text-2xl">{grainPack.nameKn}</p>
            <p className="mt-3 hidden max-w-xl text-ink/75 md:block">{grainPack.description}</p>
            <p className="kn mt-2 hidden max-w-xl text-ink/75 md:block">{grainPack.descriptionKn}</p>
            <Link to={`/flours/${grainPack.slug}`} className="btn btn-line mt-4 md:mt-5"><Bi en="See the grain pack" kn="ಧಾನ್ಯದ ಪ್ಯಾಕ್ ನೋಡಿ" /></Link>
          </div>
        </div>
      ) : null}

      {related.length > 0 ? (
        <div className="wrap mt-10 md:mt-20">
          <h2 className="display text-[1.45rem] md:text-4xl">Alongside it</h2>
          <p className="kn mt-1 text-sm md:mt-2 md:text-2xl">ಇದರ ಜೊತೆಗೆ</p>
          <div className="mt-3 grid grid-cols-2 gap-2 md:mt-6 md:gap-5 lg:grid-cols-3">
            {related.map((item) => <ProductCard key={item.id} product={item} />)}
          </div>
        </div>
      ) : null}

      <div className="fixed inset-x-3 bottom-[calc(4.15rem+env(safe-area-inset-bottom))] z-30 rounded-[0.95rem] border border-white/70 bg-white/95 p-1.5 shadow-[0_10px_22px_rgba(42,22,18,0.1)] md:hidden">
        <button
          type="button"
          className="btn btn-solid w-full"
          disabled={soldOut}
          onClick={() => addItem(product, pack, qty)}
        >
          {soldOut ? 'Sold out · ಮುಗಿದಿದೆ' : `Add ${total} · ${total} ಸೇರಿಸಿ`}
        </button>
      </div>
    </div>
  )
}
