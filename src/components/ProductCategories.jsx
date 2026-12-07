import { ArrowRight, CheckCircle2, Sparkles, X } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useLanguage } from '../context/languageStore'
import { PRODUCT_CATEGORIES, STORE_INFO } from '../data/pharmacyData'
import { CategoryIcon, WhatsAppIcon } from './SocialIcons'

const CATEGORY_TAGS = {
  medicines: 'Rx & OTC Care',
  supplements: 'Vitamins & Immunity',
  'baby-care': 'Mother & Infant',
  'personal-care': 'Skin & Hygiene',
  healthcare: 'First Aid & Ortho',
  devices: 'Home Diagnostics',
}

function ProductCategories({ selectedCategory, onSelectCategory }) {
  const { t } = useLanguage()
  return (
    <section id="products" className="py-12 sm:py-14 bg-[#F6FBF8]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Classic Centered Section Header */}
        <div className="text-center max-w-xl mx-auto mb-8">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white border border-emerald-200 px-3 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#0D5B2E] shadow-2xs mb-2.5">
            <Sparkles className="h-3 w-3 text-[#16A34A]" />
            {t.categories.eyebrow}
          </span>

          <div className="flex items-center justify-center gap-4">
            <span className="hidden sm:block h-px w-14 md:w-24 bg-gradient-to-r from-transparent to-emerald-300" />
            <h2 className="text-2xl sm:text-[28px] font-extrabold tracking-tight text-slate-900">
              {t.categories.heading}
            </h2>
            <span className="hidden sm:block h-px w-14 md:w-24 bg-gradient-to-l from-transparent to-emerald-300" />
          </div>

          <p className="mt-1.5 text-xs sm:text-sm text-slate-600">
            {t.categories.sub}
          </p>
        </div>

        {/* Compact Classic 3x2 Professional Category Cards Grid */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {PRODUCT_CATEGORIES.map((category) => {
            const isSvg = category.image.endsWith('.svg')
            return (
              <div
                key={category.id}
                onClick={() => onSelectCategory(category)}
                className="premium-card premium-card-hover group flex flex-col overflow-hidden rounded-2xl border border-emerald-100 bg-white cursor-pointer"
              >
                {/* Compact Framed Visual — Pure Unobstructed Image */}
                <div className="h-36 w-full overflow-hidden bg-gradient-to-b from-[#F9FDFA] to-[#EDF9F1] border-b border-emerald-100/80">
                  <img
                    src={category.image}
                    alt={category.title}
                    className={
                      isSvg
                        ? 'h-full w-full object-contain p-3.5 group-hover:scale-105 transition-transform duration-300'
                        : 'h-full w-full object-cover group-hover:scale-105 transition-transform duration-300'
                    }
                  />
                </div>

                {/* Compact Classic Card Body */}
                <div className="flex flex-1 flex-col justify-between p-4">
                  <div>
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#EDF9F1] border border-emerald-200/80 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#0D5B2E] mb-1.5">
                      <CategoryIcon
                        categoryId={category.id}
                        className="h-3 w-3 text-[#16A34A]"
                      />
                      {CATEGORY_TAGS[category.id] || 'Healthcare'}
                    </span>
                    <h3 className="text-base font-bold text-slate-900 group-hover:text-[#0B532A] transition-colors">
                      {category.title}
                    </h3>
                    <p className="mt-1 text-xs text-slate-600 leading-relaxed line-clamp-2">
                      {category.description}
                    </p>
                  </div>

                  <div className="mt-3.5 pt-3 border-t border-emerald-100/80 flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#15803D]">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#22C55E]" />
                      {category.items.length} {t.categories.lines}
                    </span>

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation()
                        onSelectCategory(category)
                      }}
                      className="inline-flex items-center gap-1 rounded-full border border-[#15803D] bg-[#EDF9F1] px-3.5 py-1 text-[11px] font-semibold text-[#0B4F29] group-hover:bg-gradient-to-r group-hover:from-[#0B532A] group-hover:to-[#168C48] group-hover:text-white group-hover:border-transparent transition-all cursor-pointer"
                    >
                      {t.categories.explore}
                      <ArrowRight className="h-3 w-3" />
                    </button>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {/* Bottom Catalog CTA */}
        <div className="mt-8 text-center">
          <Link
            to="/products"
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#0B532A] to-[#168C48] px-6 py-2.5 text-xs sm:text-sm font-semibold text-white shadow-md shadow-emerald-900/15 hover:brightness-110 transition-all"
          >
            {t.categories.viewAll}
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>

      {/* Category Details Modal */}
      {selectedCategory && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 backdrop-blur-xs p-4"
          onClick={() => onSelectCategory(null)}
        >
          <div
            className="relative w-full max-w-lg overflow-hidden rounded-3xl bg-white shadow-2xl border border-emerald-100"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => onSelectCategory(null)}
              aria-label="Close modal"
              className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-slate-700 shadow hover:bg-emerald-50 cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="h-52 w-full bg-[#EDF9F1] p-4 flex items-center justify-center">
              <img
                src={selectedCategory.image}
                alt={selectedCategory.title}
                className="h-full w-full rounded-2xl object-cover"
              />
            </div>

            <div className="p-6 space-y-4">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-3 py-0.5 text-xs font-semibold text-[#0D5B2E]">
                  <CategoryIcon
                    categoryId={selectedCategory.id}
                    className="h-3.5 w-3.5 text-[#15803D]"
                  />
                  {CATEGORY_TAGS[selectedCategory.id] || 'Product Category'}
                </span>
                <h3 className="mt-2 text-2xl font-bold text-slate-900">
                  {selectedCategory.title}
                </h3>
                <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                  {selectedCategory.description}
                </p>
              </div>

              <div className="rounded-2xl bg-[#F4FBF6] border border-emerald-100 p-4 space-y-2">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#0F6934]">
                  Available In Store
                </p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {selectedCategory.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2 text-xs font-medium text-slate-700"
                    >
                      <CheckCircle2 className="h-4 w-4 text-[#16A34A] shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap gap-3 pt-1">
                <Link
                  to={`/products?category=${selectedCategory.id}`}
                  onClick={() => onSelectCategory(null)}
                  className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#0B532A] to-[#168C48] px-5 py-2.5 text-sm font-semibold text-white hover:brightness-110 transition-all"
                >
                  View Products
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href={`${STORE_INFO.whatsappHref}%20Category:%20${encodeURIComponent(
                    selectedCategory.title
                  )}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-[#15803D] px-5 py-2.5 text-sm font-semibold text-[#0B4F29] hover:bg-emerald-50 transition-all"
                >
                  <WhatsAppIcon className="h-4 w-4 text-[#16A34A]" />
                  WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}

export default ProductCategories
