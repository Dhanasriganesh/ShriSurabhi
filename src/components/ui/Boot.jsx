export default function Boot({ full = false }) {
  return (
    <div className={`grid place-items-center px-6 ${full ? 'min-h-screen' : 'min-h-[50vh] py-24'}`}>
      <div className="text-center">
        <p className="eyebrow">Shri Surabhi</p>
        <p className="display mt-3 text-4xl">The mill is opening.</p>
      </div>
    </div>
  )
}
