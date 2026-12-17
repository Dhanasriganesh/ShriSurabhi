import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import ProductCard from '../product/ProductCard'
import PageHeader from '../ui/PageHeader'
import { useCatalog } from '../../context/CatalogContext'
import { byShelf, FAMILIES } from '../../data/catalogue'
import { useTitle } from '../../lib/useTitle'

export default function Products() {
  const { products, loading } = useCatalog()
  const [params] = useSearchParams()
  const [family, setFamily] = useState('all')
  const [query, setQuery] = useState(params.get('q') || '')
  const [sort, setSort] = useState('shelf')
  useTitle('Flours · Shri Surabhi Flours')

  const list = useMemo(() => {
    const q = query.trim().toLowerCase()
    let next = products.filter((product) => product.active !== false)
    if (family !== 'all') next = next.filter((product) => product.family === family)
    if (q) {
      next = next.filter((product) => (
        `${product.name} ${product.grain} ${product.tagline} ${(product.bestFor || []).join(' ')}`.toLowerCase().includes(q)
      ))
    }
    next = next.slice()
    if (sort === 'price') next.sort((a, b) => a.pricePerKg - b.pricePerKg)
    else if (sort === 'name') next.sort((a, b) => a.name.localeCompare(b.name))
    else next.sort(byShelf)
    return next
  }, [family, products, query, sort])

  return (
    <div className="pb-20">
      <PageHeader
        eyebrow="The shelf"
        title="Flours from the mill."
        lede="Eight grains, stone-ground and packed by us. Choose a weight on the next page, or add a 1 kg pack from here."
      />
      <div className="wrap">
        <div className="sticky top-[4.25rem] z-20 -mx-1 flex flex-col gap-4 border-b border-line bg-cream/90 py-4 backdrop-blur md:flex-row md:items-center md:justify-between">
          <div className="flex gap-2 overflow-x-auto">
            {FAMILIES.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setFamily(item.id)}
                className={`shrink-0 px-3 py-2 text-sm ${family === item.id ? 'bg-ink text-cream' : 'border border-line text-ink/70'}`}
              >
                {item.label}
              </button>
            ))}
          </div>
          <div className="flex gap-2">
            <input
              className="field md:w-56"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search grain or dish"
              aria-label="Search flours"
            />
            <select className="field w-36" value={sort} onChange={(event) => setSort(event.target.value)} aria-label="Sort flours">
              <option value="shelf">Mill order</option>
              <option value="price">Price</option>
              <option value="name">Name</option>
            </select>
          </div>
        </div>

        {loading ? (
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {Array.from({ length: 8 }).map((_, index) => <div key={index} className="h-72 animate-pulse bg-paper" />)}
          </div>
        ) : list.length === 0 ? (
          <p className="mt-16 text-ink/60">Nothing on the shelf matches that. Try another grain.</p>
        ) : (
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {list.map((product) => <ProductCard key={product.id} product={product} />)}
          </div>
        )}
      </div>
    </div>
  )
}
