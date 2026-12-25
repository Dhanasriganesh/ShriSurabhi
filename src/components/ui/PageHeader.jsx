export default function PageHeader({ eyebrow, eyebrowKn, title, titleKn, lede, ledeKn }) {
  return (
    <header className="pb-3 pt-[calc(3.9rem+env(safe-area-inset-top))] md:pb-8 md:pt-36">
      <div className="wrap">
        {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
        {eyebrowKn ? <p className="kn mt-0.5 text-xs text-ink/70 md:text-sm">{eyebrowKn}</p> : null}
        <h1 className="display mt-1.5 max-w-3xl text-[1.85rem] text-ink md:mt-3 md:text-6xl">{title}</h1>
        {titleKn ? <p className="kn mt-1 max-w-3xl text-base text-ink md:mt-3 md:text-3xl">{titleKn}</p> : null}
        {lede ? <p className="mt-4 hidden max-w-xl text-lg text-ink/70 md:block">{lede}</p> : null}
        {ledeKn ? <p className="kn mt-2 hidden max-w-xl text-base text-ink/70 md:block">{ledeKn}</p> : null}
      </div>
    </header>
  )
}
