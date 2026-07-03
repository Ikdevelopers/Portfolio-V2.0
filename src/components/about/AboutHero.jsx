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

      return () => split.revert()
    },
    { scope: heroRef }
  )

  return (
    <section ref={heroRef} className="px-6 py-20 md:px-12 md:py-28">
      <p className="about-eyebrow mb-4 overflow-hidden text-sm uppercase tracking-[0.3em] text-muted">
        About me
      </p>
      <h1 className="about-heading text-display-xl font-semibold leading-[0.95] tracking-tight">
        Designer, developer,
        <br />
        detail obsessive.
      </h1>
    </section>
  )
}

export default AboutHero