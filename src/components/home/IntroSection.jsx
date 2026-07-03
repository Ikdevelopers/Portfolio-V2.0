import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap, SplitText } from '../../lib/gsap'

function IntroSection() {
  const sectionRef = useRef(null)

  useGSAP(
    () => {
      const split = SplitText.create('.intro-text', {
        type: 'words',
        wordsClass: 'intro-word',
      })

      gsap.set(split.words, { opacity: 0.15 })

      gsap.to(split.words, {
        opacity: 1,
        stagger: 0.05,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 75%',
          end: 'bottom 40%',
          scrub: 0.5,
        },
      })

      return () => split.revert()
    },
    { scope: sectionRef }
  )

  return (
    <section ref={sectionRef} className="px-6 py-32 md:px-12 md:py-48">
      <p className="intro-text max-w-4xl text-display-md font-medium leading-tight">
        I build fast, thoughtful interfaces where design and engineering meet —
        blending clean systems with motion that feels alive, for brands that want to stand out.
      </p>
    </section>
  )
}

export default IntroSection