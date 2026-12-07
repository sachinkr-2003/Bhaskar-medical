import { useState } from 'react'
import {
  ArrowRight,
  ChevronDown,
  Clock,
  Languages,
  MapPin,
  Menu,
  Phone,
  ShoppingCart,
  X,
} from 'lucide-react'
import { NavLink, useNavigate } from 'react-router-dom'
import { useCart } from '../context/cartStore'
import { useLanguage } from '../context/languageStore'
import { PRODUCT_CATEGORIES, STORE_INFO } from '../data/pharmacyData'
import Logo from './Logo'
import SocialLinksRow, { CategoryIcon } from './SocialIcons'

function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [dropdownOpen, setDropdownOpen] = useState(false)
  const navigate = useNavigate()
  const { totalItems, openCart } = useCart()
  const { lang, setLang, toggleLanguage, t } = useLanguage()

  const navLinks = [
    { label: t.nav.home, to: '/', end: true },
    { label: t.nav.about, to: '/about' },
    { label: t.nav.products, to: '/products', hasDropdown: true },
    { label: t.nav.stockPrice, to: '/stock-price' },
    { label: t.nav.contact, to: '/contact' },
  ]

  const desktopLinkClass = ({ isActive }) =>
    isActive
      ? 'inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-[#0B532A] to-[#136E39] px-5 py-2 font-semibold text-white shadow-sm whitespace-nowrap'
      : 'inline-flex items-center gap-1 rounded-full px-4 py-2 hover:bg-emerald-50 hover:text-[#0B4F29] transition-colors whitespace-nowrap'

  return (
    <header className="sticky top-0 z-40 shadow-sm">
      {/* Top Green Info Bar */}
      <div className="bg-gradient-to-r from-[#083F20] via-[#0D5B2E] to-[#083F20] text-white text-xs">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-2 sm:px-6">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1 text-emerald-50/95">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-emerald-300 shrink-0" />
              {STORE_INFO.address}
            </span>
            <a
              href={STORE_INFO.phoneHref}
              className="inline-flex items-center gap-1.5 hover:text-emerald-200 transition-colors"
            >
              <Phone className="h-3.5 w-3.5 text-emerald-300 shrink-0" />
              {STORE_INFO.phone}
            </a>
            <span className="hidden md:inline-flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 text-emerald-300 shrink-0" />
              {STORE_INFO.hoursShort}
            </span>
          </div>

          <div className="hidden sm:flex items-center gap-3 text-emerald-100">
            <SocialLinksRow
              linkClassName="hover:text-white transition-colors"
              iconClassName="h-3.5 w-3.5"
            />
          </div>
        </div>
      </div>

      {/* Main White Navigation */}
      <nav className="bg-white/95 backdrop-blur-md border-b border-emerald-100">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-4 py-3 sm:px-6">
          <Logo variant="dark" />

          {/* Desktop Menu — Clean Text Links */}
          <ul className="hidden lg:flex items-center gap-1.5 text-sm font-medium text-slate-700">
            {navLinks.map((item) =>
              item.hasDropdown ? (
                <li
                  key={item.to}
                  className="relative"
                  onMouseEnter={() => setDropdownOpen(true)}
                  onMouseLeave={() => setDropdownOpen(false)}
                >
                  <NavLink to={item.to} className={desktopLinkClass}>
                    {item.label}
                    <ChevronDown className="h-3.5 w-3.5 shrink-0" />
                  </NavLink>

                  {dropdownOpen && (
                    <div className="absolute left-0 top-full w-64 pt-2">
                      <div className="rounded-2xl border border-emerald-100 bg-white p-2 shadow-xl">
                        {PRODUCT_CATEGORIES.map((cat) => (
                          <button
                            key={cat.id}
                            type="button"
                            onClick={() => {
                              setDropdownOpen(false)
                              navigate(`/products?category=${cat.id}`)
                            }}
                            className="flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-xs font-medium text-slate-700 hover:bg-emerald-50 hover:text-[#0B4F29] transition-colors cursor-pointer"
                          >
                            <span className="inline-flex items-center gap-2">
                              <CategoryIcon
                                categoryId={cat.id}
                                className="h-3.5 w-3.5 text-[#15803D]"
                              />
                              <span>{cat.title}</span>
                            </span>
                            <ArrowRight className="h-3.5 w-3.5 text-emerald-600" />
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </li>
              ) : (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    end={item.end}
                    className={desktopLinkClass}
                  >
                    {item.label}
                  </NavLink>
                </li>
              )
            )}
          </ul>

          {/* Right Language Toggle, Cart & Call Now Buttons */}
          <div className="flex items-center gap-2">
            {/* Language Switch Button */}
            <button
              type="button"
              onClick={toggleLanguage}
              aria-label="Switch Language"
              title="Switch Language (English / हिन्दी)"
              className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-white px-2.5 py-1.5 text-xs font-bold text-[#0B4F29] shadow-2xs hover:bg-[#EDF9F1] transition-colors cursor-pointer"
            >
              <Languages className="h-3.5 w-3.5 text-[#15803D] shrink-0" />
              <span
                onClick={(e) => {
                  e.stopPropagation()
                  setLang('en')
                }}
                className={`rounded-full px-1.5 py-0.5 text-[11px] transition-colors ${
                  lang === 'en'
                    ? 'bg-[#0B532A] text-white'
                    : 'text-slate-600 hover:text-[#0B4F29]'
                }`}
              >
                EN
              </span>
              <span
                onClick={(e) => {
                  e.stopPropagation()
                  setLang('hi')
                }}
                className={`rounded-full px-1.5 py-0.5 text-[11px] transition-colors ${
                  lang === 'hi'
                    ? 'bg-[#0B532A] text-white'
                    : 'text-slate-600 hover:text-[#0B4F29]'
                }`}
              >
                हिं
              </span>
            </button>

            <button
              type="button"
              onClick={openCart}
              aria-label="Open Cart"
              className="relative inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-[#EDF9F1] px-3 py-1.5 sm:px-3.5 sm:py-2 text-xs font-semibold text-[#0B4F29] hover:bg-emerald-100 transition-colors cursor-pointer"
            >
              <ShoppingCart className="h-4 w-4 text-[#15803D]" />
              <span className="hidden xl:inline">{t.nav.cart}</span>
              <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[#0B532A] px-1.5 text-[11px] font-bold text-white">
                {totalItems}
              </span>
            </button>

            <a
              href={STORE_INFO.phoneHref}
              className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#0A4E27] to-[#15783E] px-4 py-2 text-xs sm:text-sm font-semibold text-white shadow-md shadow-emerald-900/15 hover:brightness-110 transition-all whitespace-nowrap"
            >
              <Phone className="h-3.5 w-3.5" />
              {t.nav.callNow}
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Toggle Menu"
              className="inline-flex lg:hidden h-10 w-10 items-center justify-center rounded-xl border border-emerald-200 text-[#0B4F29] hover:bg-emerald-50 cursor-pointer"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="lg:hidden border-t border-emerald-100 bg-white px-4 pb-4 pt-2">
            <div className="flex flex-col gap-1">
              {navLinks.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `rounded-xl px-4 py-2.5 text-sm font-medium ${
                      isActive
                        ? 'bg-[#0B532A] text-white'
                        : 'text-slate-700 hover:bg-emerald-50 hover:text-[#0B4F29]'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
              <a
                href={STORE_INFO.phoneHref}
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#0A4E27] to-[#15783E] px-5 py-2.5 text-sm font-semibold text-white"
              >
                <Phone className="h-4 w-4" />
                {t.nav.callNow} ({STORE_INFO.phone})
              </a>
            </div>
          </div>
        )}
      </nav>
    </header>
  )
}

export default Navbar
