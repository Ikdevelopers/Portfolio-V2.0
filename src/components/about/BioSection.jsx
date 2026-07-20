import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap } from '../../lib/gsap'

const STATS = [
  { value: 5, suffix: '+', label: 'Years of experience' },
  { value: 40, suffix: '+', label: 'Projects shipped' },
  { value: 12, suffix: '+', label: 'Technologies mastered' },
]

function BioSection() {
  const sectionRef = useRef(null)

  useGSAP(
    () => {
      gsap.from('.bio-quote', {
        opacity: 0,
        y: 40,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 70%',
        },
      })

      gsap.from('.bio-divider', {
        scaleX: 0,
        transformOrigin: 'left center',
        duration: 1,
        ease: 'power3.inOut',
        scrollTrigger: {
          trigger: '.bio-divider',
          start: 'top 85%',
        },
      })

      gsap.from('.bio-stat', {
        opacity: 0,
        y: 24,
        duration: 0.7,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.bio-stats',
          start: 'top 85%',
        },
      })

      // Counter animation — numbers count up once, on entry
      const counters = gsap.utils.toArray('.bio-stat-number')
      counters.forEach((el) => {
        const target = Number(el.dataset.value)
        const counter = { val: 0 }
        gsap.to(counter, {
          val: target,
          duration: 1.6,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 90%',
            once: true,
          },
          onUpdate: () => {
            el.textContent = Math.round(counter.val)
          },
        })
      })

      gsap.from('.bio-paragraph', {
        opacity: 0,
        y: 30,
        duration: 0.9,
        ease: 'power3.out',
        stagger: 0.15,
        scrollTrigger: {
          trigger: '.bio-paragraphs',
          start: 'top 80%',
        },
      })
    },
    { scope: sectionRef }
  )

  return (
    <section ref={sectionRef} className="px-6 py-24 md:px-12 md:py-32">
      <p className="bio-quote max-w-4xl text-display-md font-medium leading-tight">
        I'm a designer-developer hybrid who believes the best digital products
        happen when <span className="text-accent">craft and code</span> are
        treated as one discipline.
      </p>

      {/* FIXED: was bg-white/10 — now uses CSS var so it flips in light mode */}
      <div className="bio-divider mt-16 h-px w-full bg-[var(--color-border)]" />

      <div className="bio-stats mt-12 grid grid-cols-1 gap-10 sm:grid-cols-3 md:mt-16">
        {STATS.map((stat) => (
          <div key={stat.label} className="bio-stat">
            <div className="flex items-baseline gap-1 text-display-md font-semibold tabular-nums">
              <span className="bio-stat-number" data-value={stat.value}>
                0
              </span>
              <span className="text-accent">{stat.suffix}</span>
            </div>
            <p className="mt-2 text-sm uppercase tracking-widest text-muted">{stat.label}</p>
          </div>
        ))}
      </div>

      <div className="bio-paragraphs mt-16 grid grid-cols-1 gap-6 md:mt-20 md:max-w-2xl">
        <p className="bio-paragraph text-muted leading-relaxed">
          Over the past several years I've worked across branding, product
          design, and front-end engineering — building interfaces that don't
          just look polished, but feel considered in every interaction. My
          process blends systems thinking with a genuine love for motion and
          detail.
        </p>
        <p className="bio-paragraph text-muted leading-relaxed">
          When I'm not designing or shipping code, I'm usually studying the
          small motion details on sites I admire, or prototyping something
          just for fun.
        </p>
      </div>
    </section>
  )
}

export default BioSection
