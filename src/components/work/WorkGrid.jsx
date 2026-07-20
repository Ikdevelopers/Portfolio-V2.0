import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { useGSAP } from '@gsap/react'
import { gsap } from '../../lib/gsap'
import { PROJECTS } from '../../data/projects'

/* ─── Tech badge pill ─────────────────────────────────────────── */
function TechBadge({ label, accent = false }) {
  return (
    <span
      className={[
        'inline-flex items-center rounded-full px-2.5 py-0.5',
        'font-mono text-[10px] uppercase tracking-wider leading-none',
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
  const isWide = index % 3 === 0

  useGSAP(() => {
    const overlay = panelRef.current.querySelector('.panel-overlay')
    const arrow   = panelRef.current.querySelector('.panel-arrow')
    const mockup  = panelRef.current.querySelector('.panel-image')

    const enter = () => {
      gsap.to(mockup,  { scale: 1.04, duration: 0.7, ease: 'power3.out' })
      gsap.to(overlay, { opacity: 1,  duration: 0.35, ease: 'power2.out' })
      gsap.to(arrow,   { opacity: 1, x: 0, y: 0, duration: 0.35, ease: 'power2.out' })
    }
    const leave = () => {
      gsap.to(mockup,  { scale: 1,   duration: 0.7, ease: 'power3.out' })
      gsap.to(overlay, { opacity: 0, duration: 0.35, ease: 'power2.out' })
      gsap.to(arrow,   { opacity: 0, x: -4, y: 4, duration: 0.3, ease: 'power2.in' })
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
      className={[
        'work-panel group relative flex flex-col',
        isWide ? 'md:col-span-2' : 'md:col-span-1',
      ].join(' ')}
    >
      {/* ── Visual block ── */}
      <div className="relative overflow-hidden rounded-2xl">
        {/* Aspect-ratio wrapper */}
        <div className={isWide ? 'aspect-[16/9] md:aspect-[16/8]' : 'aspect-[4/3]'}>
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
            <h3
              className={[
                'mt-1 font-semibold text-[var(--color-text)]',
                isWide ? 'text-3xl md:text-4xl' : 'text-2xl md:text-3xl',
              ].join(' ')}
            >
              {project.title}
            </h3>
            <p className="mt-2 max-w-md text-sm text-[var(--color-text-muted)]">
              {project.summary}
            </p>
          </div>
        </div>

        {/* Index number */}
        <span
          className="absolute left-5 top-5 font-mono text-xs font-semibold tracking-widest text-[var(--color-accent)]"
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
          <h3 className="text-base font-medium leading-snug text-[var(--color-text)]">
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
      <div className="grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-2">
        {PROJECTS.map((project, index) => (
          <WorkPanel key={project.id} project={project} index={index} />
        ))}
      </div>
    </section>
  )
}

export default WorkGrid