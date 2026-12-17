import { lazy, Suspense } from 'react'
import { Link } from 'react-router-dom'
const FlourMill = lazy(() => import('../mill/FlourMill'))
import ProductCard from '../product/ProductCard'
import { useCatalog } from '../../context/CatalogContext'
import { byShelf } from '../../data/catalogue'
import { useTitle } from '../../lib/useTitle'

const steps = [
  { n: '01', title: 'Clean grain', copy: 'Wheat, jowar, ragi and the rest are cleaned before they ever see the stones.' },
  { n: '02', title: 'Stone mill', copy: 'The chakki turns slowly enough to stay cool, so the flour keeps its smell.' },
  { n: '03', title: 'Nothing added', copy: 'No improvers, no whitening agents, no flour from somewhere else in the sack.' },
  { n: '04', title: 'Packed here', copy: 'We mill it and we sell it. The sack you open left this floor.' },
]

const kitchens = [
  { title: 'Everyday rotis', copy: 'Wheat for the daily stack. Multigrain when the dough should carry more than one grain.', flour: 'Wheat · Multigrain' },
  { title: 'Millet meals', copy: 'Jowar bhakri, bajra in winter, ragi porridge that actually tastes like the grain.', flour: 'Jowar · Bajra · Ragi' },
  { title: 'Batters and sweets', copy: 'Rice flour for dosa and appam. Besan for pakoras and laddus. Maida for the festive tray.', flour: 'Rice · Besan · Maida' },
]

function Story({ id, kicker, title, copy, children, heading = 'h2' }) {
  const Title = heading
  return (
    <section id={id} className="relative flex min-h-[100svh] items-end py-28 md:items-center">
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[68%] bg-gradient-to-t from-cream via-cream/92 to-transparent md:hidden" />
      <div className="relative z-10 w-full px-6 md:w-[40%] md:pl-[6vw]">
        <p className="eyebrow">{kicker}</p>
        <Title className="display mt-4 text-5xl text-ink md:text-6xl">{title}</Title>
        <p className="mt-5 max-w-md text-lg leading-relaxed text-ink/75">{copy}</p>
        {children}
      </div>
    </section>
  )
}

export default function Home() {
  const { products, loading } = useCatalog()
  useTitle('Shri Surabhi Flours')
  const shelf = products.filter((product) => product.active !== false).slice().sort(byShelf)

  return (
    <div>
      <Suspense fallback={null}>
        <FlourMill />
      </Suspense>
      <div id="mill-story" className="relative z-10">
        <Story
          heading="h1"
          kicker="Manufacturers & sellers"
          title="Flour from our own stones."
          copy="Eight grains. One mill. No trader between the chakki and your kitchen. Scroll, and watch the grain go in."
        >
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/flours" className="btn btn-solid">Shop the flours</Link>
            <button
              type="button"
              className="btn btn-line"
              onClick={() => document.getElementById('hopper')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Watch the milling
            </button>
          </div>
          <dl className="mt-10 grid max-w-md grid-cols-3 gap-4 text-sm">
            <div>
              <dt className="text-ink/45">Grains</dt>
              <dd className="mt-1 font-display text-2xl">8</dd>
            </div>
            <div>
              <dt className="text-ink/45">Method</dt>
              <dd className="mt-1 font-display text-2xl">Stone</dd>
            </div>
            <div>
              <dt className="text-ink/45">Sold by</dt>
              <dd className="mt-1 font-display text-2xl">Us</dd>
            </div>
          </dl>
        </Story>

        <Story
          id="hopper"
          kicker="01 — The hopper"
          title="Whole grain, then the stones."
          copy="Wheat falls first. Jowar follows. We don't start with flour — we start with grain you could still hold in your hand."
        />
        <Story
          id="stones"
          kicker="02 — The stones"
          title="Slow enough to stay fragrant."
          copy="Stone on stone, turned so the meal stays cool. That is the difference you smell when the sack opens."
        >
          <ul className="mt-6 flex flex-wrap gap-2 text-sm">
            {['Low heat', 'Full grain', 'Nothing added'].map((item) => (
              <li key={item} className="border border-ink/15 px-3 py-1.5">{item}</li>
            ))}
          </ul>
        </Story>
        <Story
          id="chute"
          kicker="03 — The chute"
          title="What leaves the mill is what you open."
          copy="Flour runs from the spout into the sack. No second factory. No blend to make the colour cheaper."
        />
      </div>

      <section className="relative z-10 bg-cream py-20 md:py-28">
        <div className="wrap">
          <p className="eyebrow">The shelf</p>
          <div className="mt-3 flex flex-wrap items-end justify-between gap-4">
            <h2 className="display text-5xl md:text-6xl">Eight flours, one mill.</h2>
            <Link to="/flours" className="text-sm text-brass-deep underline underline-offset-4">See weights and prices</Link>
          </div>
          {loading ? (
            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {Array.from({ length: 4 }).map((_, index) => (
                <div key={index} className="h-72 animate-pulse border border-line bg-paper" />
              ))}
            </div>
          ) : (
            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {shelf.map((product) => <ProductCard key={product.id} product={product} />)}
            </div>
          )}
        </div>
      </section>

      <section className="relative z-10 border-y border-line bg-paper py-20">
        <div className="wrap">
          <p className="eyebrow">How a sack is made</p>
          <h2 className="display mt-3 text-5xl">From grain to door.</h2>
          <ol className="mt-10 grid gap-8 md:grid-cols-4">
            {steps.map((step) => (
              <li key={step.n}>
                <p className="font-display text-3xl text-brass">{step.n}</p>
                <h3 className="mt-3 text-lg">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink/70">{step.copy}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="relative z-10 bg-ink py-20 text-cream">
        <div className="wrap grid items-center gap-10 md:grid-cols-[1.2fr_0.8fr]">
          <div>
            <p className="eyebrow text-brass">Why it matters</p>
            <h2 className="display mt-3 text-5xl md:text-6xl">We are the mill and the shop.</h2>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-cream/75">
              Shri Surabhi mills the flour and sells it. There is no trader repacking someone else's atta under our name. Kitchens order by the kilo. Shops writing for more than 50 kg can ask the mill desk.
            </p>
          </div>
          <div className="border border-white/15 p-6">
            <p className="text-sm uppercase tracking-[0.18em] text-brass">Wholesale</p>
            <p className="mt-3 text-cream/80">Tell us the grain, the weight, and the city. We reply from the mill, not from a call centre.</p>
            <Link to="/contact" className="btn btn-brass mt-6">Write to the mill</Link>
          </div>
        </div>
      </section>

      <section className="relative z-10 bg-cream py-20">
        <div className="wrap">
          <p className="eyebrow">In the kitchen</p>
          <h2 className="display mt-3 text-5xl">What each flour is for.</h2>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {kitchens.map((item) => (
              <article key={item.title} className="border border-line bg-foam p-6">
                <h3 className="font-display text-3xl">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-ink/70">{item.copy}</p>
                <p className="mt-5 text-xs uppercase tracking-[0.16em] text-brass-deep">{item.flour}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
