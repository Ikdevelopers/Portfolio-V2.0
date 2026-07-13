import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { useGSAP } from '@gsap/react'
import { gsap } from '../../lib/gsap'

function CTASection() {
  const sectionRef = useRef(null)
  const btnRef = useRef(null)
  const glowRef = useRef(null)

  useGSAP(
    () => {
      gsap.from('.cta-content', {
        opacity: 0,
        y: 50,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 75%',
        },
      })

      const el = btnRef.current
      const handleMove = (e) => {
        const rect = el.getBoundingClientRect()
        const x = e.clientX - rect.left - rect.width / 2
        const y = e.clientY - rect.top - rect.height / 2
        gsap.to(el, { x: x * 0.3, y: y * 0.4, duration: 0.4, ease: 'power2.out' })
      }
      const handleLeave = () => gsap.to(el, { x: 0, y: 0, duration: 0.5, ease: 'elastic.out(1, 0.4)' })

      el.addEventListener('mousemove', handleMove)
      el.addEventListener('mouseleave', handleLeave)

      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.to(glowRef.current, {
          x: 40,
          y: -30,
          duration: 8,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        })
      })

      return () => {
        el.removeEventListener('mousemove', handleMove)
        el.removeEventListener('mouseleave', handleLeave)
        mm.revert()
      }
    },
    { scope: sectionRef }
  )

  return (
    <section
      ref={sectionRef}
      className="relative flex flex-col items-center gap-10 overflow-hidden px-6 py-32 text-center md:px-12 md:py-48"
    >
      <div
        ref={glowRef}
        className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/[0.07] blur-[120px]"
      />

      <div className="cta-content relative flex flex-col items-center gap-8">
        <h2 className="text-display-lg font-semibold leading-[0.95]">
          Let's build something
          <br />
          worth talking about.
        </h2>

        <Link
          to="/contact"
          ref={btnRef}
          className="inline-flex items-center rounded-full bg-fg px-10 py-5 text-base font-medium text-bg transition-colors hover:bg-accent"
        >
          Get in touch
        </Link>
      </div>
    </section>
  )
}

export default CTASection