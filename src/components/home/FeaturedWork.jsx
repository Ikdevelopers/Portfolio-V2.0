import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { useGSAP } from '@gsap/react'
import { PROJECTS } from '../../data/projects'
import ProjectVisual from './ProjectVisual'
import { gsap, ScrollTrigger } from '../../lib/gsap'

function WorkCard({ project, index }) {
  const cardRef = useRef(null)

  useGSAP(() => {
    const img = cardRef.current?.querySelector('.work-image')
    if (!img) return

    const enter = () => gsap.to(img, { scale: 1.06, duration: 0.6, ease: 'power3.out' })
    const leave = () => gsap.to(img, { scale: 1, duration: 0.6, ease: 'power3.out' })

    const el = cardRef.current
    el.addEventListener('mouseenter', enter)
    el.addEventListener('mouseleave', leave)

    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const sweep = el.querySelector('.work-sweep')
      if (!sweep) return
      gsap.to(sweep, {
        rotation: 360,
        transformOrigin: '50% 50%',
        duration: 18,
        repeat: -1,
        ease: 'none',
      })
    })

    return () => {
      el.removeEventListener('mouseenter', enter)
      el.removeEventListener('mouseleave', leave)
      mm.revert()
    }
  }, [])

  return (
    <Link
      to={`/work/${project.slug}`}
      ref={cardRef}
      className="stack-card group block w-full cursor-pointer bg-[var(--color-bg)] border-t border-[var(--color-border)] py-10"
    >
      {/* Outer Row Layout Box */}
      <div className="flex items-center justify-between gap-3 md:gap-8">

        <span className="hidden text-sm font-medium text-muted md:block">
          {String(index + 1).padStart(2, '0')}
        </span>

        {/* Project Image Outer Box */}
        <div className="shrink-0 overflow-hidden rounded-2xl">
          <div className="work-image relative flex h-32 w-28 items-center justify-center bg-bg-elevated p-4 md:h-64 md:w-96 md:p-8">
            <ProjectVisual project={project} />
          </div>
        </div>

        {/* Project Details Box */}
        <div className="flex flex-1 flex-col gap-3">
          <p className="text-xs md:text-lg uppercase tracking-[0.2em] text-accent">{project.category}</p>
          <h3 className="font-semibold leading-tight" style={{ fontSize: 'clamp(1.1rem, 4vw, 2.75rem)' }}>
            {project.title}
          </h3>

          {/* Tech Stack Pills Container */}
          <div className="mt-2 flex flex-wrap gap-1.5 md:gap-2">
            {project.tech.map((t) => (
              /* Tech Stack Individual Pill Box */
              <span
                key={t}
                className="rounded-full border border-[var(--color-border)] px-2.5 py-1 text-xs md:px-4 md:py-1.5 md:text-base text-muted"
              >
                {t}
              </span>
            ))}
          </div>
        </div>

        <div className="hidden flex-col items-end gap-3 md:flex">
          <span className="text-xl text-muted">{project.year}</span>
          <span className="translate-x-0 text-2xl text-muted transition-all duration-300 group-hover:translate-x-2 group-hover:text-accent">
            →
          </span>
        </div>

      </div>
    </Link>
  )
}

function FeaturedWork() {
  const sectionRef = useRef(null)
  const stackRef = useRef(null)
  const featured = PROJECTS.slice(0, 3)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()

      mm.add('(min-width: 768px) and (prefers-reduced-motion: no-preference)', () => {
        const cards = gsap.utils.toArray('.stack-card', stackRef.current)
        const CARD_COUNT = cards.length
        if (CARD_COUNT === 0) return

        // Measure one card's real height after render
        const cardHeight = cards[0].offsetHeight

        // Set container height to match one card so only one occupies space in flow
        gsap.set(stackRef.current, { height: cardHeight })

        // Absolute positioning for stacking cards with increasing zIndex
        // Card 0 = z: 1, Card 1 = z: 2, Card 2 = z: 3 (higher cards cover lower)
        cards.forEach((card, i) => {
          gsap.set(card, {
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            zIndex: i + 1,
          })

          if (i > 0) {
            gsap.set(card, { y: cardHeight })
          }
        })

        // Header fade-in as section approaches
        gsap.from('.work-header', {
          opacity: 0,
          y: 30,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 85%',
          },
        })

        // Single GSAP timeline for pinned stacked card scroll interaction
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 15%',
            end: () => `+=${cardHeight * (CARD_COUNT - 1)}`,
            pin: true,
            pinSpacing: true,
            scrub: 0.6,
            anticipatePin: 1,
          },
        })

        // Each incoming card slides up from below over the previous card
        cards.forEach((card, i) => {
          if (i === 0) return
          const prevCard = cards[i - 1]

          tl.to(
            card,
            {
              y: 0,
              ease: 'none',
              duration: 1,
            },
            `card-${i}`
          )

          tl.to(
            prevCard,
            {
              scale: 0.95,
              opacity: 0.4,
              ease: 'none',
              duration: 1,
            },
            `card-${i}`
          )
        })
      })

      // Mobile: simple stagger, no pin
      mm.add('(max-width: 767px), (prefers-reduced-motion: reduce)', () => {
        gsap.from('.work-header', {
          opacity: 0,
          y: 30,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 85%',
          },
        })

        gsap.from('.stack-card', {
          opacity: 0,
          y: 60,
          duration: 0.9,
          ease: 'power3.out',
          stagger: 0.15,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 75%',
          },
        })
      })

      return () => mm.revert()
    },
    { scope: sectionRef }
  )

  return (
    <section ref={sectionRef} className="px-6 py-24 md:px-12 md:py-32">

      <div className="work-header mb-16 flex items-end justify-between">
        <div>
          <p className="hero-sub mb-4 overflow-hidden text-2xl uppercase tracking-[0.3em] text-accent">
            Featured projects
          </p>
          <h2
            className="stat-number font-semibold text-fg"
            style={{ fontSize: 'clamp(1.75rem, 3vw, 2.25rem)' }}
            data-count="2"
          >
            Selected work
          </h2>
        </div>
        <Link
          to="/work"
          className="hidden text-base text-muted transition-colors hover:text-accent md:block"
        >
          View all →
        </Link>
      </div>

      {/* Stack container — height set by GSAP to one card height */}
      <div
        ref={stackRef}
        className="relative w-full border-b border-[var(--color-border)]"
      >
        {featured.map((project, index) => (
          <WorkCard key={project.id} project={project} index={index} />
        ))}
      </div>

    </section>
  )
}

export default FeaturedWork