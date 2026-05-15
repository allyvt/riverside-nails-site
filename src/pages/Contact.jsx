import { Link } from 'react-router-dom'

function PlaceholderImage({ label, className = '' }) {
  return (
    <div className={`bg-champagne flex items-center justify-center ${className}`}>
      <span className="font-manrope text-xs text-on-surface-variant/50 text-center px-4 leading-relaxed">
        {label}
      </span>
    </div>
  )
}

const subjects = [
  'Manicure',
  'Pedicure',
  'Artificial Nails',
  'Waxing',
  'Eyelash Extensions',
  'Other',
]

export default function Contact() {
  return (
    <main className="pt-16 md:pt-20">
      {/* Page Hero */}
      <section className="py-16 md:py-24 bg-surface text-center">
        <div className="section-container">
          <p className="font-manrope text-xs font-semibold uppercase tracking-[0.2em] text-tertiary mb-4">
            Get in Touch
          </p>
          <h1 className="font-playfair text-display-lg-mobile md:text-display-lg text-primary">
            Connect With Us
          </h1>
          <p className="font-manrope font-light text-on-surface-variant mt-4 max-w-lg mx-auto">
            Step into a sanctuary of restorative elegance. Whether you have a question about our curated services or wish to tailor an exclusive spa day, our team is at your disposal.
          </p>
        </div>
      </section>

      {/* ── Two-column: Form + Info ───────────────────────────────── */}
      <section className="py-16 bg-surface">
        <div className="section-container">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20">

            {/* Left: Contact Form */}
            <div>
              <form
                action="https://formspree.io/f/REPLACE_WITH_YOUR_CODE"
                method="POST"
                className="space-y-8"
              >
                {/* Name + Email row */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                  <div>
                    <label className="block font-manrope text-xs font-semibold uppercase tracking-[0.1em] text-on-surface-variant mb-2">
                      Name
                    </label>
                    <input
                      type="text"
                      name="name"
                      placeholder="Taylor Thomas"
                      required
                      className="input-luxury"
                    />
                  </div>
                  <div>
                    <label className="block font-manrope text-xs font-semibold uppercase tracking-[0.1em] text-on-surface-variant mb-2">
                      Email
                    </label>
                    <input
                      type="email"
                      name="email"
                      placeholder="hello@example.com"
                      required
                      className="input-luxury"
                    />
                  </div>
                </div>

                {/* Subject */}
                <div>
                  <label className="block font-manrope text-xs font-semibold uppercase tracking-[0.1em] text-on-surface-variant mb-2">
                    Subject
                  </label>
                  <select
                    name="subject"
                    className="input-luxury cursor-pointer appearance-none"
                    defaultValue=""
                  >
                    <option value="" disabled>Select a subject</option>
                    {subjects.map(s => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </div>

                {/* Message */}
                <div>
                  <label className="block font-manrope text-xs font-semibold uppercase tracking-[0.1em] text-on-surface-variant mb-2">
                    Message
                  </label>
                  <textarea
                    name="message"
                    rows={5}
                    placeholder="Share your vision or ask us anything..."
                    required
                    className="input-luxury resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="btn-primary inline-flex items-center gap-2"
                >
                  Send Message
                  <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>arrow_forward</span>
                </button>
              </form>
            </div>

            {/* Right: Info card */}
            <div className="space-y-8">
              <div>
                <h2 className="font-playfair text-headline-md text-primary mb-3">Location</h2>
                <p className="font-manrope font-light text-on-surface-variant">
                  1620 Margaret St Ste 103<br />
                  Jacksonville, FL 32204
                </p>
              </div>

              <div>
                <h2 className="font-playfair text-headline-md text-primary mb-3">Concierge</h2>
                <a
                  href="tel:9043885851"
                  className="font-manrope text-on-surface-variant hover:text-tertiary transition-colors block"
                >
                  904-388-5851
                </a>
                <a
                  href="mailto:hello@riversidenails.com"
                  className="font-manrope font-light text-on-surface-variant hover:text-tertiary transition-colors"
                >
                  hello@riversidenails.com
                </a>
              </div>

              <div>
                <h2 className="font-playfair text-headline-md text-primary mb-3">Sanctuary Hours</h2>
                <table className="text-sm font-manrope w-full">
                  <tbody>
                    <tr>
                      <td className="py-1 text-on-surface font-medium">Mon – Sat</td>
                      <td className="py-1 text-on-surface-variant text-right">09:00 AM – 07:00 PM</td>
                    </tr>
                    <tr>
                      <td className="py-1 text-on-surface font-medium">Sunday</td>
                      <td className="py-1 text-on-surface-variant text-right">11:00 AM – 06:00 PM</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              {/* Map embed */}
              <div className="rounded overflow-hidden aspect-[4/3] luxury-shadow-sm">
                <iframe
                  src="https://maps.google.com/maps?q=1620+Margaret+St+Ste+103+Jacksonville+FL+32204&output=embed"
                  width="100%"
                  height="100%"
                  style={{ border: 'none', display: 'block' }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Riverside Nails & Spa Map"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
