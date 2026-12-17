import { useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import Header from '../header/Header'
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
      <a href="#main" className="skip">Skip to content</a>
      {!admin ? <Header /> : null}
      <main id="main" className="flex-1">
        <Routers />
      </main>
      {!admin ? <Footer /> : null}
    </div>
  )
}
