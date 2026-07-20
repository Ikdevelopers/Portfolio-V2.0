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
        .fromTo(
          '.hero-photo-frame',
          { clipPath: 'inset(0 0 0 100%)' },
          { clipPath: 'inset(0 0 0 0%)', duration: 1.3, ease: 'power4.inOut' },
          '-=0.7'
        )
        .from('.hero-photo-corner', { opacity: 0, duration: 0.3, stagger: 0.06 }, '-=0.5')
        .from('.hero-photo-badge', { opacity: 0, y: 12, duration: 0.5, ease: 'power2.out' }, '-=0.3')
        .from('.hero-cta', { opacity: 0, y: 20, duration: 0.6, ease: 'power2.out' }, '-=0.6')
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
    <section
      ref={heroRef}
      className="relative grid min-h-[90vh] items-center gap-12 px-6 py-28 md:grid-cols-2 md:gap-8 md:px-12 md:py-0"
    >
      <div id='left-data' className="order-2 flex flex-col justify-center md:order-1">
        <p className="hero-sub mb-4 overflow-hidden text-sm uppercase tracking-[0.3em] text-muted">
          Designer &amp; Developer
        </p>

        <h1 className="hero-heading text-display-xl font-semibold leading-5 tracking-tight">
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
          {/* FIXED: was border-white/20 hover:border-white/50 — now uses CSS vars */}
          <Link
            to="/about"
            className="inline-flex items-center rounded-full border border-[var(--color-border)] px-7 py-3.5 text-sm font-medium transition-colors hover:border-[var(--color-text)]"
          >
            About me
          </Link>
        </div>
      </div>

      <div id='right-data' className="order-1 flex justify-center md:order-2 md:justify-end">
        <div className="relative w-full max-w-sm">
          <div className="pointer-events-none absolute -inset-6 -z-10 rounded-full bg-accent/[0.06] blur-[100px]" />

          <div className="hero-photo-frame relative h-[52vh] overflow-hidden rounded-3xl border border-[var(--color-border)] bg-bg-elevated md:h-[68vh]">
            <img
              src="/img/profile-a.jpg"
              alt="Portrait — Designer & Developer"
              className="h-full w-full object-cover grayscale -scale-x-100 transition-all duration-700 ease-out hover:grayscale-0"
            />

            <span className="hero-photo-corner absolute left-3 top-3 h-6 w-6 border-l-2 border-t-2 border-accent" />
            <span className="hero-photo-corner absolute right-3 top-3 h-6 w-6 border-r-2 border-t-2 border-accent" />
            <span className="hero-photo-corner absolute bottom-3 left-3 h-6 w-6 border-b-2 border-l-2 border-accent" />
            <span className="hero-photo-corner absolute bottom-3 right-3 h-6 w-6 border-b-2 border-r-2 border-accent" />

            <div className="hero-photo-badge absolute bottom-5 left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-full border border-[var(--color-border)] bg-bg/80 px-4 py-2 text-xs uppercase tracking-[0.15em] text-fg backdrop-blur-md">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent" />
              </span>
              Available for work
            </div>
          </div>
        </div>
      </div>

      <div className="hero-scroll-cue absolute bottom-10 left-6 hidden items-center gap-3 text-xs uppercase tracking-[0.2em] text-muted md:left-12 md:flex">
        <span>Scroll</span>
        <span className="hero-scroll-cue-dot flex h-8 w-px bg-muted" />
      </div>
    </section>
  )
}

export default Hero
