import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { useCart } from '../../context/CartContext'
import Logo from '../ui/Logo'
import Bi from '../ui/Bi'

const links = [
  { to: '/flours', label: 'Products', labelKn: 'ಉತ್ಪನ್ನಗಳು' },
  { to: '/mill', label: 'The Mill', labelKn: 'ಗಿರಣಿ' },
  { to: '/contact', label: 'Contact', labelKn: 'ಸಂಪರ್ಕ' },
]

function Item({ to, label, labelKn, onClick }) {
  return (
    <NavLink
      to={to}
      onClick={onClick}
      className={({ isActive }) => `rounded-full px-3 py-2 text-sm tracking-wide ${isActive ? 'bg-ink text-cream' : 'text-ink/75 hover:bg-paper hover:text-ink'}`}
    >
      <Bi en={label} kn={labelKn} knClassName="text-xs" />
    </NavLink>
  )
}

export default function Header() {
  const { profile, isAdmin, loading } = useAuth()
  const { count } = useCart()
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => {
    setOpen(false)
  }, [pathname])

  useEffect(() => {
    if (!open) return undefined
    const onKey = (event) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header className="fixed inset-x-0 top-0 z-40 px-3 pt-[calc(0.55rem+env(safe-area-inset-top))] md:px-4 md:pt-3">
      <div className="rounded-[1.4rem] bg-white/90 shadow-[0_12px_32px_rgba(133,14,6,0.08)] backdrop-blur-md md:rounded-[1.6rem] md:bg-white/90 md:shadow-[0_14px_36px_rgba(133,14,6,0.08)]">
        <div className="flex h-14 items-center justify-between px-3 md:hidden">
          <Link to="/" aria-label="Shri Surabhi Products, home">
            <Logo />
          </Link>
          <div className="flex items-center gap-2">
            <Link to="/contact" className="rounded-full px-2 py-1 text-xs text-ink/70">
              <Bi en="Contact" kn="ಸಂಪರ್ಕ" knClassName="text-[0.65rem]" />
            </Link>
            <button
              type="button"
              className="grid h-10 w-10 place-items-center rounded-full bg-paper text-ink"
              aria-expanded={open}
              aria-label={open ? 'Close menu' : 'Open menu'}
              onClick={() => setOpen((value) => !value)}
            >
              <span className="flex w-5 flex-col gap-1.5" aria-hidden="true">
                <span className={`block h-px bg-ink transition ${open ? 'translate-y-[3.5px] rotate-45' : ''}`} />
                <span className={`block h-px bg-ink transition ${open ? '-translate-y-[3.5px] -rotate-45' : ''}`} />
              </span>
            </button>
          </div>
        </div>

        <div className="wrap hidden min-h-[5.5rem] items-center justify-between gap-4 py-2 md:flex">
          <Link to="/" aria-label="Shri Surabhi Products, home">
            <Logo />
          </Link>
          <nav className="flex items-center gap-1 rounded-full bg-paper p-1" aria-label="Primary">
            {links.map((link) => <Item key={link.to} {...link} />)}
          </nav>
          <div className="flex items-center gap-2">
            {!loading && isAdmin ? (
              <Link to="/admin" className="rounded-full px-3 py-2 text-sm text-ink">
                <Bi en="Admin" kn="ನಿರ್ವಾಹಕ" knClassName="text-xs" />
              </Link>
            ) : null}
            {!loading ? (
              <Link to={profile ? '/account' : '/login'} className="rounded-full px-3 py-2 text-sm text-ink/80 hover:bg-paper hover:text-ink">
                {profile ? (profile.name || profile.email || 'Account').split(' ')[0] : <Bi en="Sign in" kn="ಪ್ರವೇಶ" knClassName="text-xs" />}
              </Link>
            ) : null}
            <Link to="/cart" className="relative rounded-full bg-ink px-4 py-2 text-sm text-cream" aria-label={`Cart, ${count} items`}>
              <Bi en="Cart" kn="ಬುಟ್ಟಿ" knClassName="text-xs" />
              {count > 0 ? (
                <span key={count} className="pop absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-cream px-1 text-[10px] text-ink">
                  {count}
                </span>
              ) : null}
            </Link>
          </div>
        </div>

        {open ? (
          <div className="border-t border-line/70 md:hidden">
            <nav className="flex flex-col gap-2 px-3 py-3" aria-label="More">
              <Link to="/flours" className="rounded-2xl bg-paper px-3 py-3 text-sm" onClick={() => setOpen(false)}>
                <Bi en="Products" kn="ಉತ್ಪನ್ನಗಳು" />
              </Link>
              <Link to="/mill" className="rounded-2xl bg-paper px-3 py-3 text-sm" onClick={() => setOpen(false)}>
                <Bi en="The mill" kn="ಗಿರಣಿ" />
              </Link>
              <Link to="/contact" className="rounded-2xl bg-paper px-3 py-3 text-sm" onClick={() => setOpen(false)}>
                <Bi en="Contact" kn="ಸಂಪರ್ಕ" />
              </Link>
              <Link to={profile ? '/account' : '/login'} className="rounded-2xl bg-paper px-3 py-3 text-sm" onClick={() => setOpen(false)}>
                {profile ? <Bi en="Account" kn="ಖಾತೆ" /> : <Bi en="Sign in" kn="ಪ್ರವೇಶ" />}
              </Link>
              {isAdmin ? (
                <Link to="/admin" className="rounded-2xl bg-paper px-3 py-3 text-sm" onClick={() => setOpen(false)}>
                  <Bi en="Admin" kn="ನಿರ್ವಾಹಕ" />
                </Link>
              ) : null}
            </nav>
          </div>
        ) : null}
      </div>
    </header>
  )
}
