export default function PageHeader({ eyebrow, title, lede }) {
  return (
    <header className="pb-8 pt-28 md:pt-32">
      <div className="wrap">
        {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
        <h1 className="display mt-3 max-w-3xl text-5xl text-ink md:text-6xl">{title}</h1>
        {lede ? <p className="mt-4 max-w-xl text-lg text-ink/70">{lede}</p> : null}
      </div>
    </header>
  )
}
