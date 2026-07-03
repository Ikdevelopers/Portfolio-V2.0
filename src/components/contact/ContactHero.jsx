import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap, SplitText } from '../../lib/gsap'

function ContactHero() {
  const heroRef = useRef(null)

  useGSAP(
    () => {
      const split = SplitText.create('.contact-heading', {
        type: 'lines',
        mask: 'lines',
        linesClass: 'contact-line',
      })

      const tl = gsap.timeline({ delay: 0.2 })

      tl.from('.contact-eyebrow', { yPercent: 100, opacity: 0, duration: 0.7, ease: 'power3.out' })
        .from(
          split.lines,
          { yPercent: 110, opacity: 0, duration: 1, ease: 'power4.out', stagger: 0.1 },
          '-=0.4'
        )
        .from('.contact-sub', { opacity: 0, y: 20, duration: 0.7, ease: 'power2.out' }, '-=0.4')

      return () => split.revert()
    },
    { scope: heroRef }
  )

  return (
    <section ref={heroRef} className="px-6 py-20 md:px-12 md:py-28">
      <p className="contact-eyebrow mb-4 overflow-hidden text-sm uppercase tracking-[0.3em] text-muted">
        Get in touch
      </p>
      <h1 className="contact-heading text-display-xl font-semibold leading-[0.95] tracking-tight">
        Let's start a
        <br />
        conversation.
      </h1>
      <p className="contact-sub mt-6 max-w-md text-muted">
        Have a project in mind or just want to say hi? Fill out the form
        below or reach out directly — I usually respond within a day.
      </p>
    </section>
  )
}

export default ContactHero