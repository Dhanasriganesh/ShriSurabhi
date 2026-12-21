export default function AdminHead({ title, titleKn, lede, ledeKn, action }) {
  return (
    <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
      <div>
        <h1 className="font-display text-2xl leading-tight md:text-[1.85rem]">{title}</h1>
        <p className="kn text-sm text-ink/75">{titleKn}</p>
        {lede ? <p className="mt-1 hidden max-w-xl text-sm text-ink/55 md:block">{lede}</p> : null}
        {ledeKn ? <p className="kn hidden max-w-xl text-xs text-ink/55 md:block">{ledeKn}</p> : null}
      </div>
      {action || null}
    </div>
  )
}
