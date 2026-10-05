import { useRef, useEffect } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap } from '../../lib/gsap'

function FormField({ label, name, type = 'text', value, onChange, as = 'input', required = false, maxLength }) {
  const underlineRef = useRef(null)
  const labelRef = useRef(null)
  const isFocused = useRef(false)

  useGSAP(() => {
    gsap.set(underlineRef.current, { scaleX: 0, transformOrigin: 'left center' })
    // if a browser/autofill already put a value in on mount, start floated — no animation
    if (value) {
      gsap.set(labelRef.current, { y: -22, scale: 0.72, color: 'var(--color-accent)' })
    }
  }, [])

  const floatLabel = () => {
    gsap.to(labelRef.current, {
      y: -22,
      scale: 0.72,
      color: 'var(--color-accent)',
      duration: 0.35,
      ease: 'power3.out',
    })
  }

  const restLabel = () => {
    gsap.to(labelRef.current, {
      y: 0,
      scale: 1,
      color: 'var(--color-muted)',
      duration: 0.3,
      ease: 'power3.inOut',
    })
  }

  useEffect(() => {
    if (value) floatLabel()
    else if (!isFocused.current) restLabel()
  }, [value])

  const handleFocus = () => {
    isFocused.current = true
    gsap.to(underlineRef.current, { scaleX: 1, duration: 0.5, ease: 'power3.out' })
    floatLabel()
  }

  const handleBlur = () => {
    isFocused.current = false
    if (!value) {
      gsap.to(underlineRef.current, { scaleX: 0, duration: 0.4, ease: 'power3.inOut' })
      restLabel()
    }
  }

  const autoCompleteMap = { name: 'name', email: 'email', message: 'off' }
  const Field = as === 'textarea' ? 'textarea' : 'input'

  return (
    <div className="relative flex flex-col pt-7 pb-2">
      <label
        ref={labelRef}
        htmlFor={name}
        style={{ transformOrigin: 'left center' }}
        className="pointer-events-none absolute left-0 top-7 text-xl text-muted md:text-2xl"
      >
        {label}
      </label>

      <Field
        id={name}
        name={name}
        type={as === 'input' ? type : undefined}
        rows={as === 'textarea' ? 4 : undefined}
        autoComplete={autoCompleteMap[name] || 'off'}
        required={required}
        maxLength={maxLength}
        value={value}
        onChange={onChange}
        onFocus={handleFocus}
        onBlur={handleBlur}
        className="relative w-full resize-none bg-transparent pb-2 text-xl outline-none md:text-2xl"
      />

      <div className="mt-2 h-px w-full bg-white/15" />
      <div ref={underlineRef} className="absolute bottom-0 left-0 h-px w-full bg-accent" />
    </div>
  )
}

export default FormField