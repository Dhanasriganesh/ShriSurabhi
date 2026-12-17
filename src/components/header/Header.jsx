import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { useCart } from '../../context/CartContext'
import Logo from '../ui/Logo'

const links = [
  { to: '/flours', label: 'Flours' },
  { to: '/mill', label: 'The Mill' },
  { to: '/contact', label: 'Contact' },
]

function Item({ to, label, onClick }) {
  return (
    <NavLink
      to={to}
      onClick={onClick}
      className={({ isActive }) => `text-sm tracking-wide ${isActive ? 'text-brass-deep' : 'text-ink/75 hover:text-ink'}`}
    >
      {label}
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
    <header className="fixed inset-x-0 top-0 z-40 border-b border-line/80 bg-cream/85 backdrop-blur-md">
      <div className="wrap flex h-[4.25rem] items-center justify-between gap-4">
        <Link to="/" aria-label="Shri Surabhi Flours, home">
          <Logo />
        </Link>
        <nav className="hidden items-center gap-7 md:flex" aria-label="Primary">
          {links.map((link) => <Item key={link.to} {...link} />)}
        </nav>
        <div className="flex items-center gap-4">
          {!loading && isAdmin ? (
            <Link to="/admin" className="hidden text-sm text-brass-deep md:inline">Admin</Link>
          ) : null}
          {!loading ? (
            <Link to={profile ? '/account' : '/login'} className="hidden text-sm text-ink/80 hover:text-ink md:inline">
              {profile ? profile.name.split(' ')[0] : 'Sign in'}
            </Link>
          ) : null}
          <Link to="/cart" className="relative text-sm text-ink" aria-label={`Cart, ${count} items`}>
            Cart
            {count > 0 ? (
              <span key={count} className="pop absolute -right-3 -top-2 grid h-5 min-w-5 place-items-center bg-ink px-1 text-[10px] text-cream">
                {count}
              </span>
            ) : null}
          </Link>
          <button
            type="button"
            className="text-sm md:hidden"
            aria-expanded={open}
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? 'Close' : 'Menu'}
          </button>
        </div>
      </div>
      {open ? (
        <div className="border-t border-line bg-cream md:hidden">
          <nav className="wrap flex flex-col gap-4 py-5" aria-label="Mobile">
            {links.map((link) => <Item key={link.to} {...link} onClick={() => setOpen(false)} />)}
            <Link to={profile ? '/account' : '/login'} className="text-sm" onClick={() => setOpen(false)}>
              {profile ? 'Your account' : 'Sign in'}
            </Link>
            {isAdmin ? <Link to="/admin" className="text-sm text-brass-deep" onClick={() => setOpen(false)}>Admin</Link> : null}
          </nav>
        </div>
      ) : null}
    </header>
  )
}
