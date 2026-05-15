import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import heroImg from '../images/hero.png'
import manicureImg from '../images/manicure.png'
import kidServiceImg from '../images/kid-service.png'
import pedicureImg from '../images/pedicure.png'
import artificialNailImg from '../images/artificial-nail.png'
import waxingImg from '../images/waxing.png'
import placeImg from '../images/place.png'

const testimonials = [
  {
    text: "This isn't my usual nail salon but I was in the area and decided to give them a try. So glad I did! Kevin was awesome! He did such a fabulous job with my American Ombré nails. I will definitely be making this my new salon!",
    author: 'Heather Addison',
  },
  {
    text: "After taking two years off I started getting my nails done again. I tried two other places and am glad I found Kevin. He does a beautiful pink and white airbrush ombre that is nice and smooth and my nails are strong and have great shape.",
    author: 'Jan Hirabayashi',
  },
]

const services = [
  {
    label: 'Manicures',
    description: 'Classic to Riverside Signature — curated care for every hand.',
    gridClass: 'md:col-span-2',
    aspectClass: 'aspect-[16/9] md:aspect-[16/7]',
    image: manicureImg,
  },
  {
    label: 'Kids Services',
    description: 'Gentle, playful nail care for our youngest guests.',
    gridClass: 'md:col-span-1',
    aspectClass: 'aspect-[4/3]',
    image: kidServiceImg,
  },
  {
    label: 'Spa Pedicures',
    description: 'From Classic to CBD Volcano — restorative rituals from sole to soul.',
    gridClass: 'md:col-span-1',
    aspectClass: 'aspect-[4/3]',
    image: pedicureImg,
  },
  {
    label: 'Artificial Nails',
    description: 'Acrylic, gel powder, dip, and more — sculpted to perfection.',
    gridClass: 'md:col-span-1',
    aspectClass: 'aspect-[4/3]',
    image: artificialNailImg,
  },
  {
    label: 'Waxing',
    description: 'Precise, gentle hair removal for a flawlessly smooth finish.',
    gridClass: 'md:col-span-1',
    aspectClass: 'aspect-[4/3]',
    image: waxingImg,
  },
]

function PlaceholderImage({ label, className = '' }) {
  return (
    <div className={`bg-champagne flex items-center justify-center ${className}`}>
      <span className="font-manrope text-xs text-on-surface-variant/50 text-center px-4 leading-relaxed">
        {label}
      </span>
    </div>
  )
}

