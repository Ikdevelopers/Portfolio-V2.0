import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { useGSAP } from '@gsap/react'
import { gsap, ScrollTrigger } from '../../lib/gsap'
import { PROJECTS } from '../../data/projects'

/* ─── Tech badge pill ─────────────────────────────────────────── */
function TechBadge({ label, accent = false }) {
  return (
    <span
      className={[
        'inline-flex items-center rounded-full px-2.5 py-0.5',
        'font-mono text-sm uppercase tracking-wider leading-none',
        'border transition-colors duration-300',
        accent
          ? 'border-[var(--color-accent)]/40 bg-[var(--color-accent)]/10 text-[var(--color-accent)]'
          : 'border-white/10 bg-white/5 text-[var(--color-text-muted)]',
      ].join(' ')}
    >
      {label}
    </span>
  )
}

/* ─── Single work panel ───────────────────────────────────────── */
function WorkPanel({ project, index }) {
  const panelRef = useRef(null)
  const paddedIndex = String(index + 1).padStart(2, '0')

  useGSAP(() => {
    if (!panelRef.current) return
    const overlay = panelRef.current.querySelector('.panel-overlay')
    const arrow = panelRef.current.querySelector('.panel-arrow')
    const mockup = panelRef.current.querySelector('.panel-image')

    const enter = () => {
      if (mockup) gsap.to(mockup, { scale: 1.04, duration: 0.7, ease: 'power3.out' })
      if (overlay) gsap.to(overlay, { opacity: 1, duration: 0.35, ease: 'power2.out' })
      if (arrow) gsap.to(arrow, { opacity: 1, x: 0, y: 0, duration: 0.35, ease: 'power2.out' })
    }
    const leave = () => {
      if (mockup) gsap.to(mockup, { scale: 1, duration: 0.7, ease: 'power3.out' })
      if (overlay) gsap.to(overlay, { opacity: 0, duration: 0.35, ease: 'power2.out' })
      if (arrow) gsap.to(arrow, { opacity: 0, x: -4, y: 4, duration: 0.3, ease: 'power2.in' })
    }

    panelRef.current.addEventListener('mouseenter', enter)
    panelRef.current.addEventListener('mouseleave', leave)

    return () => {
      panelRef.current?.removeEventListener('mouseenter', enter)
      panelRef.current?.removeEventListener('mouseleave', leave)
    }
  }, [])

  const tech = project.tech ?? []

  return (
    <Link
      to={`/work/${project.slug}`}
      ref={panelRef}
      className="work-panel group relative flex flex-col w-full cursor-pointer bg-[var(--color-bg)] border-t border-[var(--color-border)] py-8 md:py-10"
    >
      {/* ── Visual block ── */}
      <div className="relative overflow-hidden rounded-2xl">
        {/* Aspect-ratio wrapper */}
        <div className="aspect-[16/7] md:aspect-[16/5]">
          <img
            src={project.image}
            alt={project.title}
            className="panel-image absolute inset-0 h-full w-full object-cover object-center"
          />
        </div>

        {/* Gradient overlay (hover) */}
        <div
          className="panel-overlay absolute inset-0 flex flex-col justify-end gap-3 p-6 opacity-0 md:p-8"
          style={{ background: 'linear-gradient(to top, var(--color-bg) 0%, transparent 60%)' }}
        >
          {tech.length > 0 && (
            <div className="hidden flex-wrap gap-1.5 md:flex">
              {tech.map((t, i) => (
                <TechBadge key={t} label={t} accent={i === 0} />
              ))}
            </div>
          )}
          <div>
            <p className="text-xs text-[var(--color-text-muted)]">
              {project.category} — {project.year}
            </p>
            <h3 className="mt-1 font-semibold text-[var(--color-text)]" style={{ fontSize: 'clamp(2rem, 2.5vw, 2.75rem)' }}>
              {project.title}
            </h3>
            <p className="mt-2 max-w-md text-base text-[var(--color-text-muted)] md:text-lg">
              {project.summary}
            </p>
          </div>
        </div>

        {/* Index number */}
        <span
          className="absolute left-5 top-5 font-mono text-sm font-semibold tracking-widest text-[var(--color-accent)]"
          aria-hidden="true"
        >
          {paddedIndex}
        </span>

        {/* Arrow */}
        <span
          className="panel-arrow absolute right-5 top-5 text-lg leading-none text-[var(--color-accent)] opacity-0"
          style={{ transform: 'translate(-4px, 4px)' }}
          aria-hidden="true"
        >
          ↗
        </span>
      </div>

      {/* ── Card footer — always visible ── */}
      <div className="mt-4 flex flex-col gap-2 px-1">
        <div className="flex items-baseline justify-between gap-4">
          <h3 className="text-2xl md:text-3xl font-medium leading-snug text-[var(--color-text)]">
            {project.title}
          </h3>
          <span className="shrink-0 font-mono text-xs text-[var(--color-text-muted)]">
            {project.year}
          </span>
        </div>
        {tech.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {tech.map((t, i) => (
              <TechBadge key={t} label={t} accent={i === 0} />
            ))}
          </div>
        )}
      </div>
    </Link>
  )
}

/* ─── Grid wrapper ────────────────────────────────────────────── */
function WorkGrid() {
  const sectionRef = useRef(null)
  const stackRef = useRef(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()

      // Desktop pinned stacked card animation
      mm.add('(min-width: 768px) and (prefers-reduced-motion: no-preference)', () => {
        const cards = gsap.utils.toArray('.work-panel', stackRef.current)
        const CARD_COUNT = cards.length
        if (CARD_COUNT === 0) return

        // Measure one card's real height after render
        const cardHeight = cards[0].offsetHeight

        // Set container height to match one card so only one occupies space in flow
        gsap.set(stackRef.current, { height: cardHeight })

        // Absolute positioning for stacking cards with increasing zIndex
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

        // Single GSAP timeline for pinned stacked card scroll interaction
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 20%',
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

      // Mobile / reduced motion fallback: simple stagger reveal
      mm.add('(max-width: 767px), (prefers-reduced-motion: reduce)', () => {
        gsap.from('.work-panel', {
          opacity: 0,
          y: 60,
          duration: 0.9,
          ease: 'power3.out',
          stagger: 0.12,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
          },
        })
      })

      return () => mm.revert()
    },
    { scope: sectionRef }
  )

  return (
    <section ref={sectionRef} className="px-6 pb-24 md:px-12 md:pb-32">
      <div ref={stackRef} className="relative w-full">
        {PROJECTS.map((project, index) => (
          <WorkPanel key={project.id} project={project} index={index} />
        ))}
      </div>
    </section>
  )
}

export default WorkGrid