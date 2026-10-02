import { useRef, useState } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap } from '../../lib/gsap'
import FormField from './FormField'
import emailjs from '@emailjs/browser'

function ContactForm() {
  const sectionRef = useRef(null)
  const btnRef = useRef(null)
  const successRef = useRef(null)
  const [status, setStatus] = useState('idle')
  const [formData, setFormData] = useState({ name: '', email: '', message: '' })

  useGSAP(
    () => {
      gsap.from('.form-field-wrap', {
        opacity: 0,
        y: 30,
        duration: 0.8,
        ease: 'power3.out',
        stagger: 0.1,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 75%',
        },
      })

      const el = btnRef.current
      const handleMove = (e) => {
        const rect = el.getBoundingClientRect()
        const x = e.clientX - rect.left - rect.width / 2
        const y = e.clientY - rect.top - rect.height / 2
        gsap.to(el, { x: x * 0.3, y: y * 0.4, duration: 0.4, ease: 'power2.out' })
      }
      const handleLeave = () => gsap.to(el, { x: 0, y: 0, duration: 0.5, ease: 'elastic.out(1, 0.4)' })

      el.addEventListener('mousemove', handleMove)
      el.addEventListener('mouseleave', handleLeave)

      return () => {
        el.removeEventListener('mousemove', handleMove)
        el.removeEventListener('mouseleave', handleLeave)
      }
    },
    { scope: sectionRef }
  )

  useGSAP(
    () => {
      if (status !== 'success') return
      gsap.set(successRef.current, { display: 'flex' })
      gsap.fromTo(
        successRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' }
      )
    },
    { scope: sectionRef, dependencies: [status] }
  )

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setStatus('submitting')

    gsap.to(btnRef.current, {
      scale: 0.96,
      duration: 0.15,
      yoyo: true,
      repeat: 1,
      onComplete: () => {
        emailjs
          .send(
            import.meta.env.VITE_EMAILJS_SERVICE_ID,
            import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
            {
              from_name: formData.name,
              from_email: formData.email,
              message: formData.message,
            },
            import.meta.env.VITE_EMAILJS_PUBLIC_KEY
          )
          .then(() => {
            setStatus('success')
            setFormData({ name: '', email: '', message: '' })
          })
          .catch((err) => {
            console.error('EmailJS error:', err)
            setStatus('idle')
            alert('Something went wrong. Please try again.')
          })
      },
    })
  }

  return (
    <section ref={sectionRef} className="relative px-6 py-16 md:px-12 md:py-24">
      <form onSubmit={handleSubmit} className="max-w-2xl">
        <div className="form-field-wrap">
          <FormField label="Name" name="name" value={formData.name} onChange={handleChange} />
        </div>
        <div className="form-field-wrap">
          <FormField label="Email" name="email" type="email" value={formData.email} onChange={handleChange} />
        </div>
        <div className="form-field-wrap">
          <FormField label="Message" name="message" as="textarea" value={formData.message} onChange={handleChange} />
        </div>

        <button
          ref={btnRef}
          type="submit"
          disabled={status === 'submitting'}
          className="form-field-wrap mt-8 inline-flex items-center rounded-full bg-fg px-8 py-4 text-sm font-medium text-bg transition-colors hover:bg-accent disabled:opacity-60"
        >
          {status === 'submitting' ? 'Sending…' : 'Send message'}
        </button>
      </form>

      <div
        ref={successRef}
        style={{ display: 'none' }}
        className="mt-8 flex items-center gap-3 text-accent"
      >
        <span className="h-2 w-2 rounded-full bg-accent" />
        <p className="text-sm">Thanks — your message is in. I'll get back to you soon.</p>
      </div>
    </section>
  )
}

export default ContactForm