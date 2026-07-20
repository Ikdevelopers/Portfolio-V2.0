import ContactHero from '../components/contact/ContactHero'
import ContactForm from '../components/contact/ContactForm'
import ContactInfo from '../components/contact/ContactInfo'

function Contact() {
  return (
    <>
      <ContactHero />
      <section className="grid grid-cols-1 gap-16 border-t border-[var(--color-border)] px-6 py-16 md:grid-cols-5 md:gap-16 md:px-12 md:py-24">
        <div className="md:col-span-3">
          <ContactForm />
        </div>
        <div className="md:col-span-2">
          <ContactInfo />
        </div>
      </section>
    </>
  )
}

export default Contact