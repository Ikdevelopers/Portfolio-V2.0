import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap } from '../../lib/gsap'

const EXPERIENCE = [
  {
    id: 1,
    role: 'Frontend Dev Intern',
    company: 'Decode Labs',
    period: '2024 — Present',
    bullets: [
      'Building production UI components with React, Tailwind CSS and GSAP',
      'Collaborating on design systems and component libraries',
      'Optimizing performance and animation across web applications',
    ],
  },
  {
    id: 2,
    role: 'WordPress Developer',
    company: 'Fiverr Freelance',
    period: '2023 — Present',
    bullets: [
      'Delivering custom WordPress & Elementor sites for international clients',
      'Managing full project lifecycle from design brief to deployment',
      'Maintaining 5-star rating with consistent on-time delivery',
    ],
  },
  {
    id: 3,
    role: 'CS Student',
    company: 'Your University',
    period: '2021 — Present',
    bullets: [
      'Final-year Computer Science student with focus on frontend engineering',
      'Built multiple full-stack projects using MERN stack and Next.js',
      'Actively learning motion design, 3D web, and advanced animations',
    ],
  },
]

function ExperienceTimeline() {
  const sectionRef = useRef(null)

  useGSAP(
    () => {
      gsap.from('.exp-header', {
        opacity: 0, y: 30, duration: 0.8, ease: 'power3.out',
        scrollTrigger: { trigger: sectionRef.current, start: 'top 85%' },
      })

      gsap.from('.timeline-dot', {
        scale: 0, opacity: 0, duration: 0.4, ease: 'back.out(2)', stagger: 0.15,
        scrollTrigger: { trigger: '.timeline-list', start: 'top 80%' },
      })

      gsap.from('.timeline-row', {
        opacity: 0, x: 20, duration: 0.8, ease: 'power3.out', stagger: 0.15,
        scrollTrigger: { trigger: '.timeline-list', start: 'top 80%' },
      })

      gsap.from('.timeline-line', {
        scaleY: 0, transformOrigin: 'top center', duration: 1.2, ease: 'power3.inOut',
        scrollTrigger: { trigger: '.timeline-list', start: 'top 80%' },
      })
    },
    { scope: sectionRef }
  )

  return (
    <section ref={sectionRef} className="px-6 py-24 md:px-12 md:py-32">

      {/* Section header */}
      <div className="exp-header mb-16">
        <p className="mb-4 text-lg uppercase tracking-[0.3em] text-accent">Career</p>
        <h2 className="font-semibold" style={{ fontSize: 'clamp(2.5rem, 5vw, 5rem)' }}>
          Experience
        </h2>
      </div>

      {/* Timeline */}
      <div className="timeline-list relative">

        {/* Vertical line */}
        <div className="timeline-line absolute left-0 top-0 h-full w-[1px] bg-[var(--color-border)] md:left-[11px]" />

        <div className="flex flex-col gap-12 pl-8 md:pl-16">
          {EXPERIENCE.map((item) => (
            <div key={item.id} className="timeline-row group relative">

              {/* Dot */}
              <div className="timeline-dot absolute -left-[2.1rem] top-1 h-[10px] w-[10px] rounded-full border-2 border-accent bg-bg transition-colors duration-300 group-hover:bg-accent md:-left-[2.55rem]" />

              {/* Period — above role */}
              <p className="mb-2 font-mono text-base text-accent/70">{item.period}</p>

              {/* Role + company */}
              <div className="flex flex-col gap-1 md:flex-row md:items-baseline md:gap-4">
                <h3
                  className="font-semibold leading-tight transition-colors group-hover:text-accent"
                  style={{ fontSize: 'clamp(1.5rem, 3vw, 2.5rem)' }}
                >
                  {item.role}
                </h3>
                <span className="text-lg text-muted">{item.company}</span>
              </div>

              {/* Bullets */}
              <ul className="mt-4 flex flex-col gap-2">
                {item.bullets.map((bullet, i) => (
                  <li key={i} className="flex items-start gap-3 text-lg text-muted">
                    <span className="mt-[0.4rem] h-1.5 w-1.5 shrink-0 rounded-full bg-accent/50" />
                    {bullet}
                  </li>
                ))}
              </ul>

            </div>
          ))}
        </div>
      </div>

    </section>
  )
}

export default ExperienceTimeline