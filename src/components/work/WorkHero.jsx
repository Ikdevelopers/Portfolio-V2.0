import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap, SplitText } from '../../lib/gsap'

function WorkHero() {
  const heroRef = useRef(null)

  useGSAP(
    () => {
      const split = SplitText.create('.work-heading', {
        type: 'lines',
        mask: 'lines',
        linesClass: 'work-line',
      })

      const tl = gsap.timeline({ delay: 0.2 })

      tl.from('.work-eyebrow', { yPercent: 100, opacity: 0, duration: 0.7, ease: 'power3.out' })
        .from(
          split.lines,
          { yPercent: 110, opacity: 0, duration: 1, ease: 'power4.out', stagger: 0.1 },
          '-=0.4'
        )

      return () => split.revert()
    },
    { scope: heroRef }
  )

  return (
    <section ref={heroRef} className="px-6 py-20 md:px-12 md:py-28">
      <p className="hero-sub mb-4 overflow-hidden text-2xl uppercase tracking-[0.3em] text-accent">
        Selected work
      </p>
      <h1 className="hero-heading font-semibold leading-[0.9] tracking-tight" style={{ fontSize: 'clamp(2rem, 5vw, 6rem)' }}>
        A collection of
        <br />
        recent projects.
      </h1>
    </section>
  )
}

export default WorkHero