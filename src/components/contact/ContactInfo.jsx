import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap } from '../../lib/gsap'

const SOCIALS = [
  { label: 'Twitter / X', href: 'https://twitter.com' },
  { label: 'LinkedIn', href: 'https://linkedin.com' },
  { label: 'GitHub', href: 'https://github.com' },
  { label: 'Instagram', href: 'https://instagram.com' },
]

function ContactInfo() {
  const sectionRef = useRef(null)

  useGSAP(
    () => {
      gsap.from('.info-block', {
        opacity: 0,
        y: 30,
        duration: 0.8,
        ease: 'power3.out',
        stagger: 0.1,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
        },
      })

      gsap.to('.status-dot', {
        scale: 1.6,
        opacity: 0,
        duration: 1.4,
        repeat: -1,
        ease: 'power1.out',
      })
    },
    { scope: sectionRef }
  )

  return (
    <section ref={sectionRef} className="grid grid-cols-1 gap-12 border-t border-white/10 px-6 py-16 md:grid-cols-3 md:px-12 md:py-24">
      <div className="info-block">
        <div className="mb-3 flex items-center gap-2">
          <span className="relative flex h-2 w-2">
            <span className="status-dot absolute inline-flex h-full w-full rounded-full bg-accent" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
          </span>
          <span className="text-sm text-muted">Available for work</span>
        </div>
        <p className="text-2xl font-medium">Based in your city</p>
      </div>

      <div className="info-block">
        <p className="mb-3 text-sm uppercase tracking-[0.15em] text-muted">Email</p>
        <a href="mailto:hello@yourname.com" className="text-2xl font-medium transition-colors hover:text-accent">
          hello@yourname.com
        </a>
      </div>

      <div className="info-block">
        <p className="mb-3 text-sm uppercase tracking-[0.15em] text-muted">Social</p>
        <ul className="flex flex-col gap-1">
          {SOCIALS.map((social) => (
            <li key={social.label}>
              <a
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-lg font-medium transition-colors hover:text-accent"
              >
                {social.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default ContactInfo