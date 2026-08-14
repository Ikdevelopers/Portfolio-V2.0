import { Link } from 'react-router-dom'

const SOCIAL_LINKS = [
  { label: 'GitHub', url: 'https://github.com/Ikdevelopers' },
  { label: 'LinkedIn', url: 'https://linkedin.com/in/yourprofile' },
  { label: 'Fiverr', url: 'https://fiverr.com/yourprofile' },
  { label: 'Email', url: 'mailto:your@email.com' },
]

const NAV_LINKS = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Work', path: '/Work' },
  { label: 'Contact', path: '/contact' },
]

function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-[var(--color-border)] px-6 pb-10 pt-20 md:px-12">

      {/* Big outlined name — the "Outlined Footer" treatment */}
      <div className="mb-16 overflow-hidden">
        <h2
          className="select-none font-bold leading-none tracking-tight text-transparent"
          style={{
            fontSize: 'clamp(4rem, 15vw, 14rem)',
            WebkitTextStroke: '1px var(--color-accent)',
          }}
        >
          Ikrama.
        </h2>
      </div>

      {/* Main footer grid */}
      <div className="grid grid-cols-2 gap-12 md:grid-cols-4">

        {/* Tagline */}
        <div className="col-span-2">
          <p className="max-w-xs text-2xl text-muted">
            Building fast, thoughtful digital experiences — one pixel at a time.
          </p>
          <p className="mt-4 text-lg text-accent">
            Available for freelance & full-time roles.
          </p>
        </div>

        {/* Nav links */}
        <div>
          <p className="mb-4 text-base uppercase tracking-[0.2em] text-muted">Navigation</p>
          <ul className="flex flex-col gap-3">
            {NAV_LINKS.map((link) => (
              <li key={link.path}>
                <Link
                  to={link.path}
                  className="text-lg text-fg transition-colors hover:text-accent"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Social links */}
        <div>
          <p className="mb-4 text-base uppercase tracking-[0.2em] text-muted">Find me on</p>
          <ul className="flex flex-col gap-3">
            {SOCIAL_LINKS.map((link) => (
              <li key={link.label}>
                <a
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-lg text-fg transition-colors hover:text-accent"
                >
                  {link.label} ↗
                </a>
              </li>
            ))}
          </ul>
        </div>

      </div>

      {/* Bottom bar */}
      <div className="mt-16 flex flex-col gap-2 border-t border-[var(--color-border)] pt-8 md:flex-row md:items-center md:justify-between">
        <p className="text-lg text-muted">© {new Date().getFullYear()} Ikrama Sattar. All rights reserved.</p>
        <p className="text-lg text-muted">Built with React + GSAP</p>
      </div>

    </footer>
  )
}

export default Footer