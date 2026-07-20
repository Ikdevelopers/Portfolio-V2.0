import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap } from '../../lib/gsap'

const SKILLS = [
  'React', 'JavaScript', 'GSAP', 'Tailwind CSS', 'Figma',
  'Node.js', 'UI/UX Design', 'Framer Motion', 'Three.js', 'WebGL',
]

function SkillsMarquee() {
  const trackRef = useRef(null)

  useGSAP(() => {
    const track = trackRef.current
    const width = track.scrollWidth / 2

    gsap.to(track, {
      x: -width,
      duration: 22,
      ease: 'none',
      repeat: -1,
    })
  }, [])

  const renderSkills = () =>
    SKILLS.map((skill, i) => (
      <span key={i} className="mx-6 flex items-center gap-6 text-display-md font-semibold text-muted/40">
        {skill}
        <span className="text-accent">•</span>
      </span>
    ))

  return (
    <section className="overflow-hidden border-y border-[var(--color-border)] py-10">
      <div ref={trackRef} className="flex w-max whitespace-nowrap">
        {renderSkills()}
        {renderSkills()}
      </div>
    </section>
  )
}

export default SkillsMarquee