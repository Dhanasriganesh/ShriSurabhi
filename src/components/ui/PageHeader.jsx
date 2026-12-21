export default function PageHeader({ eyebrow, eyebrowKn, title, titleKn, lede, ledeKn }) {
  return (
    <header className="pb-5 pt-24 md:pb-8 md:pt-40">
      <div className="wrap">
        {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
        {eyebrowKn ? <p className="kn mt-1 text-sm text-ink/75">{eyebrowKn}</p> : null}
        <h1 className="display mt-2 max-w-3xl text-[2.15rem] text-ink md:mt-3 md:text-6xl">{title}</h1>
        {titleKn ? <p className="kn mt-2 max-w-3xl text-xl text-ink md:mt-3 md:text-3xl">{titleKn}</p> : null}
        {lede ? <p className="mt-4 hidden max-w-xl text-lg text-ink/70 md:block">{lede}</p> : null}
        {ledeKn ? <p className="kn mt-2 hidden max-w-xl text-base text-ink/70 md:block">{ledeKn}</p> : null}
      </div>
    </header>
  )
}
