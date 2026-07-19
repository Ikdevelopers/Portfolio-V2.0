import { useRef, useState, useEffect } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap, SplitText } from '../../lib/gsap'

function useLocalTime(timeZone) {
  const [time, setTime] = useState('')

  useEffect(() => {
    const format = () =>
      new Intl.DateTimeFormat('en-US', {
        hour: 'numeric',
        minute: '2-digit',
        timeZone,
      }).format(new Date())

    setTime(format())
    const id = setInterval(() => setTime(format()), 1000 * 30)
    return () => clearInterval(id)
  }, [timeZone])

  return time
}

function ContactHero() {
  const heroRef = useRef(null)
  const localTime = useLocalTime('Asia/Karachi') // swap for your actual IANA timezone

  useGSAP(
    () => {
      const split = SplitText.create('.contact-heading', {
        type: 'lines',
        mask: 'lines',
        linesClass: 'contact-line',
      })

      const tl = gsap.timeline({ delay: 0.2 })

      tl.from('.contact-eyebrow', { yPercent: 100, opacity: 0, duration: 0.7, ease: 'power3.out' })
        .from(
          split.lines,
          { yPercent: 110, opacity: 0, duration: 1, ease: 'power4.out', stagger: 0.1 },
          '-=0.4'
        )
        .from('.contact-sub', { opacity: 0, y: 20, duration: 0.7, ease: 'power2.out' }, '-=0.4')
        .fromTo(
          '.contact-status-card',
          { opacity: 0, y: 30, clipPath: 'inset(0 0 100% 0)' },
          { opacity: 1, y: 0, clipPath: 'inset(0 0 0% 0)', duration: 1, ease: 'power4.out' },
          '-=0.6'
        )
        .from('.contact-status-corner', { opacity: 0, duration: 0.3, stagger: 0.05 }, '-=0.4')
        .from('.contact-status-row', { opacity: 0, y: 12, duration: 0.5, stagger: 0.08 }, '-=0.3')

      return () => split.revert()
    },
    { scope: heroRef }
  )

  return (
    <section
      ref={heroRef}
      className="relative grid grid-cols-1 items-center gap-12 overflow-hidden px-6 py-20 md:grid-cols-2 md:gap-8 md:px-12 md:py-28"
    >
      <div className="pointer-events-none absolute right-0 top-1/2 h-[380px] w-[380px] -translate-y-1/2 rounded-full bg-accent/[0.06] blur-[110px] md:right-12" />

      <div>
        <p className="contact-eyebrow mb-4 overflow-hidden text-sm uppercase tracking-[0.3em] text-muted">
          Get in touch
        </p>
        <h1 className="contact-heading text-display-xl font-semibold leading-[0.95] tracking-tight">
          Let's start a
          <br />
          conversation.
        </h1>
        <p className="contact-sub mt-6 max-w-md text-muted">
          Have a project in mind or just want to say hi? Fill out the form
          below or reach out directly — I usually respond within a day.
        </p>
      </div>
      <div className="contact-status-card relative overflow-hidden rounded-2xl border border-white/10 bg-bg-elevated/40 p-10 md:justify-self-end md:max-w-xl md:p-12">
        <span className="contact-status-corner absolute left-4 top-4 h-6 w-6 border-l-2 border-t-2 border-accent" />
        <span className="contact-status-corner absolute right-4 top-4 h-6 w-6 border-r-2 border-t-2 border-accent" />
        <span className="contact-status-corner absolute bottom-4 left-4 h-6 w-6 border-b-2 border-l-2 border-accent" />
        <span className="contact-status-corner absolute bottom-4 right-4 h-6 w-6 border-b-2 border-r-2 border-accent" />

        <p className="contact-status-row mb-8 text-xs uppercase tracking-[0.3em] text-muted">
          Availability
        </p>

        <div className="flex flex-col divide-y divide-white/10">
          <div className="contact-status-row flex items-center justify-between gap-6 py-5 first:pt-0">
            <span className="shrink-0 text-sm uppercase tracking-[0.15em] text-muted">Local time</span>
            <span className="font-mono text-2xl tabular-nums text-fg">{localTime || '—'}</span>
          </div>
          <div className="contact-status-row flex items-center justify-between gap-6 py-5">
            <span className="shrink-0 text-sm uppercase tracking-[0.15em] text-muted">Timezone</span>
            <span className="text-right text-base font-medium text-fg">GMT+5, Lahore</span>
          </div>
          <div className="contact-status-row flex items-center justify-between gap-6 py-5">
            <span className="shrink-0 text-sm uppercase tracking-[0.15em] text-muted">Response time</span>
            <span className="text-right text-base font-medium text-fg">Within a day</span>
          </div>
          <div className="contact-status-row flex items-center justify-between gap-6 py-5 last:pb-0">
            <span className="shrink-0 text-sm uppercase tracking-[0.15em] text-muted">Status</span>
            <span className="flex items-center gap-2 text-base font-medium text-accent">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
              </span>
              Open to work
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}

export default ContactHero