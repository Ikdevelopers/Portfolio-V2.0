import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { useGSAP } from '@gsap/react'
import { gsap } from '../../lib/gsap'
import { PROJECTS } from '../../data/projects'

function WorkPanel({ project, index }) {
  const panelRef = useRef(null)

  useGSAP(() => {
    const image = panelRef.current.querySelector('.panel-image')
    const overlay = panelRef.current.querySelector('.panel-overlay')

    const enter = () => {
      gsap.to(image, { scale: 1.05, duration: 0.7, ease: 'power3.out' })
      gsap.to(overlay, { opacity: 1, duration: 0.4, ease: 'power2.out' })
    }
    const leave = () => {
      gsap.to(image, { scale: 1, duration: 0.7, ease: 'power3.out' })
      gsap.to(overlay, { opacity: 0, duration: 0.4, ease: 'power2.out' })
    }

    panelRef.current.addEventListener('mouseenter', enter)
    panelRef.current.addEventListener('mouseleave', leave)

    return () => {
      panelRef.current?.removeEventListener('mouseenter', enter)
      panelRef.current?.removeEventListener('mouseleave', leave)
    }
  }, [])

  return (
    <Link
      to={`/work/${project.slug}`}
      ref={panelRef}
      className={`work-panel group relative block overflow-hidden rounded-2xl ${
        index % 3 === 0 ? 'md:col-span-2' : 'md:col-span-1'
      }`}
    >
      <div className="panel-image aspect-[4/3] w-full bg-bg-elevated md:aspect-[16/10]" />

      <div className="panel-overlay absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black/80 via-black/10 to-transparent p-6 opacity-0 md:p-8">
        <p className="text-sm text-white/70">{project.category} — {project.year}</p>
        <h3 className="mt-1 text-2xl font-semibold text-white md:text-3xl">{project.title}</h3>
        <p className="mt-2 max-w-md text-sm text-white/70">{project.summary}</p>
      </div>

      {/* Always-visible label for mobile / no-hover devices */}
      <div className="mt-4 flex items-center justify-between md:hidden">
        <h3 className="text-xl font-medium">{project.title}</h3>
        <span className="text-sm text-muted">{project.year}</span>
      </div>
    </Link>
  )
}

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
      <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
        {PROJECTS.map((project, index) => (
          <WorkPanel key={project.id} project={project} index={index} />
        ))}
      </div>
    </section>
  )
}

export default WorkGrid