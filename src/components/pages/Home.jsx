import { lazy, Suspense, useState } from 'react'
import { Link } from 'react-router-dom'
const FlourMill = lazy(() => import('../mill/FlourMill'))
import ProductCard from '../product/ProductCard'
import ProductVisual from '../product/ProductVisual'
import Bi from '../ui/Bi'
import Logo from '../ui/Logo'
import { useCart } from '../../context/CartContext'
import { useCatalog } from '../../context/CatalogContext'
import { byShelf, FAMILIES } from '../../data/catalogue'
import { inr } from '../../lib/format'
import { useTitle } from '../../lib/useTitle'
import { useCompact, useIsMobile } from '../../lib/useMedia'

const steps = [
  { n: '01', title: 'Clean grain', titleKn: 'ಧಾನ್ಯ ಸ್ವಚ್ಛ', copy: 'Wheat, jowar, ragi and the rest are cleaned before they ever see the stones.', copyKn: 'ಗೋಧಿ, ಜೋಳ, ರಾಗಿ ಮತ್ತು ಉಳಿದ ಧಾನ್ಯಗಳನ್ನು ಕಲ್ಲಿಗೆ ಹೋಗುವ ಮೊದಲು ಸ್ವಚ್ಛಗೊಳಿಸಲಾಗುತ್ತದೆ.' },
  { n: '02', title: 'Stone mill', titleKn: 'ಕಲ್ಲಿನ ಗಿರಣಿ', copy: 'The chakki turns slowly enough to stay cool, so the flour keeps its smell.', copyKn: 'ಚಕ್ಕಿ ನಿಧಾನವಾಗಿ ತಿರುಗಿ ತಂಪಾಗಿರುತ್ತದೆ, ಆದ್ದರಿಂದ ಹಿಟ್ಟಿನ ವಾಸನೆ ಉಳಿಯುತ್ತದೆ.' },
  { n: '03', title: 'Nothing added', titleKn: 'ಏನೂ ಸೇರಿಸಿಲ್ಲ', copy: 'No improvers, no whitening agents, no flour from somewhere else in the sack.', copyKn: 'ಸುಧಾರಕಗಳಿಲ್ಲ, ಬಿಳುಪುಗೊಳಿಸುವ ವಸ್ತುಗಳಿಲ್ಲ, ಬೇರೆಡೆಯ ಹಿಟ್ಟು ಚೀಲದಲ್ಲಿ ಇಲ್ಲ.' },
  { n: '04', title: 'Packed here', titleKn: 'ಇಲ್ಲೇ ಪ್ಯಾಕ್', copy: 'We mill it and we sell it. The sack you open left this floor.', copyKn: 'ನಾವೇ ಬೀಸುತ್ತೇವೆ, ನಾವೇ ಮಾರುತ್ತೇವೆ. ನೀವು ತೆರೆಯುವ ಚೀಲ ಈ ನೆಲದಿಂದಲೇ ಹೊರಟಿದೆ.' },
]

