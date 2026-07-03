import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { useGSAP } from '@gsap/react'
import { gsap, SplitText } from '../../lib/gsap'

function Hero() {
  const heroRef = useRef(null)

  useGSAP(
    () => {
      const split = SplitText.create('.hero-heading', {
        type: 'lines',
        mask: 'lines',
        linesClass: 'hero-line',
      })

      const tl = gsap.timeline({ delay: 0.3 })

      tl.from(split.lines, {
        yPercent: 110,
        opacity: 0,
        duration: 1.1,
        ease: 'power4.out',
        stagger: 0.12,
      })
        .from('.hero-sub', { yPercent: 100, opacity: 0, duration: 0.8, ease: 'power3.out' }, '-=0.5')
        .from('.hero-cta', { opacity: 0, y: 20, duration: 0.6, ease: 'power2.out' }, '-=0.4')
        .from('.hero-scroll-cue', { opacity: 0, duration: 0.6 }, '-=0.3')

      gsap.to('.hero-scroll-cue-dot', {
        y: 10,
        duration: 1.1,
        repeat: -1,
        yoyo: true,
        ease: 'power1.inOut',
      })

      return () => split.revert()
    },
    { scope: heroRef }
  )

  return (
    <section ref={heroRef} className="relative flex min-h-[90vh] flex-col justify-center px-6 md:px-12">
      <p className="hero-sub mb-4 overflow-hidden text-sm uppercase tracking-[0.3em] text-muted">
        Designer &amp; Developer
      </p>

      <h1 className="hero-heading text-display-xl font-semibold leading-[0.95] tracking-tight">
        Crafting digital
        <br />
        experiences that matter.
      </h1>

      <div className="hero-cta mt-10 flex items-center gap-4">
        <Link
          to="/contact"
          className="inline-flex items-center rounded-full bg-fg px-7 py-3.5 text-sm font-medium text-bg transition-colors hover:bg-accent"
        >
          Start a project
        </Link>
        <Link
          to="/about"
          className="inline-flex items-center rounded-full border border-white/20 px-7 py-3.5 text-sm font-medium transition-colors hover:border-white/50"
        >
          About me
        </Link>
      </div>

      <div className="hero-scroll-cue absolute bottom-10 left-6 flex items-center gap-3 text-xs uppercase tracking-[0.2em] text-muted md:left-12">
        <span>Scroll</span>
        <span className="hero-scroll-cue-dot flex h-8 w-px bg-muted" />
      </div>
    </section>
  )
}

export default Hero