import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { useGSAP } from '@gsap/react'
import { gsap } from '../../lib/gsap'
// import { useLocation } from 'react-router-dom'

const NAV_LINKS = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Work', path: '/Work' },
  { label: 'Contact', path: '/contact' }
]

// Sliding two-line hover effect (name -> duplicate slides up on hover)
function HoverLink({ to, children, onClick }) {
  const wrapRef = useRef(null)

  useGSAP(() => {
    const el = wrapRef.current
    const top = el.querySelector('.line-top')
    const bottom = el.querySelector('.line-bottom')

    const tl = gsap.timeline({ paused: true })
    tl.to(top, { yPercent: -100, duration: 0.4, ease: 'power3.inOut' }, 0)
      .to(bottom, { yPercent: -100, duration: 0.4, ease: 'power3.inOut' }, 0)

    const enter = () => tl.play()
    const leave = () => tl.reverse()

    el.addEventListener('mouseenter', enter)
    el.addEventListener('mouseleave', leave)

    return () => {
      el.removeEventListener('mouseenter', enter)
      el.removeEventListener('mouseleave', leave)
    }
  }, [])

  return (
    <Link to={to} onClick={onClick} ref={wrapRef} className="link-hover-mask h-[1.2em] text-sm">
      <span className="line-top block leading-[1.2em]">{children}</span>
      <span className="line-bottom absolute left-0 top-0 block leading-[1.2em] text-accent">
        {children}
      </span>
    </Link>
  )
}

// Magnetic hover CTA button
function MagneticButton({ children, to }) {
  const btnRef = useRef(null)

  useGSAP(() => {
    const el = btnRef.current

    const handleMove = (e) => {
      const rect = el.getBoundingClientRect()
      const x = e.clientX - rect.left - rect.width / 2
      const y = e.clientY - rect.top - rect.height / 2
      gsap.to(el, { x: x * 0.35, y: y * 0.5, duration: 0.4, ease: 'power2.out' })
    }

    const handleLeave = () => {
      gsap.to(el, { x: 0, y: 0, duration: 0.5, ease: 'elastic.out(1, 0.4)' })
    }

    el.addEventListener('mousemove', handleMove)
    el.addEventListener('mouseleave', handleLeave)

    return () => {
      el.removeEventListener('mousemove', handleMove)
      el.removeEventListener('mouseleave', handleLeave)
    }
  }, [])

  return (
    <Link
      to={to}
      ref={btnRef}
      className="hidden md:inline-flex items-center rounded-full bg-fg px-6 py-3 text-sm font-medium text-bg transition-colors hover:bg-accent"
    >
      {children}
    </Link>
  )
}

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const navRef = useRef(null)
  const mobileMenuRef = useRef(null)
  // const location = useLocation()

  // Entrance animation on mount — cinematic staggered reveal
  useGSAP(() => {
    const items = navRef.current.querySelectorAll('.nav-reveal')

    gsap.set(items, { yPercent: -120, opacity: 0 })
    gsap.to(items, {
      yPercent: 0,
      opacity: 1,
      duration: 0.9,
      ease: 'power4.out',
      stagger: 0.08,
      delay: 0.2,
    })
  }, [])

  // Mobile menu open/close animation
  useGSAP(() => {
    const el = mobileMenuRef.current
    if (!el) return

    if (menuOpen) {
      gsap.set(el, { display: 'flex' })
      gsap.fromTo(
        el,
        { clipPath: 'inset(0% 0% 100% 0%)' },
        { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.7, ease: 'power4.inOut' }
      )
      gsap.fromTo(
        el.querySelectorAll('.mobile-link'),
        { yPercent: 100, opacity: 0 },
        { yPercent: 0, opacity: 1, duration: 0.6, stagger: 0.06, delay: 0.25, ease: 'power3.out' }
      )
    } else {
      gsap.to(el, {
        clipPath: 'inset(0% 0% 100% 0%)',
        duration: 0.6,
        ease: 'power4.inOut',
        onComplete: () => gsap.set(el, { display: 'none' }),
      })
    }
  }, [menuOpen])

  return (
    <header
      ref={navRef}
      className="fixed top-0 left-0 z-50 flex w-full items-center justify-between overflow-hidden px-6 py-6 md:px-12"
    >
      <Link to="/" className="nav-reveal text-lg font-semibold tracking-tight">
        Ikrama Sattar
      </Link>

      {/* Desktop nav — pill with glass + radial gradient border */}
      <div className="nav-reveal relative hidden md:block">
        {/* Gradient border wrapper */}
        <div
          className="rounded-2xl p-[1px]"
          style={{
            background: 'radial-gradient(ellipse at top center, var(--color-accent) 0%, #2a2a2a 60%)',
          }}
        >
          {/* Glass pill */}
          <nav
            className="flex items-center gap-8 rounded-2xl px-8 py-3"
            style={{
              background: 'rgba(10,10,10,0.85)',
              backdropFilter: 'blur(12px)',
              WebkitBackdropFilter: 'blur(12px)',
            }}
          >
            {NAV_LINKS.map((link) => (
              <div className="relative" key={link.path}>
                <HoverLink to={link.path}>{link.label}</HoverLink>
              </div>
            ))}
          </nav>
        </div>
      </div>

      <div className="nav-reveal">
        <MagneticButton to="/contact">Let's Talk</MagneticButton>
      </div>

      {/* Mobile menu toggle */}
      <button
        className="nav-reveal z-50 flex h-8 w-8 flex-col items-center justify-center gap-1.5 md:hidden"
        onClick={() => setMenuOpen((prev) => !prev)}
        aria-label="Toggle menu"
      >
        <span
          className={`h-[1.5px] w-6 bg-fg transition-transform duration-300 ${menuOpen ? 'translate-y-[3.5px] rotate-45' : ''
            }`}
        />
        <span
          className={`h-[1.5px] w-6 bg-fg transition-transform duration-300 ${menuOpen ? '-translate-y-[3.5px] -rotate-45' : ''
            }`}
        />
      </button>

      {/* Fullscreen mobile menu */}
      <div
        ref={mobileMenuRef}
        className="fixed inset-0 hidden flex-col items-center justify-center gap-8 bg-bg md:hidden"
        style={{ display: 'none' }}
      >
        {NAV_LINKS.map((link) => (
          <div className="mobile-link overflow-hidden" key={link.path}>
            <Link
              to={link.path}
              onClick={() => setMenuOpen(false)}
              className="text-display-md font-medium"
            >
              {link.label}
            </Link>
          </div>
        ))}
      </div>
    </header>
  )
}

export default Navbar