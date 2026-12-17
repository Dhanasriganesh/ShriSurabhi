import { useEffect, useRef } from 'react'
import { NavLink, Outlet } from 'react-router-dom'
import Logo from '../ui/Logo'
import { useAuth } from '../../context/AuthContext'
import { useCatalog } from '../../context/CatalogContext'
import { useToast } from '../../context/ToastContext'
import { friendlyError } from '../../lib/format'

const links = [
  { to: '/admin', label: 'Overview', end: true },
  { to: '/admin/flours', label: 'Flours' },
  { to: '/admin/orders', label: 'Orders' },
  { to: '/admin/customers', label: 'Customers' },
  { to: '/admin/messages', label: 'Enquiries' },
  { to: '/admin/desk', label: 'Mill desk' },
]

export default function AdminLayout() {
  const { signOut } = useAuth()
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
      .then(() => toastRef.current('Starter catalogue saved to Firestore.'))
      .catch((error) => {
        seeded.current = false
        toastRef.current(friendlyError(error))
      })
    return undefined
  }, [firebaseReady, preview])

  return (
    <div className="min-h-screen bg-paper text-ink md:grid md:grid-cols-[240px_1fr]">
      <aside className="bg-ink text-cream md:min-h-screen">
        <div className="px-5 py-6">
          <Logo light />
          <p className="mt-3 text-xs uppercase tracking-[0.18em] text-brass">Mill desk</p>
        </div>
        <nav className="flex gap-1 overflow-x-auto px-3 pb-4 md:block md:space-y-1 md:px-3" aria-label="Admin">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.end}
              className={({ isActive }) => `block whitespace-nowrap px-3 py-2 text-sm ${isActive ? 'bg-white/10 text-cream' : 'text-cream/70 hover:text-cream'}`}
            >
              {link.label}
            </NavLink>
          ))}
        </nav>
        <div className="hidden px-5 py-6 md:block">
          <button type="button" className="text-sm text-cream/60 hover:text-cream" onClick={signOut}>Sign out</button>
        </div>
      </aside>
      <div>
        {!firebaseReady ? (
          <p className="bg-[#ead7b0] px-5 py-3 text-sm">
            Running in this browser. Add your Firebase keys to <span className="font-medium">.env</span> and restart, then publish <span className="font-medium">firestore.rules</span>.
          </p>
        ) : null}
        {dbError ? <p className="bg-[#f0d2c8] px-5 py-3 text-sm">{dbError}</p> : null}
        {firebaseReady && preview ? (
          <div className="flex flex-wrap items-center justify-between gap-3 bg-[#ead7b0] px-5 py-3 text-sm">
            <p>The shop is still on the starter catalogue.</p>
            <button
              type="button"
              className="btn btn-solid !min-h-0 px-3 py-2 text-sm"
              onClick={() => publishCatalogue().then(() => toast('Catalogue published.')).catch((error) => toast(friendlyError(error)))}
            >
              Publish to Firestore
            </button>
          </div>
        ) : null}
        <div className="px-5 py-6 md:px-8 md:py-8">
          <Outlet />
        </div>
      </div>
    </div>
  )
}
