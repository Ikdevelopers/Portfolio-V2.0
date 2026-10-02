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
        <p className="hero-sub mb-4 overflow-hidden text-2xl uppercase tracking-[0.3em] text-accent">
          Designer &amp; Developer
        </p>

        <h1 className="hero-heading font-semibold leading-[0.9] tracking-tight" style={{ fontSize: 'clamp(2rem, 5vw, 6rem)' }}>
          Become the developer
          <br />
          that{" "}
          <span className="border-2 border-accent px-3 py-1 inline-block">
            companies
          </span>{" "}
          want to hire.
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

        <div className="hero-stats mt-10 flex items-center gap-4 md:gap-8 border-t border-[var(--color-border)] pt-6">
          <div>
            <p className="stat-number font-bold text-fg" style={{ fontSize: 'clamp(1.75rem, 3vw, 2.25rem)' }} data-count="2">1.5</p>
            <p className="text-lg text-muted">years exp.</p>
          </div>
          <div>
            <p className="stat-number font-bold text-fg" style={{ fontSize: 'clamp(1.75rem, 3vw, 2.25rem)' }} data-count="20">3</p>
            <p className="text-lg text-muted">projects done</p>
          </div>
          <div>
            <p className="stat-number font-bold text-fg" style={{ fontSize: 'clamp(1.75rem, 3vw, 2.25rem)' }} data-count="100">75</p>
            <p className="text-lg text-muted">% dedication</p>
          </div>
        </div>

      </div>

      <div id="right-data" className="order-1 flex justify-center md:order-2 md:justify-end">
        <div className="relative w-full max-w-lg">
          {/* Bigger, bolder background glow */}
          <div className="pointer-events-none absolute -inset-10 -z-10 rounded-full bg-accent/[0.10] blur-[120px]" />
          <div className="pointer-events-none absolute -inset-16 -z-10 rounded-full bg-accent-light/[0.05] blur-[140px]" />

          <div
            className="hero-photo-frame relative h-[45vh] overflow-hidden rounded-3xl bg-bg-elevated p-[1.5px] md:h-[74vh]"
            style={{ backgroundImage: 'var(--gradient-accent)' }}
          >
            <div className="relative h-full w-full overflow-hidden rounded-[calc(1.5rem-1.5px)] bg-bg-elevated">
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

          {/* Floating skill pills */}
          <div className="hero-skill-pill absolute left-[-1.5rem] top-[18%] hidden md:flex items-center gap-2 rounded-full border border-[var(--color-border)] bg-bg/90 px-4 py-2 text-xs font-medium text-fg backdrop-blur-md">
            <span className="h-2 w-2 rounded-full bg-accent" />
            React
          </div>
          <div className="hero-skill-pill absolute right-[-1rem] top-[42%] hidden md:flex items-center gap-2 rounded-full border border-[var(--color-border)] bg-bg/90 px-4 py-2 text-xs font-medium text-fg backdrop-blur-md">
            <span className="h-2 w-2 rounded-full bg-accent" />
            Next.js
          </div>
          <div className="hero-skill-pill absolute right-[-1rem] top-[8%] hidden md:flex items-center gap-2 rounded-full border border-[var(--color-border)] bg-bg/90 px-4 py-2 text-xs font-medium text-fg backdrop-blur-md">
            <span className="h-2 w-2 rounded-full bg-accent" />
            Express
          </div>
          <div className="hero-skill-pill absolute left-[-1rem] bottom-[28%] hidden md:flex items-center gap-2 rounded-full border border-[var(--color-border)] bg-bg/90 px-4 py-2 text-xs font-medium text-fg backdrop-blur-md">
            <span className="h-2 w-2 rounded-full bg-accent" />
            Node.js
          </div>
          <div className="hero-skill-pill absolute right-[-1.5rem] bottom-[12%] hidden md:flex items-center gap-2 rounded-full border border-[var(--color-border)] bg-bg/90 px-4 py-2 text-xs font-medium text-fg backdrop-blur-md">
            <span className="h-2 w-2 rounded-full bg-accent" />
            GSAP
          </div>
        </div>
      </div>

     
    </section>
  )
}

export default Hero
