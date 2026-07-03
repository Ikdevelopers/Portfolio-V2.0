import { useRef } from 'react'
import { useLocation } from 'react-router-dom'
import { useGSAP } from '@gsap/react'
import { ScrollTrigger } from '../../lib/gsap'
import Navbar from './Navbar'
import Footer from './Footer'

function Layout({ children }) {
  const location = useLocation()
  const mainRef = useRef(null)

  // Refresh ScrollTrigger measurements whenever the route changes,
  // since page height/content differs per route.
  useGSAP(() => {
    ScrollTrigger.refresh()
    window.scrollTo(0, 0)
  }, [location.pathname])

  return (
    <div className="relative flex min-h-screen flex-col bg-bg text-fg">
      <Navbar />

      <main ref={mainRef} className="flex-1 pt-24 md:pt-28">
        {children}
      </main>

      <Footer />
    </div>
  )
}

export default Layout