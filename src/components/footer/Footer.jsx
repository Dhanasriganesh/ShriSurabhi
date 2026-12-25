import { Link } from 'react-router-dom'
import { useSettings } from '../../context/SettingsContext'
import { telHref, waHref } from '../../lib/format'
import Logo from '../ui/Logo'
import Bi from '../ui/Bi'

export default function Footer() {
  const { settings } = useSettings()
  const year = new Date().getFullYear()

  return (
    <footer className="relative z-10 mt-8 px-3 pb-[calc(4.8rem+env(safe-area-inset-bottom))] md:mt-16 md:px-4 md:pb-4">
      <div className="overflow-hidden rounded-[1.05rem] bg-ink text-cream shadow-[0_14px_30px_rgba(122,18,12,0.14)] md:rounded-[1.2rem]">
        <div className="wrap py-5 md:hidden">
          <Logo light size="footer" />
          <p className="kn mt-2 text-xs text-cream">ಶ್ರೀ ಸುರಭಿ ಭರವಸೆಯ ಪ್ರತೀಕ</p>
          <div className="mt-3 flex flex-wrap gap-1.5 text-[0.72rem] text-cream/90">
            <Link to="/mill" className="rounded-full bg-cream/10 px-2.5 py-1">Mill · ಗಿರಣಿ</Link>
            <Link to="/contact" className="rounded-full bg-cream/10 px-2.5 py-1">Contact · ಸಂಪರ್ಕ</Link>
            {settings.phone ? <a href={telHref(settings.phone)} className="rounded-full bg-cream/10 px-2.5 py-1">{settings.phone}</a> : null}
            {settings.phone ? <a href={waHref(settings.phone)} className="rounded-full bg-cream/10 px-2.5 py-1">WhatsApp</a> : null}
          </div>
          <p className="mt-4 text-[0.68rem] text-cream/60">© {year} Shri Surabhi Products</p>
        </div>

        <div className="hidden md:block">
          <div className="wrap grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1fr]">
            <div>
              <Logo light size="footer" />
              <p className="mt-5 max-w-sm text-sm leading-relaxed text-cream/80">
                {settings.note || 'Stone-ground flours, milled and sold by Shri Surabhi.'}
              </p>
              <p className="kn mt-2 max-w-sm text-sm leading-relaxed text-cream/80">
                {settings.noteKn || 'ಕಲ್ಲಿನಲ್ಲಿ ಬೀಸಿದ ಹಿಟ್ಟು, ಶ್ರೀ ಸುರಭಿಯಿಂದಲೇ ತಯಾರು ಮತ್ತು ಮಾರಾಟ.'}
              </p>
              <p className="kn mt-4 text-sm text-cream">ಶ್ರೀ ಸುರಭಿ ಭರವಸೆಯ ಪ್ರತೀಕ</p>
            </div>
            <div>
              <p className="eyebrow text-cream">Visit</p>
              <p className="kn mt-1 text-sm text-cream/80">ಭೇಟಿ</p>
              <ul className="mt-4 space-y-3 text-sm text-cream/85">
                <li><Link to="/flours" className="hover:text-cream"><Bi en="Shop products" kn="ಉತ್ಪನ್ನಗಳನ್ನು ನೋಡಿ" /></Link></li>
                <li><Link to="/mill" className="hover:text-cream"><Bi en="The mill" kn="ಗಿರಣಿ" /></Link></li>
                <li><Link to="/contact" className="hover:text-cream"><Bi en="Write to us" kn="ನಮಗೆ ಬರೆಯಿರಿ" /></Link></li>
                <li><Link to="/account" className="hover:text-cream"><Bi en="Your orders" kn="ನಿಮ್ಮ ಆರ್ಡರ್‌ಗಳು" /></Link></li>
              </ul>
            </div>
            <div>
              <p className="eyebrow text-cream">Mill desk</p>
              <p className="kn mt-1 text-sm text-cream/80">ಗಿರಣಿ ಕಚೇರಿ</p>
              <ul className="mt-4 space-y-2 text-sm text-cream/85">
                {settings.hours ? <li>{settings.hours}</li> : null}
                {settings.hoursKn ? <li className="kn">{settings.hoursKn}</li> : null}
                {settings.address ? <li>{settings.address}</li> : null}
                {settings.phone ? <li><a href={telHref(settings.phone)} className="hover:text-cream">{settings.phone}</a></li> : null}
                {settings.phone ? <li><a href={waHref(settings.phone)} className="hover:text-cream"><Bi en="WhatsApp the mill" kn="ಗಿರಣಿಗೆ ವಾಟ್ಸ್‌ಆಪ್" /></a></li> : null}
                {settings.email ? <li><a href={`mailto:${settings.email}`} className="hover:text-cream">{settings.email}</a></li> : null}
                {!settings.phone && !settings.email && !settings.address ? (
                  <li>
                    <Bi
                      en="Phone, email and dispatch address are set from the admin desk."
                      kn="ಫೋನ್, ಇಮೇಲ್ ಮತ್ತು ವಿಳಾಸವನ್ನು ನಿರ್ವಾಹಕ ಕಚೇರಿಯಿಂದ ಹೊಂದಿಸಲಾಗುತ್ತದೆ."
                    />
                  </li>
                ) : null}
              </ul>
            </div>
          </div>
          <div className="border-t border-cream/15">
            <div className="wrap flex flex-col gap-2 py-5 text-xs tracking-wide text-cream/70 sm:flex-row sm:justify-between">
              <p>© {year} Shri Surabhi Products. Manufacturers and sellers.</p>
              <p className="kn">© {year} ಶ್ರೀ ಸುರಭಿ ಪ್ರೋಡಕ್ಟ್ಸ್. ತಯಾರಕರು ಮತ್ತು ಮಾರಾಟಗಾರರು.</p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
