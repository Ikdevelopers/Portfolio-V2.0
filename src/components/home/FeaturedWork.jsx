import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { useGSAP } from '@gsap/react'
import { gsap } from '../../lib/gsap'
import { PROJECTS } from '../../data/projects'
import ProjectVisual from './ProjectVisual'

function WorkCard({ project, index }) {
  const cardRef = useRef(null)

  useGSAP(() => {
    const img = cardRef.current.querySelector('.work-image')
    const sweep = cardRef.current.querySelector('.work-sweep')

    const enter = () => gsap.to(img, { scale: 1.06, duration: 0.6, ease: 'power3.out' })
    const leave = () => gsap.to(img, { scale: 1, duration: 0.6, ease: 'power3.out' })

    cardRef.current.addEventListener('mouseenter', enter)
    cardRef.current.addEventListener('mouseleave', leave)

    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.to(sweep, {
        rotation: 360,
        transformOrigin: '50% 50%',
        duration: 18,
        repeat: -1,
        ease: 'none',
      })
    })

    return () => {
      cardRef.current?.removeEventListener('mouseenter', enter)
      cardRef.current?.removeEventListener('mouseleave', leave)
      mm.revert()
    }
  }, [])

  return (
    <Link
      to={`/work/${project.slug}`}
      ref={cardRef}
      className="work-card group block cursor-pointer border-t border-[var(--color-border)] py-10"
    >
      <div className="flex items-center justify-between gap-8">

        {/* Index number */}
        <span className="hidden text-sm font-medium text-muted md:block">
          {String(index + 1).padStart(2, '0')}
        </span>

        {/* Thumbnail — bigger */}
        <div className="overflow-hidden rounded-2xl">
          <div className="work-image relative flex h-48 w-72 items-center justify-center bg-bg-elevated p-8 md:h-64 md:w-96">
            <ProjectVisual project={project} />
          </div>
        </div>

        {/* Title + category */}
        <div className="flex flex-1 flex-col gap-3">
          <p className="text-lg uppercase tracking-[0.2em] text-accent">{project.category}</p>
          <h3 className="font-semibold leading-tight" style={{ fontSize: 'clamp(2rem, 2.5vw, 2.75rem)' }}>
            {project.title}
          </h3>

          {/* Tech tags */}
          <div className="mt-2 flex flex-wrap gap-2">
            {project.tech.map((t) => (
              <span
                key={t}
                className="rounded-full border border-[var(--color-border)] px-4 py-1.5 text-base text-muted"
              >
                {t}
              </span>
            ))}
          </div>
        </div>

        {/* Year + arrow */}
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
  const featured = PROJECTS.slice(0, 3)

  useGSAP(
    () => {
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

      gsap.from('.work-card', {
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
    },
    { scope: sectionRef }
  )

  return (
    <section ref={sectionRef} className="px-6 py-24 md:px-12 md:py-32">

      {/* Section header */}
      <div className="work-header mb-16 flex items-end justify-between">
        <div>
          <p className="hero-sub mb-4 overflow-hidden text-2xl uppercase tracking-[0.3em] text-accent">Featured projects</p>
          <h2 className="stat-number font-semibold text-fg" style={{ fontSize: 'clamp(1.75rem, 3vw, 2.25rem)' }} data-count="2">Selected work</h2>
        </div>
        <Link
          to="/work"
          className="hidden text-base text-muted transition-colors hover:text-accent md:block"
        >
          View all →
        </Link>
      </div>

      <div className="border-b border-[var(--color-border)]">
        {featured.map((project, index) => (
          <WorkCard key={project.id} project={project} index={index} />
        ))}
      </div>

    </section>
  )
}

export default FeaturedWork