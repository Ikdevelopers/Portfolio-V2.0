import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap } from '../../lib/gsap'

const EXPERIENCE = [
  { id: 1, role: 'Frontend Dev Intern', company: 'Decode Labs', period: '2024 — Present' },
  { id: 2, role: 'WordPress Developer', company: 'Fiverr Freelance', period: '2023 — Present' },
  { id: 3, role: 'CS Student', company: 'Univercity OF Education, Lahore', period: '2021 — Present' },
]

function ExperienceTimeline() {
  const sectionRef = useRef(null)

  useGSAP(
    () => {
      gsap.from('.exp-header', {
        opacity: 0, y: 30, duration: 0.8, ease: 'power3.out',
        scrollTrigger: { trigger: sectionRef.current, start: 'top 85%' },
      })

      gsap.from('.timeline-row', {
        opacity: 0, y: 40, duration: 0.8, ease: 'power3.out', stagger: 0.12,
        scrollTrigger: { trigger: sectionRef.current, start: 'top 80%' },
      })
    },
    { scope: sectionRef }
  )

  return (
    <section ref={sectionRef} className="px-6 py-24 md:px-12 md:py-32">

      {/* Section header */}
      <div className="exp-header mb-12 flex items-end justify-between">
        <div>
          <p className="hero-sub mb-4 overflow-hidden text-2xl uppercase tracking-[0.3em] text-accent">Career</p>
          <h2 className="font-semibold" style={{ fontSize: 'clamp(2rem, 4vw, 4rem)' }}>
            Experience
          </h2>
        </div>
      </div>

      <div className="border-b border-[var(--color-border)]">
        {EXPERIENCE.map((item) => (
          <div
            key={item.id}
            className="timeline-row group flex flex-col gap-2 border-t border-[var(--color-border)] py-10 transition-colors md:flex-row md:items-center md:justify-between"
          >
            <div className="flex flex-col gap-2 md:flex-row md:items-center md:gap-8">
              <h3
                className="font-medium transition-colors group-hover:text-accent"
                style={{ fontSize: 'clamp(1rem, 2vw, 2rem)' }}
              >
                {item.role}
              </h3>
              <span className="text-xl text-muted">{item.company}</span>
            </div>
            <span className="text-lg text-muted">{item.period}</span>
          </div>
        ))}
      </div>

    </section>
  )
}

export default ExperienceTimeline