import { NavLink } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { useCart } from '../../context/CartContext'

const tabs = [
  { to: '/', label: 'Home', labelKn: 'ಮುಖಪುಟ', end: true },
  { to: '/flours', label: 'Shop', labelKn: 'ಅಂಗಡಿ' },
  { to: '/cart', label: 'Cart', labelKn: 'ಬುಟ್ಟಿ' },
  { to: '/account', label: 'Account', labelKn: 'ಖಾತೆ', account: true },
]

export default function MobileNav() {
  const { profile } = useAuth()
  const { count } = useCart()

  return (
    <nav
      className="fixed inset-x-3 bottom-[calc(0.65rem+env(safe-area-inset-bottom))] z-40 rounded-[1.6rem] bg-white/95 shadow-[0_16px_40px_rgba(133,14,6,0.14)] backdrop-blur-md md:hidden"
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
              className={({ isActive }) => `relative flex min-h-12 flex-col items-center justify-center rounded-[1.2rem] px-1 py-2 text-center ${isActive ? 'bg-ink text-cream' : 'text-ink/55'}`}
            >
              <span className="text-[0.72rem] font-medium tracking-wide">{tab.label}</span>
              <span className="kn text-[0.68rem]">{tab.labelKn}</span>
              {tab.to === '/cart' && count > 0 ? (
                <span className="absolute right-[14%] top-1 grid h-4 min-w-4 place-items-center rounded-full bg-cream px-1 text-[10px] text-ink">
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
