import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap, SplitText } from '../../lib/gsap'

function AboutHero() {
  const heroRef = useRef(null)

  useGSAP(
    () => {
      const split = SplitText.create('.about-heading', {
        type: 'lines',
        mask: 'lines',
        linesClass: 'about-line',
      })

      const tl = gsap.timeline({ delay: 0.2 })

      tl.from('.about-eyebrow', { yPercent: 100, opacity: 0, duration: 0.7, ease: 'power3.out' })
        .from(
          split.lines,
          { yPercent: 110, opacity: 0, duration: 1, ease: 'power4.out', stagger: 0.1 },
          '-=0.4'
        )
        .fromTo(
          '.about-photo-frame',
          { clipPath: 'inset(0 100% 0 0)' },
          { clipPath: 'inset(0 0% 0 0)', duration: 1.2, ease: 'power4.inOut' },
          '-=0.6'
        )
        .from('.about-photo-corner', { opacity: 0, duration: 0.3, stagger: 0.06 }, '-=0.4')
        .from('.about-photo-caption', { opacity: 0, y: 10, duration: 0.5 }, '-=0.2')

      return () => split.revert()
    },
    { scope: heroRef }
  )

  return (
    <section
      ref={heroRef}
      className="grid items-center gap-12 px-6 py-20 md:grid-cols-2 md:gap-8 md:px-12 md:py-28"
    >
      <div>
        <p className="about-eyebrow mb-4 overflow-hidden text-sm uppercase tracking-[0.3em] text-muted">
          About me
        </p>
        <h1 className="about-heading text-display-xl font-semibold leading-[0.95] tracking-tight">
          Designer, developer,
          <br />
          detail obsessive.
        </h1>
      </div>

      <div className="flex justify-center md:justify-end">
        <div className="relative w-full max-w-sm">
          <div className="about-photo-frame relative aspect-[3/4] overflow-hidden rounded-3xl border border-[var(--color-border)] bg-bg-elevated">
            <img
              src="/img/profile-s.jpg"
              alt="Ikrama Sattar"
              className="h-full w-full object-cover grayscale transition-all duration-700 ease-out hover:grayscale-0"
            />
            <span className="about-photo-corner absolute left-3 top-3 h-6 w-6 border-l-2 border-t-2 border-accent" />
            <span className="about-photo-corner absolute right-3 top-3 h-6 w-6 border-r-2 border-t-2 border-accent" />
            <span className="about-photo-corner absolute bottom-3 left-3 h-6 w-6 border-b-2 border-l-2 border-accent" />
            <span className="about-photo-corner absolute bottom-3 right-3 h-6 w-6 border-b-2 border-r-2 border-accent" />
          </div>

          <p className="about-photo-caption mt-3 text-center text-xs uppercase tracking-[0.2em] text-muted md:text-right">
            Ikrama Sattar — Lahore
          </p>
        </div>
      </div>
    </section>
  )
}

export default AboutHero