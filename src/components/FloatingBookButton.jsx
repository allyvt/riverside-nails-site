import { Link } from 'react-router-dom'

export default function FloatingBookButton() {
  return (
    <div className="fixed bottom-6 right-5 z-40 md:hidden">
      <Link
        to="/booking"
        className="flex items-center gap-2 bg-primary text-white font-manrope text-xs font-semibold uppercase tracking-[0.15em] px-6 py-3 rounded-full luxury-shadow-sm hover:bg-primary-container transition-colors duration-200"
      >
        <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>calendar_month</span>
        Book Now
      </Link>
    </div>
  )
}
