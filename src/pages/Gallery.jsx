import { Link } from 'react-router-dom'

import nail01 from '../images/nail01.png'
import nail02 from '../images/nail02.png'
import nail03 from '../images/naill03.png'
import nail04 from '../images/nail04.png'
import nail05 from '../images/nail05.png'
import nail1 from '../images/nail1.png'
import nail2 from '../images/nail2.png'
import nail3 from '../images/nail3.png'
import nail4 from '../images/nail4.png'
import nail7 from '../images/nail7.png'
import nail9 from '../images/nail9.png'
import nail10 from '../images/nail10.png'

const nailImages = [
  nail01, nail02, nail03, nail04, nail05,
  nail1, nail2, nail3, nail4, nail7, nail9, nail10,
]

export default function Gallery() {
  return (
    <main className="pt-16 md:pt-20">
      {/* Page Hero */}
      <section className="py-20 md:py-28 bg-champagne text-center">
        <div className="section-container">
          <p className="font-manrope text-xs font-semibold uppercase tracking-[0.2em] text-tertiary mb-4">
            Portfolio
          </p>
          <h1 className="font-playfair text-display-lg-mobile md:text-display-lg text-primary italic leading-tight">
            Visual Narrative: Curated Moments<br className="hidden md:block" /> of Restorative Elegance
          </h1>
        </div>
      </section>

      {/* Image Grid */}
      <section className="py-section-gap bg-surface">
        <div className="section-container">
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-4">
            {nailImages.map((src, i) => (
              <div
                key={i}
                className="break-inside-avoid mb-4 group cursor-pointer overflow-hidden rounded"
              >
                <img
                  src={src}
                  alt=""
                  className="w-full h-auto block transition-transform duration-500 group-hover:scale-105"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-20 bg-champagne text-center border-t border-outline-variant/20">
        <div className="section-container">
          <p className="font-manrope text-xs font-semibold uppercase tracking-[0.2em] text-tertiary mb-4">
            Your turn
          </p>
          <h2 className="font-playfair text-display-lg-mobile text-primary italic mb-8">
            Ready to define your own palette?
          </h2>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link to="/booking" className="btn-primary">
              Book Your Experience
            </Link>
            <Link to="/services" className="btn-ghost">
              View Service Menu
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}
