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
      className="work-panel group relative flex w-full cursor-pointer flex-col rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg)] p-3 md:p-4"
    >
      {/* ── Visual block ── */}
      <div className="relative overflow-hidden rounded-2xl">
        {/* Aspect-ratio wrapper — suited to the narrower grid cards */}
        <div className="aspect-[18/10]">
          <img
            src={project.image}
            alt={project.title}
            className="panel-image absolute inset-0 h-full w-full object-cover object-center"
          />
        </div>

        {/* Gradient overlay (hover) */}
        <div
          className="panel-overlay pointer-events-none absolute inset-0 opacity-0"
          style={{ background: 'linear-gradient(to top, var(--color-bg) 0%, transparent 60%)' }}
          aria-hidden="true"
        />

        {/* Index number */}
        <span
          className="absolute left-4 top-4 font-mono text-sm font-semibold tracking-widest text-[var(--color-accent)]"
          aria-hidden="true"
        >
          {paddedIndex}
        </span>

        {/* Arrow */}
        <span
          className="panel-arrow absolute right-4 top-4 text-lg leading-none text-[var(--color-accent)] opacity-0"
          style={{ transform: 'translate(-4px, 4px)' }}
          aria-hidden="true"
        >
          ↗
        </span>
      </div>

      {/* ── Card footer — always visible ── */}
      <div className="mt-4 flex flex-col gap-2 px-1">
        <div className="flex items-baseline justify-between gap-4">
          <h3 className="text-xl font-medium leading-snug text-[var(--color-text)] md:text-3xl">
            {project.title}
          </h3>
          <span className="shrink-0 font-mono text-lg text-[var(--color-text-muted)]">
            {project.year}
          </span>
        </div>
        <p className="line-clamp-2 text-lg text-[var(--color-text-muted)]">
          {project.summary}
        </p>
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

  useGSAP(
    () => {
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
    },
    { scope: sectionRef }
  )

  return (
    <section ref={sectionRef} className="px-6 pb-24 md:px-12 md:pb-32">
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8">
        {PROJECTS.map((project, index) => (
          <WorkPanel key={project.id} project={project} index={index} />
        ))}
      </div>
    </section>
  )
}

export default WorkGrid