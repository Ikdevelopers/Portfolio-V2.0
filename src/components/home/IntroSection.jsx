import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap, SplitText } from '../../lib/gsap'

function IntroSection() {
  const sectionRef = useRef(null)

  useGSAP(
    () => {
      const split = SplitText.create('.intro-text', {
        type: 'words',
        wordsClass: 'intro-word',
      })

      gsap.set(split.words, { opacity: 0.15 })

      gsap.to(split.words, {
        opacity: 1,
        stagger: 0.05,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 75%',
          end: 'bottom 40%',
          scrub: 0.5,
        },
      })

      // Section tag fade in
      gsap.from('.intro-tag', {
        opacity: 0,
        y: 16,
        duration: 0.6,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
        },
      })

      // Bottom row fade in
      gsap.from('.intro-bottom', {
        opacity: 0,
        y: 20,
        duration: 0.7,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: '.intro-bottom',
          start: 'top 90%',
        },
      })

      return () => split.revert()
    },
    { scope: sectionRef }
  )

  return (
    <section ref={sectionRef} className="relative px-6 py-16 md:px-12 md:py-24">

      {/* Background accent glow */}
      <div className="pointer-events-none absolute left-0 top-1/2 -z-10 h-[300px] w-[300px] -translate-y-1/2 rounded-full bg-accent/[0.05] blur-[120px]" />

      {/* Section eyebrow tag */}
      <p className="hero-sub mb-4 overflow-hidden text-2xl uppercase tracking-[0.3em] text-accent">
        About my work
      </p>

      {/* Main scrub text */}
      <p className="intro-text max-w-5xl font-medium leading-tight" style={{ fontSize: 'clamp(1.75rem, 2vw, 5rem)' }}>
        I build fast, thoughtful interfaces where design and engineering meet —
        blending clean systems with motion that feels alive, for brands that want to stand out.
      </p>

      {/* Bottom row — availability + CTA */}
      <div className="intro-bottom mt-16 flex flex-col gap-6 border-t border-[var(--color-border)] pt-8 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-3">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
          </span>
          <span className="text-base text-muted">Currently available for freelance & full-time roles</span>
        </div>
        <p className="text-base text-muted">
          Based in Pakistan &mdash; working worldwide
        </p>
      </div>

    </section>
  )
}

export default IntroSection