import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap } from '../../lib/gsap'

const EXPERIENCE = [
  { id: 1, role: 'Senior Product Designer', company: 'Aether Labs', period: '2023 — Present' },
  { id: 2, role: 'Front-End Developer', company: 'Pulse Studio', period: '2021 — 2023' },
  { id: 3, role: 'UI/UX Designer', company: 'Nova Agency', period: '2019 — 2021' },
]

function ExperienceTimeline() {
  const sectionRef = useRef(null)

  useGSAP(
    () => {
      gsap.from('.timeline-row', {
        opacity: 0,
        y: 40,
        duration: 0.8,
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
    <section ref={sectionRef} className="px-6 py-24 md:px-12 md:py-32">
      <h2 className="mb-12 text-display-md font-semibold">Experience</h2>

      <div className="border-b border-[var(--color-border)]">
        {EXPERIENCE.map((item) => (
          <div
            key={item.id}
            className="timeline-row group flex flex-col gap-2 border-t border-[var(--color-border)] py-8 transition-colors md:flex-row md:items-center md:justify-between"
          >
            <div className="flex flex-col md:flex-row md:items-center md:gap-6">
              <h3 className="text-2xl font-medium transition-colors group-hover:text-accent md:text-3xl">
                {item.role}
              </h3>
              <span className="text-muted">{item.company}</span>
            </div>
            <span className="text-sm text-muted">{item.period}</span>
          </div>
        ))}
      </div>
    </section>
  )
}

export default ExperienceTimeline