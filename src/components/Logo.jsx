import { Link } from 'react-router-dom'

function Logo({ variant = 'dark' }) {
  const isLight = variant === 'light'

  return (
    <Link to="/" className="inline-flex items-center gap-2.5 group shrink-0">
      <div className="relative flex h-10 w-10 items-center justify-center">
        <svg
          viewBox="0 0 48 48"
          className="h-10 w-10 transition-transform duration-300 group-hover:scale-105"
          aria-hidden="true"
        >
          {/* Medical Cross */}
          <path
            d="M19 6h10a2 2 0 0 1 2 2v8h8a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-8v8a2 2 0 0 1-2 2H19a2 2 0 0 1-2-2v-8H9a2 2 0 0 1-2-2V18a2 2 0 0 1 2-2h8V8a2 2 0 0 1 2-2Z"
            fill={isLight ? '#FFFFFF' : '#0B5D2E'}
          />
          {/* Left & Right Accent Leaves */}
          <path
            d="M6 27c5 0 11 4 14 11-7 1-13-4-14-11Z"
            fill={isLight ? '#4ADE80' : '#22C55E'}
          />
          <path
            d="M42 27c-5 0-11 4-14 11 7 1 13-4 14-11Z"
            fill={isLight ? '#86EFAC' : '#16A34A'}
          />
        </svg>
      </div>
      <div className="leading-tight">
        <span
          className={`block text-xl font-extrabold tracking-tight ${
            isLight ? 'text-white' : 'text-[#0B4F29]'
          }`}
        >
          City Care
        </span>
        <span
          className={`block text-[11px] font-semibold tracking-wide ${
            isLight ? 'text-emerald-200' : 'text-[#157F3D]'
          }`}
        >
          Medical Store
        </span>
      </div>
    </Link>
  )
}

export default Logo
