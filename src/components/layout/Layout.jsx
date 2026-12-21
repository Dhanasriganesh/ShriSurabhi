import { useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import Header from '../header/Header'
import MobileNav from '../header/MobileNav'
import Footer from '../footer/Footer'
import Routers from '../routers/Routers'

export default function Layout() {
  const { pathname } = useLocation()
  const admin = pathname.startsWith('/admin')

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return (
    <div className="flex min-h-screen flex-col">
      <a href="#main" className="skip">Skip to content · ವಿಷಯಕ್ಕೆ ಹೋಗಿ</a>
      {!admin ? <Header /> : null}
      <main id="main" className={`flex-1 ${admin ? '' : 'pb-[calc(5.4rem+env(safe-area-inset-bottom))] md:pb-0'}`}>
        <Routers />
      </main>
      {!admin ? <Footer /> : null}
      {!admin ? <MobileNav /> : null}
    </div>
  )
}
