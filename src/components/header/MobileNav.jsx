import { NavLink } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { useCart } from '../../context/CartContext'

const tabs = [
  { to: '/', label: 'Home', labelKn: 'ಮುಖಪುಟ', end: true, icon: '⌂' },
  { to: '/flours', label: 'Shop', labelKn: 'ಅಂಗಡಿ', icon: '▦' },
  { to: '/cart', label: 'Cart', labelKn: 'ಬುಟ್ಟಿ', icon: '▢' },
  { to: '/account', label: 'Account', labelKn: 'ಖಾತೆ', account: true, icon: '○' },
]

export default function MobileNav() {
  const { profile } = useAuth()
  const { count } = useCart()

  return (
    <nav
      className="fixed inset-x-3 bottom-[calc(0.45rem+env(safe-area-inset-bottom))] z-40 rounded-[1.05rem] border border-white/70 bg-white/90 shadow-[0_12px_28px_rgba(42,22,18,0.12)] backdrop-blur-md md:hidden"
      aria-label="Mobile"
    >
      <div className="grid grid-cols-4 px-1 py-1">
        {tabs.map((tab) => {
          const to = tab.account && !profile ? '/login' : tab.to
          return (
            <NavLink
              key={tab.to}
              to={to}
              end={tab.end}
              className={({ isActive }) => `relative flex min-h-11 flex-col items-center justify-center rounded-[0.85rem] px-1 py-1.5 text-center ${isActive ? 'bg-ink text-cream' : 'text-ink/55'}`}
            >
              <span className="text-[0.78rem] leading-none" aria-hidden="true">{tab.icon}</span>
              <span className="mt-0.5 text-[0.62rem] font-semibold tracking-wide">{tab.label}</span>
              <span className="kn text-[0.58rem] leading-tight">{tab.labelKn}</span>
              {tab.to === '/cart' && count > 0 ? (
                <span className="absolute right-[16%] top-0.5 grid h-3.5 min-w-3.5 place-items-center rounded-full bg-cream px-1 text-[9px] text-ink">
                  {count}
                </span>
              ) : null}
            </NavLink>
          )
        })}
      </div>
    </nav>
  )
}
