import Logo from './Logo'

export default function Boot({ full = false }) {
  return (
    <div className={`grid place-items-center px-6 ${full ? 'min-h-screen' : 'min-h-[50vh] py-24'}`}>
      <div className="text-center">
        <div className="flex justify-center">
          <Logo size="hero" />
        </div>
        <p className="display mt-6 text-3xl md:text-4xl">The mill is opening.</p>
        <p className="kn mt-2 text-lg md:text-xl">ಗಿರಣಿ ತೆರೆಯುತ್ತಿದೆ.</p>
      </div>
    </div>
  )
}
