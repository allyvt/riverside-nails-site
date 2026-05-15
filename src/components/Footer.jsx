import { Link } from 'react-router-dom'

const serviceLinks = [
  { label: 'Manicures', to: '/services#manicures' },
  { label: 'Spa Pedicures', to: '/services#spa-pedicures' },
  { label: 'Artificial Nails', to: '/services#artificial-nails' },
  { label: 'Waxing', to: '/services#waxing' },
]

const browseLinks = [
  { label: 'Gallery', to: '/gallery' },
  { label: 'Eyelash Extensions', to: '/services#eyelash-extensions' },
  { label: 'Kids Services', to: '/services#kids-services' },
  { label: 'Contact', to: '/contact' },
]

export default function Footer() {
  return (
    <footer className="bg-primary-container text-white">
      <div className="max-w-container mx-auto px-5 md:px-16 pt-20 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8">
          {/* Brand column */}
          <div className="md:col-span-1">
            <Link to="/">
              <span className="font-playfair text-2xl text-tertiary-fixed block mb-4">
                Riverside
              </span>
            </Link>
            <p className="text-white/60 text-sm font-manrope font-light leading-relaxed mb-6">
              Refined care for the discerning individual.
            </p>
            <p className="text-white/50 text-sm font-manrope font-light">
              1620 Margaret St, Ste 103<br />
              Jacksonville, FL 32204
            </p>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-manrope text-xs font-semibold uppercase tracking-[0.15em] text-tertiary-fixed mb-6">
              Services
            </h4>
            <ul className="space-y-3">
              {serviceLinks.map(({ label, to }) => (
                <li key={label}>
                  <Link
                    to={to}
                    className="text-white/70 text-sm font-manrope font-light hover:text-tertiary-fixed transition-colors"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Browse */}
          <div>
            <h4 className="font-manrope text-xs font-semibold uppercase tracking-[0.15em] text-tertiary-fixed mb-6">
              Explore
            </h4>
            <ul className="space-y-3">
              {browseLinks.map(({ label, to }) => (
                <li key={label}>
                  <Link
                    to={to}
                    className="text-white/70 text-sm font-manrope font-light hover:text-tertiary-fixed transition-colors"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Social */}
          <div>
            <h4 className="font-manrope text-xs font-semibold uppercase tracking-[0.15em] text-tertiary-fixed mb-6">
              Contact
            </h4>
            <a
              href="tel:9043885851"
              className="text-white/80 text-sm font-manrope hover:text-tertiary-fixed transition-colors block mb-2"
            >
              904-388-5851
            </a>
            <a
              href="mailto:hello@riversidenails.com"
              className="text-white/60 text-sm font-manrope font-light hover:text-tertiary-fixed transition-colors block mb-6"
            >
              hello@riversidenails.com
            </a>
            <div className="flex gap-3">
              <a
                href="https://www.facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 border border-white/20 flex items-center justify-center rounded-full hover:border-tertiary-fixed/60 transition-colors"
                aria-label="Facebook"
              >
                <span className="material-symbols-outlined text-sm" style={{ fontSize: '16px' }}>public</span>
              </a>
              <a
                href="https://www.google.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 border border-white/20 flex items-center justify-center rounded-full hover:border-tertiary-fixed/60 transition-colors"
                aria-label="Google"
              >
                <span className="material-symbols-outlined text-sm" style={{ fontSize: '16px' }}>travel_explore</span>
              </a>
              <a
                href="https://www.yelp.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 border border-white/20 flex items-center justify-center rounded-full hover:border-tertiary-fixed/60 transition-colors"
                aria-label="Yelp"
              >
                <span className="material-symbols-outlined text-sm" style={{ fontSize: '16px' }}>star</span>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-white/40 text-xs font-manrope">
            © {new Date().getFullYear()} Riverside Nails &amp; Spa. All Rights Reserved.
          </p>
          <p className="text-white/30 text-xs font-manrope uppercase tracking-widest">
            Restorative Elegance
          </p>
        </div>
      </div>
    </footer>
  )
}
