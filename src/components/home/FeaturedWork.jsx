import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { useGSAP } from '@gsap/react'
import { gsap } from '../../lib/gsap'
import { PROJECTS } from '../../data/projects'
import ProjectVisual from './ProjectVisual'

function WorkCard({ project }) {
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
    <Link to={`/work/${project.slug}`} ref={cardRef} className="work-card group block cursor-pointer border-t border-[var(--color-border)] py-8">
      <div className="flex items-center justify-between gap-6">
        <div className="overflow-hidden rounded-2xl">
          <div className="work-image relative flex h-40 w-56 items-center justify-center bg-bg-elevated p-8 md:h-48 md:w-72">
            <ProjectVisual project={project} />
          </div>
        </div>

        <div className="flex flex-1 items-center justify-between">
          <div>
            <h3 className="text-2xl font-medium md:text-4xl">{project.title}</h3>
            <p className="mt-2 text-sm text-muted">{project.category}</p>
          </div>
          <span className="hidden text-sm text-muted md:block">{project.year}</span>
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
      gsap.from('.work-card', {
        opacity: 0,
        y: 60,
        duration: 0.9,
        ease: 'power3.out',
        stagger: 0.15,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
        },
      })
    },
    { scope: sectionRef }
  )

  return (
    <section ref={sectionRef} className="px-6 py-24 md:px-12 md:py-32">
      <div className="mb-12 flex items-end justify-between">
        <h2 className="text-display-md font-semibold">Selected work</h2>
        <Link to="/work" className="hidden text-sm text-muted transition-colors hover:text-accent md:block">
          View all work →
        </Link>
      </div>

      <div className="border-b border-[var(--color-border)]">
        {featured.map((project) => (
          <WorkCard key={project.id} project={project} />
        ))}
      </div>
    </section>
  )
}

export default FeaturedWork