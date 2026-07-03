import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap } from '../../lib/gsap'

function FormField({ label, name, type = 'text', value, onChange, as = 'input' }) {
  const underlineRef = useRef(null)

  useGSAP(() => {
    gsap.set(underlineRef.current, { scaleX: 0, transformOrigin: 'left center' })
  }, [])

  const handleFocus = () => {
    gsap.to(underlineRef.current, { scaleX: 1, duration: 0.5, ease: 'power3.out' })
  }

  const handleBlur = () => {
    if (!value) {
      gsap.to(underlineRef.current, { scaleX: 0, duration: 0.4, ease: 'power3.inOut' })
    }
  }

  const Field = as === 'textarea' ? 'textarea' : 'input'

  return (
    <div className="relative flex flex-col gap-2 py-4">
      <label htmlFor={name} className="text-sm uppercase tracking-[0.15em] text-muted">
        {label}
      </label>

      <Field
        id={name}
        name={name}
        type={as === 'input' ? type : undefined}
        rows={as === 'textarea' ? 4 : undefined}
        value={value}
        onChange={onChange}
        onFocus={handleFocus}
        onBlur={handleBlur}
        className="resize-none bg-transparent py-2 text-xl outline-none placeholder:text-muted/40 md:text-2xl"
        placeholder={`Your ${label.toLowerCase()}`}
      />

      <div className="h-px w-full bg-white/15" />
      <div ref={underlineRef} className="absolute bottom-0 left-0 h-px w-full bg-accent" />
    </div>
  )
}

export default FormField