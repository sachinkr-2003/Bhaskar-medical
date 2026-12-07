import {
  ChevronRight,
  Clock,
  Heart,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { useLanguage } from '../context/languageStore'
import { PRODUCT_CATEGORIES, STORE_INFO } from '../data/pharmacyData'
import Logo from './Logo'
import SocialLinksRow, { CategoryIcon, WhatsAppIcon } from './SocialIcons'

const CURRENT_YEAR = new Date().getFullYear()

function Footer() {
  const { t } = useLanguage()
  return (
    <>
      <footer className="bg-gradient-to-b from-[#0B4F29] via-[#083F20] to-[#052B15] text-white">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:py-12">
          {/* Main Footer Columns */}
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-12 items-start">
            {/* Brand Column */}
            <div className="lg:col-span-4 space-y-3">
              <Logo variant="light" />
              <p className="text-xs text-emerald-100/85 leading-relaxed max-w-sm">
                {STORE_INFO.tagline}. Committed to providing 100% genuine
                prescription medicines, wellness supplements, baby care, and
                medical devices with expert pharmacist care.
              </p>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 border border-white/15 px-3 py-1 text-[11px] font-semibold text-emerald-200">
                <ShieldCheck className="h-3.5 w-3.5 text-emerald-300" />
                DL No: {STORE_INFO.drugLicenceNo}
              </span>
            </div>

            {/* Quick Links */}
            <div className="lg:col-span-2">
              <h3 className="text-sm font-bold text-white mb-3">
                {t.footer.quickLinks}
              </h3>
              <ul className="space-y-2 text-xs text-emerald-100/85">
                {[
                  { label: t.nav.home, to: '/' },
                  { label: t.nav.about, to: '/about' },
                  { label: t.nav.products, to: '/products' },
                  { label: t.nav.stockPrice, to: '/stock-price' },
                  { label: t.nav.contact, to: '/contact' },
                ].map((link) => (
                  <li key={link.to}>
                    <Link
                      to={link.to}
                      className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
                    >
                      <ChevronRight className="h-3 w-3 text-emerald-400 shrink-0" />
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Categories */}
            <div className="lg:col-span-2">
              <h3 className="text-sm font-bold text-white mb-3">
                {t.footer.categories}
              </h3>
              <ul className="space-y-2 text-xs text-emerald-100/85">
                {PRODUCT_CATEGORIES.map((cat) => (
                  <li key={cat.id}>
                    <Link
                      to={`/products?category=${cat.id}`}
                      className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
                    >
                      <CategoryIcon
                        categoryId={cat.id}
                        className="h-3.5 w-3.5 text-emerald-300 shrink-0"
                      />
                      {cat.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Our Address & Hours */}
            <div className="lg:col-span-4 space-y-4">
              <div className="space-y-2.5">
                <h3 className="text-sm font-bold text-white">
                  {t.footer.contactHours}
                </h3>
                <div className="space-y-2 text-xs text-emerald-100/85">
                  <p className="flex items-center gap-2">
                    <MapPin className="h-3.5 w-3.5 text-emerald-300 shrink-0" />
                    {STORE_INFO.address}
                  </p>
                  <a
                    href={STORE_INFO.phoneHref}
                    className="flex items-center gap-2 hover:text-white transition-colors"
                  >
                    <Phone className="h-3.5 w-3.5 text-emerald-300 shrink-0" />
                    {STORE_INFO.phone}
                  </a>
                  <a
                    href={`mailto:${STORE_INFO.email}`}
                    className="flex items-center gap-2 hover:text-white transition-colors"
                  >
                    <Mail className="h-3.5 w-3.5 text-emerald-300 shrink-0" />
                    {STORE_INFO.email}
                  </a>
                  <p className="flex items-start gap-2">
                    <Clock className="h-3.5 w-3.5 text-emerald-300 shrink-0 mt-0.5" />
                    <span>{STORE_INFO.hoursShort}</span>
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-3 border-t border-white/10">
                <div>
                  <p className="text-[11px] font-semibold text-emerald-200 mb-1.5">
                    {t.footer.followUs}
                  </p>
                  <div className="flex items-center gap-2">
                    <SocialLinksRow
                      linkClassName="flex h-7 w-7 items-center justify-center rounded-full bg-white text-[#0B4F29] shadow hover:bg-emerald-200 transition-colors"
                      iconClassName="h-3.5 w-3.5"
                    />
                  </div>
                </div>

                <p className="font-script text-2xl font-bold leading-none text-emerald-100">
                  {t.hero.scriptTop}
                  <span className="block">{t.hero.scriptBottom}</span>
                </p>
              </div>
            </div>
          </div>

          {/* Bottom Copyright */}
          <div className="mt-8 border-t border-white/15 pt-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-emerald-100/80">
            <p>
              © {CURRENT_YEAR} {STORE_INFO.fullName}. {t.footer.rights}
            </p>
            <p>
              <Heart className="inline h-3.5 w-3.5 fill-red-500 text-red-500 mx-0.5" />{' '}
              {t.footer.designed}
            </p>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Quick Button */}
      <a
        href={STORE_INFO.whatsappHref}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on WhatsApp"
        className="fixed bottom-5 right-5 z-40 flex h-12 w-12 items-center justify-center rounded-full bg-[#25D366] text-white shadow-xl shadow-emerald-950/30 hover:scale-110 transition-transform"
      >
        <WhatsAppIcon className="h-6 w-6 text-white" />
      </a>
    </>
  )
}

export default Footer
