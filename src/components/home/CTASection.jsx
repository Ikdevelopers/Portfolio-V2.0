import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { useGSAP } from '@gsap/react'
import { gsap } from '../../lib/gsap'

function CTASection() {
  const sectionRef = useRef(null)
  const btnRef = useRef(null)
  const glowRef = useRef(null)
  const glowRef2 = useRef(null)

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
          x: 40, y: -30, duration: 8, repeat: -1, yoyo: true, ease: 'sine.inOut',
        })
        gsap.to(glowRef2.current, {
          x: -30, y: 40, duration: 10, repeat: -1, yoyo: true, ease: 'sine.inOut',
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
      {/* Two-layer glow */}
      <div
        ref={glowRef}
        className="pointer-events-none absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/[0.08] blur-[130px]"
      />
      <div
        ref={glowRef2}
        className="pointer-events-none absolute left-1/2 top-1/2 h-[250px] w-[250px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/[0.12] blur-[80px]"
      />

      <div className="cta-content relative flex flex-col items-center gap-10">

        {/* Eyebrow tag */}
        <p className="hero-sub mb-4 overflow-hidden text-2xl uppercase tracking-[0.3em] text-accent">
          Let's collaborate
        </p>

        {/* Main heading */}
        <h2 className="hero-heading font-semibold leading-[0.9] tracking-tight" style={{ fontSize: 'clamp(2rem, 5vw, 6rem)' }}>
          Let's build something
          <br />
          <span className="border-2 border-accent px-4 py-1 inline-block">
            worth talking about.
          </span>
        </h2>

        {/* Gradient border CTA button */}
        <div
          ref={btnRef}
          className="rounded-full p-[1.5px] cursor-pointer"
          style={{ background: 'var(--gradient-accent)' }}
        >
          <Link
            to="/contact"
            className="inline-flex items-center rounded-full bg-bg px-6 py-3.5 text-base md:px-10 md:py-5 md:text-xl font-medium text-fg transition-colors hover:bg-accent hover:text-bg"
          >
            Get in touch →
          </Link>
        </div>

      </div>
    </section>
  )
}

export default CTASection