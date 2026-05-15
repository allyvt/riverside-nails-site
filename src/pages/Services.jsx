import { Link } from 'react-router-dom'
import manicureImg from '../images/manicure.png'
import pedicureImg from '../images/pedicure.png'
import artificialNailImg from '../images/artificial-nail.png'
import waxingImg from '../images/waxing.png'
import eyelashImg from '../images/eyelash.png'
import kidServiceImg from '../images/kid-service.png'
import otherImg from '../images/other.png'

function PriceRow({ name, price, note }) {
  return (
    <div className="flex items-baseline justify-between py-2.5 border-b border-outline-variant/20 last:border-0">
      <span className="font-manrope text-sm text-on-surface">
        {name}
        {note && <span className="text-on-surface-variant/60 text-xs ml-1">({note})</span>}
      </span>
      <span className="font-manrope text-sm font-semibold text-tertiary ml-6 whitespace-nowrap">{price}</span>
    </div>
  )
}

function SectionLabel({ children }) {
  return (
    <p className="font-manrope text-[11px] font-semibold uppercase tracking-[0.2em] text-tertiary mb-4">
      {children}
    </p>
  )
}

export default function Services() {
  return (
    <main className="pt-16 md:pt-20 bg-surface">

      {/* ── Hero ─────────────────────────────────────────────────── */}
      <section className="py-20 md:py-28 bg-champagne text-center">
        <div className="section-container">
          <SectionLabel>Sanctuary Menu</SectionLabel>
          <h1 className="font-playfair text-display-lg-mobile md:text-display-lg text-primary italic">
            Refined Artistry &amp; Care
          </h1>
          <p className="font-manrope font-light text-on-surface-variant mt-5 max-w-xl mx-auto text-base leading-relaxed">
            Every service at Riverside Nails &amp; Spa is administered with thoughtful precision and a commitment to restoring your spirit. Designed to slow the pulse and elevate the senses.
          </p>
        </div>
      </section>

      {/* ── Manicures + Gel Services ─────────────────────────────── */}
      <section id="manicures" className="scroll-mt-16 md:scroll-mt-20 py-16 md:py-20 bg-surface border-t border-outline-variant/20">
        <div className="section-container">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-start">

            {/* Left: Manicures price list */}
            <div>
              <SectionLabel>Nail Services</SectionLabel>
              <h2 className="font-playfair text-headline-lg text-primary mb-6">Manicures</h2>
              <div className="mb-8">
                <PriceRow name="Classic Manicure" price="$20" />
                <PriceRow name="Deluxe Manicure" price="$30" />
                <PriceRow name="Riverside Signature" price="$40" />
                <PriceRow name="Gel Manicure" price="$35" />
              </div>
            </div>

            {/* Right: Gel Services card with image */}
            <div className="bg-champagne rounded overflow-hidden">
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={manicureImg}
                  alt="Gel nail services at Riverside Nails & Spa"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6">
                <SectionLabel>Gel Polish Only</SectionLabel>
                <h3 className="font-playfair text-headline-md text-primary mb-4">Gel Services</h3>
                <PriceRow name="Gel Polish — Hands" price="$25" />
                <PriceRow name="Gel Polish — Feet" price="$30" />
                <PriceRow name="Add French Tip" price="$5+" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Artificial Nails ─────────────────────────────────────── */}
      <section id="artificial-nails" className="scroll-mt-16 md:scroll-mt-20 bg-surface">
        {/* Dark green banner header */}
        <div className="bg-primary-container py-10 md:py-14">
          <div className="section-container">
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
              <div>
                <SectionLabel>Enhancements</SectionLabel>
                <h2 className="font-playfair text-display-lg-mobile md:text-[42px] text-white leading-tight italic">
                  Artificial Nails
                </h2>
              </div>
              <p className="font-manrope font-light text-white/60 text-sm max-w-xs">
                Sculpted to perfection — from natural acrylics to high-fashion gel extensions.
              </p>
            </div>
          </div>
        </div>

        {/* Price grid */}
        <div className="py-12 md:py-16 bg-surface">
          <div className="section-container">
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-x-10 gap-y-0">
              {[
                { name: 'Acrylic Full Set', price: '$35+' },
                { name: 'Acrylic Fill', price: '$25+' },
                { name: 'Add Gel Polish', price: '$15' },
                { name: 'Gel Powder Full Set', price: '$40+' },
                { name: 'Gel Powder Fill', price: '$30+' },
                { name: 'Pink & White Full Set', price: '$60+' },
                { name: 'Pink Fill', price: '$40+' },
                { name: 'White Fill', price: '$50+' },
                { name: 'Gel Liquid Full Set', price: '$50' },
                { name: 'Gel Liquid Fill', price: '$35' },
                { name: 'Dip Powder Full Set', price: '$40' },
                { name: 'Dip Pink & White Full Set', price: '$50' },
              ].map(({ name, price }) => (
                <PriceRow key={name} name={name} price={price} />
              ))}
            </div>
            {/* Accent image */}
            <div className="mt-10 rounded overflow-hidden luxury-shadow-sm">
              <img
                src={artificialNailImg}
                alt="Artificial nail sets at Riverside Nails & Spa"
                className="w-full h-auto block"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ── Spa Pedicures ─────────────────────────────────────────── */}
      <section id="spa-pedicures" className="scroll-mt-16 md:scroll-mt-20 py-16 md:py-20 border-t border-outline-variant/20">
        <div className="section-container">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-start">

            {/* Left: services with descriptions */}
            <div>
              <SectionLabel>Foot Rituals</SectionLabel>
              <h2 className="font-playfair text-headline-lg text-primary mb-8">Spa Pedicures</h2>
              <div className="space-y-5">
                {[
                  { name: 'Classic Pedicure', price: '$30', desc: 'Essential care — soak, trim, shape, massage, and polish.' },
                  { name: 'Classic Pedi & Mani', price: '$50', desc: 'The perfect pairing for hands and feet in one session.' },
                  { name: 'Deluxe Pedicure', price: '$40', desc: 'Classic plus exfoliation mask and extended massage.' },
                  { name: 'Riverside Pedicure', price: '$50', desc: 'Our signature ritual with botanical oils and hot towels.' },
                  { name: 'VIP Sport Pedicure', price: '$60', desc: 'Deep callus treatment with sports-grade conditioning.' },
                  { name: 'Organic Bomb Spa', price: '$70', desc: 'Effervescent organic bomb soak with nourishing mask.' },
                  { name: 'CBD Volcano Spa', price: '$75', desc: 'CBD-infused volcanic bubble soak for deep relaxation.' },
                  { name: 'Luxury Candle', price: '$95', desc: 'The ultimate — warm candle wax massage, full ritual.' },
                ].map(({ name, price, desc }) => (
                  <div key={name} className="flex items-start justify-between gap-4 pb-5 border-b border-outline-variant/20 last:border-0">
                    <div>
                      <p className="font-manrope text-sm font-semibold text-on-surface">{name}</p>
                      <p className="font-manrope text-xs font-light text-on-surface-variant mt-0.5 leading-relaxed">{desc}</p>
                    </div>
                    <span className="font-manrope text-sm font-semibold text-tertiary whitespace-nowrap mt-0.5">{price}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: image */}
            <div className="md:sticky md:top-28">
              <div className="rounded overflow-hidden aspect-[3/4] luxury-shadow-sm">
                <img
                  src={pedicureImg}
                  alt="Spa pedicure treatment at Riverside Nails & Spa"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Waxing + Eyelash Extensions ───────────────────────────── */}
      <section id="waxing" className="scroll-mt-16 md:scroll-mt-20 py-16 md:py-20 bg-champagne border-t border-outline-variant/20">
        <div className="section-container">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16">

            {/* Waxing */}
            <div>
              <div className="rounded overflow-hidden aspect-[16/7] mb-8 luxury-shadow-sm">
                <img
                  src={waxingImg}
                  alt="Waxing services at Riverside Nails & Spa"
                  className="w-full h-full object-cover"
                />
              </div>
              <SectionLabel>Smooth &amp; Precise</SectionLabel>
              <h2 className="font-playfair text-headline-lg text-primary mb-6">Waxing</h2>
              <div className="grid grid-cols-2 gap-x-8">
                <div>
                  <PriceRow name="Eyebrows" price="$10" />
                  <PriceRow name="Lip" price="$8" />
                  <PriceRow name="Chin" price="$12+" />
                  <PriceRow name="Full Face" price="$40+" />
                  <PriceRow name="Sideburns" price="$12+" />
                  <PriceRow name="Under Arms" price="$20+" />
                </div>
                <div>
                  <PriceRow name="Arms Full" price="$50+" />
                  <PriceRow name="Arms Half" price="$35+" />
                  <PriceRow name="Legs Full" price="$70+" />
                  <PriceRow name="Legs Half" price="$45+" />
                  <PriceRow name="Toes" price="$15+" />
                  <PriceRow name="Back" price="$60+" />
                </div>
              </div>
            </div>

            {/* Eyelash Extensions */}
            <div id="eyelash-extensions" className="scroll-mt-16 md:scroll-mt-20">
              <div className="rounded overflow-hidden mb-8 luxury-shadow-sm">
                <img
                  src={eyelashImg}
                  alt="Eyelash extensions at Riverside Nails & Spa"
                  className="w-full h-auto block"
                />
              </div>
              <SectionLabel>Lash Artistry</SectionLabel>
              <h2 className="font-playfair text-headline-lg text-primary mb-6">Eyelash Extensions</h2>
              <div>
                <PriceRow name="Strip Lashes" price="$20+" />
                <PriceRow name="Cluster Lashes" price="$45+" />
                <PriceRow name="Individual Lashes" price="$160+" />
                <PriceRow name="Lash Removal" price="$20" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Kids + Other Services ─────────────────────────────────── */}
      <section id="kids-services" className="scroll-mt-16 md:scroll-mt-20 py-16 md:py-20 bg-surface border-t border-outline-variant/20">
        <div className="section-container">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16">

            {/* Kids */}
            <div>
              <div className="rounded overflow-hidden aspect-[16/7] mb-8 luxury-shadow-sm">
                <img
                  src={kidServiceImg}
                  alt="Kids nail services at Riverside Nails & Spa"
                  className="w-full h-full object-cover"
                />
              </div>
              <SectionLabel>For Little Ones</SectionLabel>
              <h2 className="font-playfair text-headline-lg text-primary mb-6">Kids (10 &amp; Under)</h2>
              <div>
                <PriceRow name="Nail Polish" price="$8" />
                <PriceRow name="Toes Polish" price="$10" />
                <PriceRow name="Manicure" price="$15" />
                <PriceRow name="Pedicure" price="$25" />
                <PriceRow name="Gel Manicure" price="$30" />
                <PriceRow name="Gel Polish" price="$20" />
              </div>
            </div>

            {/* Other Services */}
            <div>
              <div className="rounded overflow-hidden mb-8 luxury-shadow-sm">
                <img
                  src={otherImg}
                  alt="Other nail services at Riverside Nails & Spa"
                  className="w-full h-auto block"
                />
              </div>
              <SectionLabel>Add-Ons &amp; Detail</SectionLabel>
              <h2 className="font-playfair text-headline-lg text-primary mb-6">Other Services</h2>
              <div>
                <PriceRow name="Nail Designs" price="$5+" />
                <PriceRow name="Polish Change — Nails" price="$10" />
                <PriceRow name="Polish Change — Toes" price="$15" />
                <PriceRow name="Removal" price="$10+" />
                <PriceRow name="Cut Down" price="$3" />
                <PriceRow name="Nail Repair" price="$3+" />
                <PriceRow name="Add French Design" price="$5+" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA ──────────────────────────────────────────────────── */}
      <section className="py-20 md:py-28 bg-primary-container text-center">
        <div className="section-container">
          <p className="font-manrope text-[11px] font-semibold uppercase tracking-[0.2em] text-tertiary-fixed/70 mb-4">
            Book an Appointment
          </p>
          <h2 className="font-playfair text-display-lg-mobile md:text-[48px] text-white italic leading-tight mb-5">
            Your journey to elegance<br className="hidden md:block" /> begins here.
          </h2>
          <p className="font-manrope font-light text-white/60 mb-10 text-sm tracking-wide">
            Call us to make an appointment:{' '}
            <a href="tel:9043885851" className="text-white/80 hover:text-tertiary-fixed transition-colors">
              904-388-5851
            </a>
          </p>
          <Link
            to="/booking"
            className="inline-block font-manrope text-xs font-semibold uppercase tracking-[0.2em] bg-tertiary-fixed text-primary px-10 py-4 rounded hover:bg-white transition-colors duration-200"
          >
            Book Appointment
          </Link>
        </div>
      </section>
    </main>
  )
}
