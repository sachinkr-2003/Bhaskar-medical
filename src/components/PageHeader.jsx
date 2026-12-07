import { ChevronRight, Home } from 'lucide-react'
import { Link } from 'react-router-dom'

function PageHeader({ title, subtitle, badge, breadcrumb }) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#0A4D27] via-[#116434] to-[#0B4B26] py-12 sm:py-14 text-white">
      {/* Subtle Ambient Emerald Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 -top-24 h-72 w-72 -translate-x-1/2 rounded-full bg-emerald-400/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-16 bottom-0 h-56 w-56 rounded-full bg-emerald-300/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-4xl px-4 sm:px-6 text-center space-y-4">
        {/* Centered Breadcrumb + Badge */}
        <div className="flex flex-wrap items-center justify-center gap-3">
          <nav
            aria-label="Breadcrumb"
            className="inline-flex items-center gap-1.5 rounded-full bg-black/15 border border-white/15 px-3.5 py-1 text-xs font-medium text-emerald-100"
          >
            <Link
              to="/"
              className="inline-flex items-center gap-1 hover:text-white transition-colors"
            >
              <Home className="h-3.5 w-3.5 text-emerald-300" />
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-emerald-300" />
            <span className="text-white font-semibold">
              {breadcrumb || title}
            </span>
          </nav>

          {badge && (
            <span className="inline-flex items-center rounded-full bg-white/15 border border-white/25 px-3.5 py-1 text-xs font-semibold text-emerald-100">
              {badge}
            </span>
          )}
        </div>

        {/* Classic Centered Title with Side Divider Lines */}
        <div className="flex items-center justify-center gap-4 pt-1">
          <span className="hidden sm:block h-px w-16 md:w-24 bg-gradient-to-r from-transparent to-emerald-300/70" />
          <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-[42px]">
            {title}
          </h1>
          <span className="hidden sm:block h-px w-16 md:w-24 bg-gradient-to-l from-transparent to-emerald-300/70" />
        </div>

        {subtitle && (
          <p className="mx-auto max-w-2xl text-sm sm:text-base text-emerald-100/90 leading-relaxed">
            {subtitle}
          </p>
        )}

        <p className="font-script text-2xl sm:text-[28px] font-bold text-emerald-200 pt-1">
          Stay Healthy, Stay Happy
        </p>
      </div>
    </section>
  )
}

export default PageHeader
