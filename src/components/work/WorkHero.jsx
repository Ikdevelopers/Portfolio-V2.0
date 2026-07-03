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
      <p className="work-eyebrow mb-4 overflow-hidden text-sm uppercase tracking-[0.3em] text-muted">
        Selected work
      </p>
      <h1 className="work-heading text-display-xl font-semibold leading-[0.95] tracking-tight">
        A collection of
        <br />
        recent projects.
      </h1>
    </section>
  )
}

export default WorkHero