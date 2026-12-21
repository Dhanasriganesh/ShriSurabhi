import { useEffect, useRef } from 'react'
import { Link, NavLink, Outlet } from 'react-router-dom'
import Logo from '../ui/Logo'
import Bi from '../ui/Bi'
import { useAuth } from '../../context/AuthContext'
import { useCatalog } from '../../context/CatalogContext'
import { useToast } from '../../context/ToastContext'
import { friendlyError } from '../../lib/format'

const links = [
  { to: '/admin', label: 'Overview', labelKn: 'ಅವಲೋಕನ', end: true },
  { to: '/admin/flours', label: 'Products', labelKn: 'ಉತ್ಪನ್ನಗಳು' },
  { to: '/admin/orders', label: 'Orders', labelKn: 'ಆರ್ಡರ್‌ಗಳು' },
  { to: '/admin/customers', label: 'Customers', labelKn: 'ಗ್ರಾಹಕರು' },
  { to: '/admin/messages', label: 'Enquiries', labelKn: 'ವಿಚಾರಣೆಗಳು' },
  { to: '/admin/desk', label: 'Desk', labelKn: 'ಕಚೇರಿ' },
]

export default function AdminLayout() {
  const { profile, signOut } = useAuth()
  const { preview, firebaseReady, dbError, publishCatalogue } = useCatalog()
  const toast = useToast()
  const seeded = useRef(false)
  const publishRef = useRef(publishCatalogue)
  const toastRef = useRef(toast)
  publishRef.current = publishCatalogue
  toastRef.current = toast

  useEffect(() => {
    if (!firebaseReady || !preview || seeded.current) return undefined
    seeded.current = true
    publishRef.current()
      .then(() => toastRef.current('Starter catalogue saved to Firestore. / ಆರಂಭಿಕ ಕ್ಯಾಟಲಾಗ್ ಫೈರ್‌ಸ್ಟೋರ್‌ನಲ್ಲಿ ಉಳಿಸಲಾಗಿದೆ.'))
      .catch((error) => {
        seeded.current = false
        toastRef.current(friendlyError(error))
      })
    return undefined
  }, [firebaseReady, preview])

  return (
    <div className="admin-shell min-h-screen bg-[#fbf7f5] text-ink lg:grid lg:grid-cols-[220px_1fr]">
      <aside className="sticky top-0 z-30 bg-ink text-cream lg:flex lg:min-h-screen lg:flex-col">
        <div className="flex items-center justify-between gap-3 px-3 py-2.5 lg:block lg:px-4 lg:py-5">
          <Link to="/admin" className="flex items-center gap-2">
            <Logo light size="mark" />
            <span>
              <span className="block text-sm leading-tight">Mill desk</span>
              <span className="kn block text-[0.7rem] text-cream/75">ಗಿರಣಿ ಕಚೇರಿ</span>
            </span>
          </Link>
          <div className="flex items-center gap-2 lg:hidden">
            <Link to="/" className="rounded-full bg-cream/10 px-2.5 py-1 text-xs">Shop · ಅಂಗಡಿ</Link>
            <button type="button" className="rounded-full bg-cream/10 px-2.5 py-1 text-xs" onClick={signOut}>
              Out · ಹೊರಗೆ
            </button>
          </div>
        </div>
        {profile?.email ? <p className="hidden truncate px-4 text-xs text-cream/65 lg:block">{profile.email}</p> : null}
        <nav className="flex gap-1.5 overflow-x-auto px-3 pb-2.5 lg:mt-4 lg:block lg:space-y-1 lg:px-3 lg:pb-0" aria-label="Admin">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.end}
              className={({ isActive }) => `block shrink-0 rounded-full px-3 py-1.5 text-xs lg:rounded-2xl lg:px-3 lg:py-2 lg:text-sm ${isActive ? 'bg-cream text-ink' : 'bg-cream/10 text-cream/80 lg:bg-transparent'}`}
            >
              <span className="lg:hidden">
                {link.label}
                <span className="kn ml-1 text-[0.65rem] opacity-80">{link.labelKn}</span>
              </span>
              <span className="hidden lg:block">
                <Bi en={link.label} kn={link.labelKn} knClassName="text-xs" />
              </span>
            </NavLink>
          ))}
        </nav>
        <div className="mt-auto hidden px-4 py-5 lg:block">
          <Link to="/" className="mb-3 block text-sm text-cream/70 hover:text-cream">
            <Bi en="Back to shop" kn="ಅಂಗಡಿಗೆ ಹಿಂತಿರುಗಿ" knClassName="text-xs" />
          </Link>
          <button type="button" className="text-sm text-cream/70 hover:text-cream" onClick={signOut}>
            <Bi en="Sign out" kn="ಹೊರಬನ್ನಿ" />
          </button>
        </div>
      </aside>
      <div className="min-w-0">
        {!firebaseReady ? (
          <p className="bg-paper px-3 py-2 text-xs md:px-5 md:text-sm">
            Demo mode in this browser.
            <span className="kn mt-0.5 block">ಈ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ನಡೆಯುತ್ತಿದೆ.</span>
          </p>
        ) : null}
        {dbError ? <p className="bg-white px-3 py-2 text-xs md:px-5 md:text-sm">{dbError} <span className="kn block">ಫೈರ್‌ಸ್ಟೋರ್ ಇನ್ನೂ ಓದಲು ಸಿದ್ಧವಿಲ್ಲ.</span></p> : null}
        {firebaseReady && preview ? (
          <div className="flex flex-wrap items-center justify-between gap-2 bg-paper px-3 py-2 text-xs md:px-5 md:text-sm">
            <p>
              Starter catalogue is still live.
              <span className="kn mt-0.5 block">ಆರಂಭಿಕ ಕ್ಯಾಟಲಾಗ್ ಇನ್ನೂ ಚಾಲ್ತಿಯಲ್ಲಿದೆ.</span>
            </p>
            <button
              type="button"
              className="btn btn-solid !min-h-0 px-3 py-1.5 text-xs"
              onClick={() => publishCatalogue().then(() => toast('Catalogue published. / ಕ್ಯಾಟಲಾಗ್ ಪ್ರಕಟಿಸಲಾಗಿದೆ.')).catch((error) => toast(friendlyError(error)))}
            >
              <Bi en="Publish" kn="ಪ್ರಕಟಿಸಿ" knClassName="text-xs" />
            </button>
          </div>
        ) : null}
        <div className="px-3 py-4 md:px-5 md:py-5">
          <Outlet />
        </div>
      </div>
    </div>
  )
}
