import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap } from '../../lib/gsap'

function BioSection() {
  const sectionRef = useRef(null)

  useGSAP(
    () => {
      // Image reveal: clip-path wipe as it enters viewport
      gsap.fromTo(
        '.bio-image-mask',
        { clipPath: 'inset(100% 0% 0% 0%)' },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          duration: 1.2,
          ease: 'power4.inOut',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
          },
        }
      )

      gsap.from('.bio-image-mask img', {
        scale: 1.3,
        duration: 1.4,
        ease: 'power4.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 70%',
        },
      })

      gsap.from('.bio-paragraph', {
        opacity: 0,
        y: 40,
        duration: 0.9,
        ease: 'power3.out',
        stagger: 0.15,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 65%',
        },
      })
    },
    { scope: sectionRef }
  )

  return (
    <section ref={sectionRef} className="grid grid-cols-1 gap-12 px-6 py-24 md:grid-cols-2 md:gap-16 md:px-12 md:py-32">
      <div className="bio-image-mask overflow-hidden rounded-2xl">
        <img
          src="/images/profile.jpg"
          alt="Portrait"
          className="h-[420px] w-full object-cover md:h-[560px]"
        />
      </div>

      <div className="flex flex-col justify-center gap-6">
        <p className="bio-paragraph text-2xl font-medium leading-snug md:text-3xl">
          I'm a designer-developer hybrid who believes the best digital
          products happen when craft and code are treated as one discipline.
        </p>
        <p className="bio-paragraph text-muted leading-relaxed">
          Over the past several years I've worked across branding, product
          design, and front-end engineering — building interfaces that don't
          just look polished, but feel considered in every interaction. My
          process blends systems thinking with a genuine love for motion and
          detail.
        </p>
        <p className="bio-paragraph text-muted leading-relaxed">
          When I'm not designing or shipping code, I'm usually studying the
          small motion details on sites I admire, or prototyping something
          just for fun.
        </p>
      </div>
    </section>
  )
}

export default BioSection