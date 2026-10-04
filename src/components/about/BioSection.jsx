import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap } from '../../lib/gsap'

const STATS = [
  { value: 1.5, suffix: '+', label: 'Years of experience' },
  { value: 3, suffix: '+', label: 'Projects shipped' },
  { value: 8, suffix: '+', label: 'Technologies mastered' },
]

function BioSection() {
  const sectionRef = useRef(null)

  useGSAP(
    () => {
      gsap.from('.bio-quote', {
        opacity: 0, y: 40, duration: 1, ease: 'power3.out',
        scrollTrigger: { trigger: sectionRef.current, start: 'top 70%' },
      })

      gsap.from('.bio-divider', {
        scaleX: 0, transformOrigin: 'left center', duration: 1, ease: 'power3.inOut',
        scrollTrigger: { trigger: '.bio-divider', start: 'top 85%' },
      })

      gsap.from('.bio-stat', {
        opacity: 0, y: 24, duration: 0.7, stagger: 0.12, ease: 'power3.out',
        scrollTrigger: { trigger: '.bio-stats', start: 'top 85%' },
      })

      const counters = gsap.utils.toArray('.bio-stat-number')
      counters.forEach((el) => {
        const target = Number(el.dataset.value)
        const counter = { val: 0 }
        gsap.to(counter, {
          val: target, duration: 1.6, ease: 'power2.out',
          scrollTrigger: { trigger: el, start: 'top 90%', once: true },
          onUpdate: () => { el.textContent = Number.isInteger(target) ? Math.round(counter.val) : counter.val.toFixed(1) },
        })
      })

      gsap.from('.bio-paragraph', {
        opacity: 0, y: 30, duration: 0.9, ease: 'power3.out', stagger: 0.15,
        scrollTrigger: { trigger: '.bio-paragraphs', start: 'top 80%' },
      })
    },
    { scope: sectionRef }
  )

  return (
    <section ref={sectionRef} className="px-6 py-24 md:px-12 md:py-32">

      {/* Quote */}
      <p className="bio-quote max-w-5xl font-medium leading-tight" style={{ fontSize: 'clamp(1.75rem, 2vw, 5rem)' }}>
        I'm a CS student & frontend dev intern who believes the best digital products happen when{' '}
        <span className="text-accent">craft and code</span> are treated as one discipline.
      </p>

      <div className="bio-divider mt-16 h-px w-full bg-[var(--color-border)]" />

      {/* Stats */}
      <div className="bio-stats mt-12 grid grid-cols-1 gap-10 sm:grid-cols-3 md:mt-16 ">
        {STATS.map((stat) => (
          <div key={stat.label} className="bio-stat">
            <div className="flex items-baseline gap-1 font-semibold tabular-nums" style={{ fontSize: 'clamp(3rem, 6vw, 6rem)' }}>
              <span className="bio-stat-number" data-value={stat.value}>0</span>
              <span className="text-accent">{stat.suffix}</span>
            </div>
            <p className="mt-2 text-lg uppercase tracking-widest text-muted">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Bio paragraphs */}
      {/* Bio paragraphs — 2 col layout with accent border detail */}
<div className="bio-paragraphs mt-16 md:mt-20">

  {/* Eyebrow */}
  <p className="hero-sub mb-4 overflow-hidden text-2xl uppercase tracking-[0.3em] text-accent">Who I am</p>

  <div className="grid grid-cols-1 gap-8 md:grid-cols-2 md:gap-16">

    {/* Left col */}
    <div className="bio-paragraph border-l-2 border-accent pl-6">
      <p className="text-xl text-muted leading-relaxed">
        I'm Ikrama Sattar — a final-year CS student and Frontend Dev Intern at{' '}
        <span className="text-fg font-medium">Decode Labs</span>. I build fast,
        thoughtful interfaces using React, Next.js, GSAP, and Tailwind CSS, with
        a focus on motion and detail that makes experiences feel alive.
      </p>
    </div>

    {/* Right col */}
    <div className="bio-paragraph border-l-2 border-[var(--color-border)] pl-6">
      <p className="text-xl text-muted leading-relaxed">
        I also freelance on{' '}
        <span className="text-fg font-medium">Fiverr</span>, building WordPress
        & Elementor sites for clients worldwide. When I'm not coding, I'm
        studying motion design on sites I admire and prototyping ideas just for fun.
      </p>
    </div>

  </div>
</div>

    </section>
  )
}

export default BioSection