export default function Home() {
  const [current, setCurrent] = useState(0)
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    const interval = setInterval(() => {
      setVisible(false)
      setTimeout(() => {
        setCurrent(prev => (prev + 1) % testimonials.length)
        setVisible(true)
      }, 500)
    }, 6000)
    return () => clearInterval(interval)
  }, [])

  return (
    <main>
      {/* ── Hero ─────────────────────────────────────────────────── */}
      <section className="relative h-screen min-h-[600px] flex items-center overflow-hidden pt-16 md:pt-20">
        <img
          src={heroImg}
          alt="Luxury nail salon interior — Riverside Nails & Spa"
          className="absolute inset-0 w-full h-full object-cover animate-hero-reveal"
        />
        {/* dark gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-primary/80 via-primary/60 to-transparent" />

        <div className="relative z-10 section-container w-full">
          <div className="max-w-xl">
            <p className="font-manrope text-xs font-semibold uppercase tracking-[0.2em] text-tertiary-fixed mb-6">
              Jacksonville, FL
            </p>
            <h1 className="font-playfair text-display-lg-mobile md:text-display-lg text-white leading-tight mb-6 italic">
              Escape to Your<br />Riverside Sanctuary
            </h1>
            <p className="font-manrope font-light text-white/80 text-base md:text-lg leading-relaxed mb-10 max-w-sm">
              A restorative nail experience curated for the discerning individual. Where luxury meets quiet calm.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/booking" className="btn-primary">
                Reserve Service
              </Link>
              <Link
                to="/services"
                className="font-manrope text-xs font-semibold uppercase tracking-[0.15em] text-white border border-white/50 px-8 py-3 rounded hover:bg-white/10 transition-all duration-200"
              >
                View Services
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── Signature Services Bento Grid ────────────────────────── */}
      <section className="py-section-gap bg-surface">
        <div className="section-container">
          <div className="text-center mb-14">
            <p className="font-manrope text-xs font-semibold uppercase tracking-[0.2em] text-tertiary mb-3">
              What We Offer
            </p>
            <h2 className="font-playfair text-headline-lg md:text-display-lg-mobile text-primary">
              Signature Services
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {services.map(({ label, description, gridClass, aspectClass, image }, i) => (
              <div
                key={label}
                className={`service-card group overflow-hidden rounded cursor-pointer ${gridClass}`}
              >
                <div className={`overflow-hidden ${aspectClass}`}>
                  <img
                    src={image}
                    alt={`${label} — Riverside Nails & Spa`}
                    className="w-full h-full object-cover service-card-img transition-transform duration-500 animate-fade-up"
                    style={{ animationDelay: `${i * 100}ms` }}
                  />
                </div>
                <div className="pt-4 pb-2 px-1">
                  <h3 className="font-playfair text-headline-md text-primary mb-1">
                    {label}
                  </h3>
                  <p className="font-manrope font-light text-on-surface-variant text-sm mb-3">
                    {description}
                  </p>
                  <Link
                    to="/services"
                    className="font-manrope text-xs font-semibold uppercase tracking-[0.12em] text-tertiary border-b border-tertiary/40 pb-px hover:border-tertiary transition-colors"
                  >
                    Explore Options
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Your Sanctuary of Color ───────────────────────────────── */}
      <section className="py-section-gap bg-champagne">
        <div className="section-container">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20 items-center">
            {/* Left: info */}
            <div>
              <p className="font-manrope text-xs font-semibold uppercase tracking-[0.2em] text-tertiary mb-4">
                Find Us
              </p>
              <h2 className="font-playfair text-headline-lg md:text-display-lg-mobile text-primary mb-8">
                Your Sanctuary<br />of Color
              </h2>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <span className="material-symbols-outlined text-tertiary mt-0.5" style={{ fontSize: '20px' }}>location_on</span>
                  <div>
                    <p className="font-manrope text-xs font-semibold uppercase tracking-[0.1em] text-on-surface-variant mb-1">
                      Location
                    </p>
                    <p className="font-manrope font-light text-on-surface">
                      1620 Margaret St, Ste 103<br />
                      Jacksonville, FL 32204
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <span className="material-symbols-outlined text-tertiary mt-0.5" style={{ fontSize: '20px' }}>schedule</span>
                  <div>
                    <p className="font-manrope text-xs font-semibold uppercase tracking-[0.1em] text-on-surface-variant mb-1">
                      Hours
                    </p>
                    <p className="font-manrope font-light text-on-surface">
                      Mon – Sat &nbsp; 10:00 AM – 7:00 PM<br />
                      Sunday &nbsp;&nbsp;&nbsp;&nbsp;&nbsp; 11:30 AM – 6:00 PM
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <span className="material-symbols-outlined text-tertiary mt-0.5" style={{ fontSize: '20px' }}>call</span>
                  <div>
                    <p className="font-manrope text-xs font-semibold uppercase tracking-[0.1em] text-on-surface-variant mb-1">
                      Phone
                    </p>
                    <a
                      href="tel:9043885851"
                      className="font-manrope font-light text-on-surface hover:text-tertiary transition-colors"
                    >
                      904-388-5851
                    </a>
                  </div>
                </div>
              </div>

              <div className="mt-10">
                <Link to="/booking" className="btn-primary">
                  Book an Appointment
                </Link>
              </div>
            </div>

            {/* Right: image */}
            <div className="rounded overflow-hidden luxury-shadow">
              <img
                src={placeImg}
                alt="Riverside Nails & Spa — Jacksonville, FL"
                className="w-full h-auto block"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ── Testimonials ─────────────────────────────────────────── */}
      <section className="py-section-gap bg-champagne border-t border-outline-variant/20">
        <div className="section-container">
          <div className="max-w-2xl mx-auto text-center">
            <p className="font-manrope text-xs font-semibold uppercase tracking-[0.2em] text-tertiary mb-8">
              Client Stories
            </p>

            <div
              style={{ transition: 'opacity 0.5s ease, transform 0.5s ease' }}
              className={`${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'}`}
            >
              <blockquote className="font-playfair italic text-xl md:text-2xl text-primary leading-relaxed mb-8">
                &ldquo;{testimonials[current].text}&rdquo;
              </blockquote>
              <p className="font-manrope text-xs font-semibold uppercase tracking-[0.15em] text-tertiary">
                — {testimonials[current].author}
              </p>
            </div>

            {/* Dot indicators */}
            <div className="flex items-center justify-center gap-2 mt-10">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => { setVisible(false); setTimeout(() => { setCurrent(i); setVisible(true) }, 300) }}
                  className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${
                    i === current ? 'bg-tertiary w-4' : 'bg-tertiary/30'
                  }`}
                  aria-label={`Testimonial ${i + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Reserve Your Sanctuary CTA ───────────────────────────── */}
      <section className="py-20 bg-primary-container">
        <div className="section-container">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <div>
              <h2 className="font-playfair text-headline-lg md:text-display-lg-mobile text-white mb-3">
                Reserve Your Sanctuary
              </h2>
              <p className="font-manrope font-light text-white/70 text-base max-w-md">
                Step into a world of restorative elegance. Your perfect appointment is just one click away.
              </p>
            </div>
            <Link
              to="/booking"
              className="flex-shrink-0 font-manrope text-xs font-semibold uppercase tracking-[0.2em] text-primary bg-tertiary-fixed px-10 py-4 rounded hover:bg-white transition-colors duration-200 whitespace-nowrap"
            >
              Book Now
            </Link>
          </div>
        </div>
      </section>

      {/* ── Location & Hours + Map ────────────────────────────────── */}
      <section className="py-section-gap bg-surface">
        <div className="section-container">
          <div className="text-center mb-14">
            <p className="font-manrope text-xs font-semibold uppercase tracking-[0.2em] text-tertiary mb-3">
              Visit Us
            </p>
            <h2 className="font-playfair text-headline-lg md:text-display-lg-mobile text-primary">
              Location &amp; Hours
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
            {/* Info */}
            <div className="space-y-10">
              <div>
                <h3 className="font-playfair text-headline-md text-primary mb-3">Address</h3>
                <p className="font-manrope font-light text-on-surface-variant">
                  1620 Margaret St, Ste 103<br />
                  Jacksonville, FL 32204
                </p>
              </div>

              <div>
                <h3 className="font-playfair text-headline-md text-primary mb-3">Hours</h3>
                <table className="w-full text-sm font-manrope">
                  <tbody className="divide-y divide-outline-variant/30">
                    {[
                      ['Monday', '10:00 AM – 7:00 PM'],
                      ['Tuesday', '10:00 AM – 7:00 PM'],
                      ['Wednesday', '10:00 AM – 7:00 PM'],
                      ['Thursday', '10:00 AM – 7:00 PM'],
                      ['Friday', '10:00 AM – 7:00 PM'],
                      ['Saturday', '10:00 AM – 7:00 PM'],
                      ['Sunday', '11:30 AM – 6:00 PM'],
                    ].map(([day, hours]) => (
                      <tr key={day}>
                        <td className="py-2.5 font-semibold text-on-surface">{day}</td>
                        <td className="py-2.5 text-on-surface-variant text-right">{hours}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div>
                <h3 className="font-playfair text-headline-md text-primary mb-3">Concierge</h3>
                <a href="tel:9043885851" className="font-manrope text-on-surface-variant hover:text-tertiary transition-colors block mb-1">
                  904-388-5851
                </a>
                <a href="mailto:hello@riversidenails.com" className="font-manrope font-light text-on-surface-variant hover:text-tertiary transition-colors">
                  hello@riversidenails.com
                </a>
              </div>
            </div>

            {/* Map */}
            <div className="rounded overflow-hidden luxury-shadow-sm aspect-[4/3] md:aspect-auto md:h-[450px]">
              <iframe
                src="https://maps.google.com/maps?q=1620+Margaret+St+Ste+103+Jacksonville+FL+32204&output=embed"
                width="100%"
                height="100%"
                style={{ border: 'none', display: 'block' }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Riverside Nails & Spa Location"
              />
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
