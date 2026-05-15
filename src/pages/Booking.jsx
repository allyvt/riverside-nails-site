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

const staff = [
  {
    name: 'Kevin',
    title: 'Nail Artist',
    bio: 'Renowned for his signature American Ombré and pink & white airbrush techniques.',
  },
  {
    name: 'Kathy',
    title: 'Senior Technician',
    bio: 'Specializes in Spa Pedicures and restorative nail rituals with organic products.',
  },
  {
    name: 'Londa',
    title: 'Nail Specialist',
    bio: 'Expert in gel extensions, dip powder, and precision nail art designs.',
  },
]

const trustBadges = [
  { icon: 'workspace_premium', label: 'Premium Care' },
  { icon: 'sanitizer', label: 'Pure Hygiene' },
  { icon: 'event_available', label: 'Instant Confirmation' },
  { icon: 'eco', label: 'Organic Options' },
]

export default function Booking() {
  return (
    <main className="pt-16 md:pt-20">
      {/* ── Section A: Hero ───────────────────────────────────────── */}
      <section className="py-20 md:py-32 bg-champagne text-center">
        <div className="section-container">
          <p className="font-manrope text-xs font-semibold uppercase tracking-[0.2em] text-tertiary mb-4">
            Reserve
          </p>
          <h1 className="font-playfair text-display-lg-mobile md:text-display-lg text-primary italic">
            Reserve Your Experience
          </h1>
          <p className="font-manrope font-light text-on-surface-variant mt-6 max-w-2xl mx-auto text-base md:text-lg leading-relaxed">
            Step into a sanctuary of restorative elegance. Every detail is curated to provide a frictionless transition from the outside world to total tranquility.
          </p>
        </div>
      </section>

      {/* ── Section B: Meet Your Specialists ─────────────────────── */}
      <section className="py-section-gap bg-surface">
        <div className="section-container">
          <div className="text-center mb-12">
            <h2 className="font-playfair text-headline-lg md:text-display-lg-mobile text-primary mb-4">
              Meet Your Specialists
            </h2>
            <div className="w-16 h-px bg-tertiary mx-auto" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {staff.map(({ name, title, bio }) => (
              <div
                key={name}
                className="text-center p-8 rounded transition-colors duration-200 hover:bg-champagne group"
              >
                {/* Circular image */}
                <div className="w-28 h-28 mx-auto rounded-full overflow-hidden mb-6 luxury-shadow-sm">
                  <PlaceholderImage
                    label={`${name} — ${title}`}
                    className="w-full h-full"
                  />
                </div>
                <h3 className="font-playfair text-headline-md text-primary mb-1">{name}</h3>
                <p className="font-manrope text-xs font-semibold uppercase tracking-[0.12em] text-tertiary mb-4">
                  {title}
                </p>
                <p className="font-manrope font-light text-on-surface-variant text-sm leading-relaxed mb-6">
                  {bio}
                </p>
                <a
                  href="#setmore-booking"
                  className="inline-block font-manrope text-xs font-semibold uppercase tracking-[0.12em] border border-tertiary text-tertiary px-6 py-2.5 rounded hover:bg-tertiary hover:text-white transition-colors duration-200"
                >
                  Book with {name}
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Section C: Setmore Booking Widget ────────────────────── */}
      <section id="setmore-booking" className="py-section-gap bg-champagne">
        <div className="section-container">
          <div className="text-center mb-10">
            <h2 className="font-playfair text-headline-lg md:text-display-lg-mobile text-primary mb-4">
              Book Your Sanctuary
            </h2>
            <p className="font-manrope font-light text-on-surface-variant max-w-xl mx-auto">
              Select your service, choose your specialist, and pick your perfect time — all in one place.
            </p>
          </div>

          {/* Widget container */}
          <div
            className="max-w-[900px] mx-auto rounded overflow-hidden"
            style={{ boxShadow: '0 8px 40px -8px rgba(27, 48, 34, 0.05)', borderRadius: '4px' }}
          >
            {/* SETMORE WIDGET PLACEHOLDER */}
            {/* Replace the iframe below with your actual Setmore embed code from: */}
            {/* Apps & Integrations → Booking Widget in your Setmore dashboard */}
            <iframe
              src="https://booking.setmore.com/scheduleappointment/REPLACE_WITH_YOUR_CODE"
              width="100%"
              height="900"
              frameBorder="0"
              style={{ border: 'none', borderRadius: '4px', display: 'block' }}
              title="Setmore Booking Widget"
            />
          </div>

          {/* Trust badges */}
          <div className="mt-16 max-w-[900px] mx-auto">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {trustBadges.map(({ icon, label }) => (
                <div key={label} className="flex flex-col items-center gap-2 text-center opacity-60">
                  <span className="material-symbols-outlined text-primary" style={{ fontSize: '22px' }}>
                    {icon}
                  </span>
                  <span className="font-manrope text-[10px] font-semibold uppercase tracking-[0.12em] text-on-surface">
                    {label}
                  </span>
                </div>
              ))}
            </div>

            {/* Fallback call line */}
            <p className="text-center font-manrope text-sm text-on-surface-variant mt-10">
              Prefer to call?{' '}
              <a
                href="tel:9043885851"
                className="text-tertiary font-semibold hover:underline"
              >
                Reach us at 904-388-5851
              </a>
            </p>
          </div>
        </div>
      </section>
    </main>
  )
}
