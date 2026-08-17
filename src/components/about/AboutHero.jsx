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
        .from(split.lines, { yPercent: 110, opacity: 0, duration: 1, ease: 'power4.out', stagger: 0.1 }, '-=0.4')
        .fromTo('.about-photo-frame', { clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0% 0 0)', duration: 1.2, ease: 'power4.inOut' }, '-=0.6')
        .from('.about-photo-corner', { opacity: 0, duration: 0.3, stagger: 0.06 }, '-=0.4')
        .from('.about-photo-caption', { opacity: 0, y: 10, duration: 0.5 }, '-=0.2')

      return () => split.revert()
    },
    { scope: heroRef }
  )

  return (
    <section
      ref={heroRef}
      className="grid items-center gap-12 px-6 pt-8 pb-20 md:grid-cols-2 md:gap-8 md:px-12 md:pt-10 md:pb-28"
    >
      {/* Left — text */}
      <div>
        <p className="hero-sub mb-4 overflow-hidden text-2xl uppercase tracking-[0.3em] text-accent">
          About me
        </p>
        <h1 className="hero-heading font-semibold leading-[0.9] tracking-tight" style={{ fontSize: 'clamp(2rem, 5vw, 6rem)' }}>
          Building with
          <span className="border-2 border-accent px-3 py-1 inline-block">
            purpose
          </span>{" "}
          not just code
        </h1>
      </div>

      {/* Right — photo */}
      <div className="flex justify-center md:justify-end">
        <div className="relative w-full max-w-sm">

          {/* Glow behind photo */}
          <div className="pointer-events-none absolute -inset-6 -z-10 rounded-full bg-accent/[0.07] blur-[100px]" />

          {/* Gradient border frame */}
          <div
            className="about-photo-frame relative aspect-[3/4] rounded-3xl p-[2px]"
            style={{ backgroundImage: 'var(--gradient-accent)' }}
          >
            <div className="relative h-full w-full overflow-hidden rounded-[calc(1.5rem-1.5px)] bg-bg-elevated">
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
          </div>

          <p className="about-photo-caption mt-3 text-center text-lg uppercase tracking-[0.2em] text-muted md:text-right">
            Ikrama Sattar — Lahore
          </p>
        </div>
      </div>
    </section>
  )
}

export default AboutHero