const kitchens = [
  { title: 'Everyday rotis', titleKn: 'ದೈನಂದಿನ ರೊಟ್ಟಿ', copy: 'Wheat for the daily stack. Multigrain when the dough should carry more than one grain.', copyKn: 'ದೈನಂದಿನ ರೊಟ್ಟಿಗೆ ಗೋಧಿ. ಹಿಟ್ಟಿನಲ್ಲಿ ಹೆಚ್ಚು ಧಾನ್ಯ ಬೇಕಾದಾಗ ಮಿಶ್ರಧಾನ್ಯ.', flour: 'Wheat · Multigrain', flourKn: 'ಗೋಧಿ · ಮಿಶ್ರಧಾನ್ಯ' },
  { title: 'Millet meals', titleKn: 'ಸಿರಿಧಾನ್ಯದ ಊಟ', copy: 'Jowar bhakri, bajra in winter, ragi porridge that actually tastes like the grain.', copyKn: 'ಜೋಳದ ಭಕ್ರಿ, ಚಳಿಗಾಲದಲ್ಲಿ ಸಜ್ಜೆ, ಧಾನ್ಯದ ರುಚಿಯ ರಾಗಿ ಗಂಜಿ.', flour: 'Jowar · Bajra · Ragi', flourKn: 'ಜೋಳ · ಸಜ್ಜೆ · ರಾಗಿ' },
  { title: 'Batters and sweets', titleKn: 'ಹಿಟ್ಟು ಮತ್ತು ಸಿಹಿ', copy: 'Rice flour for dosa and appam. Besan for pakoras and laddus. Maida for the festive tray.', copyKn: 'ದೋಸೆ ಮತ್ತು ಆಪ್ಪಂಗೆ ಅಕ್ಕಿ ಹಿಟ್ಟು. ಪಕೋಡ ಮತ್ತು ಲಡ್ಡುಗಳಿಗೆ ಕಡಲೆ ಹಿಟ್ಟು. ಹಬ್ಬದ ತಟ್ಟೆಗೆ ಮೈದಾ.', flour: 'Rice · Besan · Maida', flourKn: 'ಅಕ್ಕಿ · ಕಡಲೆ · ಮೈದಾ' },
]

function Story({ id, kicker, kickerKn, title, titleKn, copy, copyKn, children, heading = 'h2' }) {
  const Title = heading
  return (
    <section id={id} className="relative flex min-h-[100svh] items-end py-28 md:items-center">
      <div className="relative z-10 w-full px-6 md:w-[40%] md:pl-[6vw]">
        <p className="eyebrow">{kicker}</p>
        <p className="kn mt-1 text-sm text-ink/75">{kickerKn}</p>
        <Title className="display mt-4 text-5xl text-ink md:text-6xl">{title}</Title>
        <p className="kn mt-3 text-2xl text-ink md:text-3xl">{titleKn}</p>
        <p className="mt-5 max-w-md text-lg leading-relaxed text-ink/75">{copy}</p>
        <p className="kn mt-2 max-w-md text-base leading-relaxed text-ink/75">{copyKn}</p>
        {children}
      </div>
    </section>
  )
}

