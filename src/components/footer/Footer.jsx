import { Link } from 'react-router-dom'
import { useSettings } from '../../context/SettingsContext'
import { telHref, waHref } from '../../lib/format'
import Logo from '../ui/Logo'

export default function Footer() {
  const { settings } = useSettings()
  const year = new Date().getFullYear()

  return (
    <footer className="relative z-10 mt-16 border-t border-line bg-ink text-cream">
      <div className="wrap grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Logo light />
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-cream/70">
            {settings.note || 'Stone-ground flours, milled and sold by Shri Surabhi.'}
          </p>
        </div>
        <div>
          <p className="eyebrow text-brass">Visit</p>
          <ul className="mt-4 space-y-2 text-sm text-cream/80">
            <li><Link to="/flours" className="hover:text-cream">Shop flours</Link></li>
            <li><Link to="/mill" className="hover:text-cream">The mill</Link></li>
            <li><Link to="/contact" className="hover:text-cream">Write to us</Link></li>
            <li><Link to="/account" className="hover:text-cream">Your orders</Link></li>
          </ul>
        </div>
        <div>
          <p className="eyebrow text-brass">Mill desk</p>
          <ul className="mt-4 space-y-2 text-sm text-cream/80">
            {settings.hours ? <li>{settings.hours}</li> : null}
            {settings.address ? <li>{settings.address}</li> : null}
            {settings.phone ? <li><a href={telHref(settings.phone)} className="hover:text-cream">{settings.phone}</a></li> : null}
            {settings.phone ? <li><a href={waHref(settings.phone)} className="hover:text-cream">WhatsApp the mill</a></li> : null}
            {settings.email ? <li><a href={`mailto:${settings.email}`} className="hover:text-cream">{settings.email}</a></li> : null}
            {!settings.phone && !settings.email && !settings.address ? (
              <li>Phone, email and dispatch address are set from the admin desk.</li>
            ) : null}
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="wrap flex flex-col gap-2 py-5 text-xs tracking-wide text-cream/50 sm:flex-row sm:justify-between">
          <p>© {year} Shri Surabhi Flours. Manufacturers and sellers.</p>
          <p>Wheat, jowar, ragi, bajra and the grains between.</p>
        </div>
      </div>
    </footer>
  )
}
