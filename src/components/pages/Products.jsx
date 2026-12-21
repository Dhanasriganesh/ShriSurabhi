import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import ProductCard from '../product/ProductCard'
import PageHeader from '../ui/PageHeader'
import Bi from '../ui/Bi'
import { useCatalog } from '../../context/CatalogContext'
import { byShelf, FAMILIES } from '../../data/catalogue'
import { useTitle } from '../../lib/useTitle'

export default function Products() {
  const { products, loading } = useCatalog()
  const [params] = useSearchParams()
  const [family, setFamily] = useState('all')
  const [query, setQuery] = useState(params.get('q') || '')
  const [sort, setSort] = useState('shelf')
  useTitle('Products · Shri Surabhi Products')

  const list = useMemo(() => {
    const q = query.trim().toLowerCase()
    let next = products.filter((product) => product.active !== false)
    if (family !== 'all') next = next.filter((product) => product.family === family)
    if (q) {
      next = next.filter((product) => (
        `${product.name} ${product.nameKn || ''} ${product.grain} ${product.grainKn || ''} ${product.tagline} ${(product.bestFor || []).join(' ')}`.toLowerCase().includes(q)
      ))
    }
    next = next.slice()
    if (sort === 'price') next.sort((a, b) => a.pricePerKg - b.pricePerKg)
    else if (sort === 'name') next.sort((a, b) => a.name.localeCompare(b.name))
    else next.sort(byShelf)
    return next
  }, [family, products, query, sort])

  return (
    <div className="pb-8 md:pb-20">
      <PageHeader
        eyebrow="The shelf"
        eyebrowKn="ಕಪಾಟು"
        title="From the mill."
        titleKn="ಗಿರಣಿಯಿಂದ."
        lede="Stone-ground flours and cleaned jowar, packed by us. Choose a weight on the next page, or add a 1 kg pack from here."
        ledeKn="ಕಲ್ಲಿನಲ್ಲಿ ಬೀಸಿದ ಹಿಟ್ಟು ಮತ್ತು ಸ್ವಚ್ಛ ಜೋಳ, ನಾವೇ ಪ್ಯಾಕ್ ಮಾಡಿದ್ದು. ಮುಂದಿನ ಪುಟದಲ್ಲಿ ತೂಕ ಆರಿಸಿ, ಅಥವಾ ಇಲ್ಲಿಂದ 1 ಕೆಜಿ ಸೇರಿಸಿ."
      />
      <div className="wrap">
        <div className="sticky top-[calc(4.7rem+env(safe-area-inset-top))] z-20 -mx-1 flex flex-col gap-3 rounded-[1.25rem] bg-white/90 py-3 shadow-[0_10px_24px_rgba(133,14,6,0.06)] backdrop-blur md:top-[6.6rem] md:flex-row md:items-center md:justify-between md:gap-4 md:px-3 md:py-4">
          <div className="flex gap-2 overflow-x-auto pb-1">
            {FAMILIES.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setFamily(item.id)}
                className={`chip shrink-0 px-3 py-2 text-sm ${family === item.id ? 'bg-ink text-cream' : 'bg-white text-ink/70 shadow-sm'}`}
              >
                <Bi en={item.label} kn={item.labelKn} knClassName="text-xs" />
              </button>
            ))}
          </div>
          <div className="flex gap-2">
            <input
              className="field md:w-56"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search / ಹುಡುಕಿ"
              aria-label="Search products"
            />
            <select className="field w-[7.5rem] md:w-40" value={sort} onChange={(event) => setSort(event.target.value)} aria-label="Sort products">
              <option value="shelf">Order · ಕ್ರಮ</option>
              <option value="price">Price · ಬೆಲೆ</option>
              <option value="name">Name · ಹೆಸರು</option>
            </select>
          </div>
        </div>

        {loading ? (
          <div className="mt-4 grid grid-cols-2 gap-2 md:mt-8 md:gap-5 lg:grid-cols-4">
            {Array.from({ length: 8 }).map((_, index) => <div key={index} className="h-52 animate-pulse rounded-[1.35rem] bg-paper md:h-72" />)}
          </div>
        ) : list.length === 0 ? (
          <p className="mt-10 text-ink/60 md:mt-16">
            Nothing matches that.
            <span className="kn mt-1 block">ಏನೂ ಸಿಗಲಿಲ್ಲ.</span>
          </p>
        ) : (
          <div className="mt-4 grid grid-cols-2 gap-2 md:mt-8 md:gap-5 lg:grid-cols-4">
            {list.map((product) => <ProductCard key={product.id} product={product} />)}
          </div>
        )}
      </div>
    </div>
  )
}