function CompactHome({ shelf, loading }) {
  const { addItem } = useCart()
  const [family, setFamily] = useState('all')
  const featured = shelf.filter((product) => product.featured !== false).slice(0, 8)
  const rail = featured.length ? featured : shelf.slice(0, 8)
  const shown = family === 'all' ? shelf : shelf.filter((product) => product.family === family)

  return (
    <div className="home-mobile">
      <section className="px-4 pt-3">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="kicker">Stone-ground · ಕಲ್ಲಿನಲ್ಲಿ ಬೀಸಿದ</p>
            <h1 className="display mt-2 text-[2.05rem] leading-[0.94]">Flour from our stones.</h1>
            <p className="kn mt-1.5 text-[0.98rem] text-ink/80">ನಮ್ಮ ಕಲ್ಲುಗಳಿಂದ ಹಿಟ್ಟು.</p>
          </div>
          <Logo size="mark" />
        </div>
        <div className="mt-3 flex gap-2">
          <Link to="/flours" className="btn btn-solid flex-1">
            <Bi en="Shop flours" kn="ಹಿಟ್ಟು ನೋಡಿ" />
          </Link>
          <Link to="/mill" className="btn btn-line flex-1">
            <Bi en="The mill" kn="ಗಿರಣಿ" />
          </Link>
        </div>
        <Link to="/flours" className="search-pill mt-3">
          <span aria-hidden="true">⌕</span>
          <span>Search wheat, ragi, jowar · ಹುಡುಕಿ</span>
        </Link>
      </section>

      <section className="mt-4 px-4">
        {loading ? (
          <div className="snap-rail">
            {Array.from({ length: 5 }).map((_, index) => (
              <div key={index} className="h-[4.7rem] w-[4.7rem] shrink-0 animate-pulse rounded-[1.15rem] bg-paper" />
            ))}
          </div>
        ) : (
          <div className="snap-rail">
            {rail.map((product) => (
              <Link key={product.id} to={`/flours/${product.slug || product.id}`} className="pack-tile">
                <span className="well">
                  <ProductVisual product={product} className="h-12 w-12" markClassName="h-10" />
                </span>
                <span className="mt-1.5 block truncate text-[0.68rem] font-medium text-ink">{product.grain || product.name}</span>
                <span className="kn block truncate text-[0.62rem] text-ink/60">{product.grainKn || product.nameKn}</span>
              </Link>
            ))}
          </div>
        )}
      </section>

      <section className="rail-scroll mt-4 flex gap-1.5 overflow-x-auto px-4 pb-1">
        {FAMILIES.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setFamily(item.id)}
            className={`chip shrink-0 px-2.5 py-1.5 text-[0.72rem] ${family === item.id ? 'bg-ink text-cream' : 'bg-white text-ink/75'}`}
          >
            <Bi en={item.id === 'all' ? 'All' : item.label} kn={item.id === 'all' ? 'ಎಲ್ಲಾ' : item.labelKn} knClassName="text-[0.62rem]" />
          </button>
        ))}
      </section>

      <section className="mt-4 px-4">
        <div className="mb-2.5 flex items-end justify-between gap-3">
          <div>
            <h2 className="display text-[1.35rem]">Fresh today</h2>
            <p className="kn text-xs text-ink/65">ಇಂದು ತಾಜಾ</p>
          </div>
          <Link to="/flours" className="text-[0.72rem] font-medium text-ink/70">See all · ಎಲ್ಲಾ</Link>
        </div>
        {loading ? (
          <div className="snap-rail">
            {Array.from({ length: 3 }).map((_, index) => (
              <div key={index} className="h-40 w-[9.4rem] shrink-0 animate-pulse rounded-[1.05rem] bg-paper" />
            ))}
          </div>
        ) : (
          <div className="snap-rail">
            {rail.map((product) => (
              <article key={product.id} className="card w-[9.5rem] shrink-0 p-2">
                <Link to={`/flours/${product.slug || product.id}`} className="block">
                  <div className="flex h-[5.4rem] items-center justify-center rounded-[0.85rem] bg-paper">
                    <ProductVisual product={product} className="h-[4.8rem] w-full" markClassName="h-14" />
                  </div>
                  <p className="mt-2 truncate text-[0.78rem] font-medium">{product.name}</p>
                  <p className="kn truncate text-[0.68rem] text-ink/65">{product.nameKn}</p>
                </Link>
                <div className="mt-2 flex items-center justify-between gap-2">
                  <p className="text-[0.72rem] font-semibold">{inr(product.pricePerKg)}<span className="font-normal text-ink/45"> /kg</span></p>
                  <button
                    type="button"
                    className="btn btn-solid btn-icon"
                    disabled={Number(product.stockKg) < 1}
                    aria-label={`Add ${product.name}`}
                    onClick={() => addItem(product, 1, 1)}
                  >
                    +
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      <section className="mt-5 px-4">
        <div className="mb-2.5 flex items-end justify-between">
          <div>
            <h2 className="display text-[1.35rem]">The shelf</h2>
            <p className="kn text-xs text-ink/65">ಕಪಾಟು</p>
          </div>
          <p className="text-[0.7rem] text-ink/50">{shown.length} packs</p>
        </div>
        {loading ? (
          <div className="grid grid-cols-2 gap-2">
            {Array.from({ length: 4 }).map((_, index) => (
              <div key={index} className="h-48 animate-pulse rounded-[1.05rem] bg-paper" />
            ))}
          </div>
        ) : shown.length === 0 ? (
          <p className="text-sm text-ink/60">Nothing in this grain yet. <span className="kn block">ಈ ಧಾನ್ಯದಲ್ಲಿ ಇನ್ನೂ ಏನೂ ಇಲ್ಲ.</span></p>
        ) : (
          <div className="grid grid-cols-2 gap-2">
            {shown.map((product) => <ProductCard key={product.id} product={product} />)}
          </div>
        )}
      </section>

      <section className="mt-5 grid grid-cols-3 gap-1.5 px-4">
        {[
          ['01', 'Stone', 'ಕಲ್ಲು'],
          ['02', 'We mill', 'ನಾವೇ ಬೀಸು'],
          ['03', 'We sell', 'ನಾವೇ ಮಾರಾಟ'],
        ].map(([n, en, kn]) => (
          <div key={en} className="rounded-[0.9rem] border border-line/80 bg-white/80 px-2 py-2.5">
            <p className="text-[0.62rem] font-semibold tracking-[0.14em] text-ink/40">{n}</p>
            <p className="mt-1 text-[0.74rem] font-medium">{en}</p>
            <p className="kn text-[0.64rem] text-ink/65">{kn}</p>
          </div>
        ))}
      </section>

      <section className="mx-4 mt-4 overflow-hidden rounded-[1.05rem] bg-ink px-3.5 py-4 text-cream">
        <p className="text-[0.62rem] uppercase tracking-[0.16em] text-cream/75">Mill desk · ಗಿರಣಿ ಕಚೇರಿ</p>
        <h2 className="display mt-1.5 text-[1.45rem] text-cream">We mill and we sell.</h2>
        <p className="kn mt-1 text-xs text-cream/80">ನಾವೇ ಬೀಸುತ್ತೇವೆ, ನಾವೇ ಮಾರುತ್ತೇವೆ.</p>
        <Link to="/contact" className="btn btn-brass mt-3 w-full">
          <Bi en="Write to the mill" kn="ಗಿರಣಿಗೆ ಬರೆಯಿರಿ" />
        </Link>
      </section>
    </div>
  )
}

export default function Home() {
  const { products, loading } = useCatalog()
  const mobile = useIsMobile()
  const compact = useCompact()
  useTitle('Shri Surabhi Products')
  const shelf = products.filter((product) => product.active !== false).slice().sort(byShelf)

  if (mobile) return <CompactHome shelf={shelf} loading={loading} />

  return (
    <div>
      {!compact ? (
        <Suspense fallback={null}>
          <FlourMill />
        </Suspense>
      ) : null}
      {!compact ? (
      <div id="mill-story" className="relative z-10">
        <Story
          heading="h1"
          kicker="Manufacturers & sellers"
          kickerKn="ತಯಾರಕರು ಮತ್ತು ಮಾರಾಟಗಾರರು"
          title="Flour from our own stones."
          titleKn="ನಮ್ಮದೇ ಕಲ್ಲುಗಳಿಂದ ಹಿಟ್ಟು."
          copy="Grain in, flour out. No trader between the chakki and your kitchen. Scroll, and watch the grain go in."
          copyKn="ಧಾನ್ಯ ಒಳಗೆ, ಹಿಟ್ಟು ಹೊರಗೆ. ಚಕ್ಕಿ ಮತ್ತು ನಿಮ್ಮ ಅಡುಗೆಮನೆಯ ನಡುವೆ ವ್ಯಾಪಾರಿ ಇಲ್ಲ. ಸ್ಕ್ರಾಲ್ ಮಾಡಿ, ಧಾನ್ಯ ಒಳಗೆ ಹೋಗುವುದನ್ನು ನೋಡಿ."
        >
          <div className="mt-6">
            <Logo size="hero" />
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/flours" className="btn btn-solid"><Bi en="Shop the products" kn="ಉತ್ಪನ್ನಗಳನ್ನು ಖರೀದಿಸಿ" /></Link>
            <button
              type="button"
              className="btn btn-line"
              onClick={() => document.getElementById('hopper')?.scrollIntoView({ behavior: 'smooth' })}
            >
              <Bi en="Watch the milling" kn="ಬೀಸುವುದನ್ನು ನೋಡಿ" />
            </button>
          </div>
          <dl className="mt-10 grid max-w-md grid-cols-3 gap-4 text-sm">
            <div>
              <dt className="text-ink/55">Products</dt>
              <dd className="kn text-xs text-ink/55">ಉತ್ಪನ್ನಗಳು</dd>
              <dd className="mt-1 font-display text-2xl">{shelf.length || 10}</dd>
            </div>
            <div>
              <dt className="text-ink/55">Method</dt>
              <dd className="kn text-xs text-ink/55">ವಿಧಾನ</dd>
              <dd className="mt-1 font-display text-2xl">Stone</dd>
              <dd className="kn text-sm">ಕಲ್ಲು</dd>
            </div>
            <div>
              <dt className="text-ink/55">Sold by</dt>
              <dd className="kn text-xs text-ink/55">ಮಾರಾಟ</dd>
              <dd className="mt-1 font-display text-2xl">Us</dd>
              <dd className="kn text-sm">ನಾವೇ</dd>
            </div>
          </dl>
        </Story>

        <Story
          id="hopper"
          kicker="01 — The hopper"
          kickerKn="01 — ಹಾಪರ್"
          title="Whole grain, then the stones."
          titleKn="ಮೊದಲು ಧಾನ್ಯ, ನಂತರ ಕಲ್ಲುಗಳು."
          copy="Wheat falls first. Jowar follows. We don't start with flour — we start with grain you could still hold in your hand."
          copyKn="ಮೊದಲು ಗೋಧಿ ಬೀಳುತ್ತದೆ. ನಂತರ ಜೋಳ. ನಾವು ಹಿಟ್ಟಿನಿಂದ ಶುರು ಮಾಡುವುದಿಲ್ಲ — ಕೈಯಲ್ಲಿ ಹಿಡಿಯಬಹುದಾದ ಧಾನ್ಯದಿಂದ ಶುರು ಮಾಡುತ್ತೇವೆ."
        />
        <Story
          id="stones"
          kicker="02 — The stones"
          kickerKn="02 — ಕಲ್ಲುಗಳು"
          title="Slow enough to stay fragrant."
          titleKn="ಸುವಾಸನೆ ಉಳಿಯುವಷ್ಟು ನಿಧಾನ."
          copy="Stone on stone, turned so the meal stays cool. That is the difference you smell when the sack opens."
          copyKn="ಕಲ್ಲಿನ ಮೇಲೆ ಕಲ್ಲು, ಹಿಟ್ಟು ತಂಪಾಗಿರುವಂತೆ ತಿರುಗಿಸಲಾಗುತ್ತದೆ. ಚೀಲ ತೆರೆದಾಗ ಮೂಗಿಗೆ ಬರುವ ವ್ಯತ್ಯಾಸ ಅದೇ."
        >
          <ul className="mt-6 flex flex-wrap gap-2 text-sm">
            {[
              ['Low heat', 'ಕಡಿಮೆ ಶಾಖ'],
              ['Full grain', 'ಪೂರ್ಣ ಧಾನ್ಯ'],
              ['Nothing added', 'ಏನೂ ಸೇರಿಸಿಲ್ಲ'],
            ].map(([en, kn]) => (
              <li key={en} className="chip bg-white/85 px-3 py-1.5 shadow-sm">
                <Bi en={en} kn={kn} knClassName="text-xs" />
              </li>
            ))}
          </ul>
        </Story>
        <Story
          id="chute"
          kicker="03 — The chute"
          kickerKn="03 — ಚ್ಯೂಟ್"
          title="What leaves the mill is what you open."
          titleKn="ಗಿರಣಿಯಿಂದ ಹೊರಬಂದದ್ದೇ ನೀವು ತೆರೆಯುವುದು."
          copy="Flour runs from the spout into the sack. No second factory. No blend to make the colour cheaper."
          copyKn="ಹಿಟ್ಟು ನಳಿಕೆಯಿಂದ ಚೀಲಕ್ಕೆ ಹರಿಯುತ್ತದೆ. ಎರಡನೇ ಕಾರ್ಖಾನೆ ಇಲ್ಲ. ಬಣ್ಣ ಅಗ್ಗ ಮಾಡಲು ಮಿಶ್ರಣ ಇಲ್ಲ."
        />
      </div>
      ) : (
        <section className="relative z-10 px-6 pb-8 pt-28">
          <div className="wrap">
            <p className="eyebrow">Manufacturers & sellers</p>
            <p className="kn mt-1 text-sm">ತಯಾರಕರು ಮತ್ತು ಮಾರಾಟಗಾರರು</p>
            <h1 className="display mt-3 text-5xl">Flour from our own stones.</h1>
            <p className="kn mt-2 text-2xl">ನಮ್ಮದೇ ಕಲ್ಲುಗಳಿಂದ ಹಿಟ್ಟು.</p>
            <Link to="/flours" className="btn btn-solid mt-6"><Bi en="Shop the products" kn="ಉತ್ಪನ್ನಗಳನ್ನು ಖರೀದಿಸಿ" /></Link>
          </div>
        </section>
      )}

      <section className="relative z-10 py-20 md:py-28">
        <div className="wrap">
          <p className="eyebrow">The shelf</p>
          <p className="kn mt-1 text-sm">ಕಪಾಟು</p>
          <div className="mt-3 flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="display text-5xl md:text-6xl">From the mill shelf.</h2>
              <p className="kn mt-2 text-3xl">ಗಿರಣಿಯ ಕಪಾಟಿನಿಂದ.</p>
            </div>
            <Link to="/flours" className="text-sm text-ink underline underline-offset-4">
              <Bi en="See weights and prices" kn="ತೂಕ ಮತ್ತು ಬೆಲೆ ನೋಡಿ" />
            </Link>
          </div>
          {loading ? (
            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {Array.from({ length: 4 }).map((_, index) => (
                <div key={index} className="h-72 animate-pulse rounded-[1.35rem] bg-paper" />
              ))}
            </div>
          ) : (
            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {shelf.map((product) => <ProductCard key={product.id} product={product} />)}
            </div>
          )}
        </div>
      </section>

      <section className="relative z-10 mx-3 rounded-[1.6rem] bg-paper py-16 md:mx-6 md:py-20">
        <div className="wrap">
          <p className="eyebrow">How a sack is made</p>
          <p className="kn mt-1 text-sm">ಚೀಲ ಹೇಗೆ ತಯಾರಾಗುತ್ತದೆ</p>
          <h2 className="display mt-3 text-5xl">From grain to door.</h2>
          <p className="kn mt-2 text-3xl">ಧಾನ್ಯದಿಂದ ಬಾಗಿಲವರೆಗೆ.</p>
          <ol className="mt-10 grid gap-8 md:grid-cols-4">
            {steps.map((step) => (
              <li key={step.n}>
                <p className="font-display text-3xl text-ink">{step.n}</p>
                <h3 className="mt-3 text-lg">{step.title}</h3>
                <p className="kn mt-1 text-base">{step.titleKn}</p>
                <p className="mt-2 text-sm leading-relaxed text-ink/70">{step.copy}</p>
                <p className="kn mt-1 text-sm leading-relaxed text-ink/70">{step.copyKn}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="relative z-10 mx-3 mt-6 rounded-[1.6rem] bg-ink py-16 text-cream md:mx-6 md:mt-8 md:py-20">
        <div className="wrap grid items-center gap-10 md:grid-cols-[1.2fr_0.8fr]">
          <div>
            <p className="eyebrow text-cream">Why it matters</p>
            <p className="kn mt-1 text-sm text-cream/80">ಇದು ಏಕೆ ಮುಖ್ಯ</p>
            <h2 className="display mt-3 text-5xl md:text-6xl">We are the mill and the shop.</h2>
            <p className="kn mt-3 text-3xl">ನಾವೇ ಗಿರಣಿ, ನಾವೇ ಅಂಗಡಿ.</p>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-cream/80">
              Shri Surabhi mills the flour and sells it. There is no trader repacking someone else's atta under our name. Kitchens order by the kilo. Shops writing for more than 50 kg can ask the mill desk.
            </p>
            <p className="kn mt-3 max-w-xl text-base leading-relaxed text-cream/80">
              ಶ್ರೀ ಸುರಭಿ ಹಿಟ್ಟನ್ನು ಬೀಸಿ ಮಾರುತ್ತದೆ. ನಮ್ಮ ಹೆಸರಿನಲ್ಲಿ ಬೇರೆಯವರ ಹಿಟ್ಟನ್ನು ಮತ್ತೆ ಪ್ಯಾಕ್ ಮಾಡುವ ವ್ಯಾಪಾರಿ ಇಲ್ಲ. ಮನೆಗಳು ಕೆಜಿಯಲ್ಲಿ ಆರ್ಡರ್ ಮಾಡುತ್ತವೆ. 50 ಕೆಜಿಗಿಂತ ಹೆಚ್ಚು ಬೇಕಾದ ಅಂಗಡಿಗಳು ಗಿರಣಿ ಕಚೇರಿಗೆ ಬರೆಯಬಹುದು.
            </p>
          </div>
          <div className="rounded-[1.35rem] bg-cream/10 p-6">
            <p className="text-sm uppercase tracking-[0.18em] text-cream">Wholesale</p>
            <p className="kn mt-1 text-sm text-cream/80">ಸಗಟು</p>
            <p className="mt-3 text-cream/85">Tell us the grain, the weight, and the city. We reply from the mill, not from a call centre.</p>
            <p className="kn mt-2 text-cream/85">ಧಾನ್ಯ, ತೂಕ ಮತ್ತು ಊರನ್ನು ತಿಳಿಸಿ. ಕರೆ ಕೇಂದ್ರದಿಂದಲ್ಲ, ಗಿರಣಿಯಿಂದಲೇ ಉತ್ತರ ಬರುತ್ತದೆ.</p>
            <Link to="/contact" className="btn btn-brass mt-6"><Bi en="Write to the mill" kn="ಗಿರಣಿಗೆ ಬರೆಯಿರಿ" /></Link>
          </div>
        </div>
      </section>

      <section className="relative z-10 py-20">
        <div className="wrap">
          <p className="eyebrow">In the kitchen</p>
          <p className="kn mt-1 text-sm">ಅಡುಗೆಮನೆಯಲ್ಲಿ</p>
          <h2 className="display mt-3 text-5xl">What each flour is for.</h2>
          <p className="kn mt-2 text-3xl">ಪ್ರತಿ ಹಿಟ್ಟು ಯಾವುದಕ್ಕೆ.</p>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {kitchens.map((item) => (
              <article key={item.title} className="panel p-6">
                <h3 className="font-display text-3xl">{item.title}</h3>
                <p className="kn mt-1 text-xl">{item.titleKn}</p>
                <p className="mt-3 text-sm leading-relaxed text-ink/70">{item.copy}</p>
                <p className="kn mt-2 text-sm leading-relaxed text-ink/70">{item.copyKn}</p>
                <p className="mt-5 text-xs uppercase tracking-[0.16em] text-ink">{item.flour}</p>
                <p className="kn mt-1 text-sm text-ink">{item.flourKn}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
