import { useState } from 'react'
import {
  CheckCircle2,
  ClipboardCheck,
  LayoutGrid,
  Minus,
  PackageCheck,
  Phone,
  Plus,
  Search,
  ShieldCheck,
  ShoppingCart,
} from 'lucide-react'
import { useSearchParams } from 'react-router-dom'
import PageHeader from '../components/PageHeader'
import { CategoryIcon, WhatsAppIcon } from '../components/SocialIcons'
import { useCart } from '../context/cartStore'
import {
  CARE_BUNDLES,
  CATALOG_PRODUCTS,
  PRODUCT_CATEGORIES,
  STORE_INFO,
} from '../data/pharmacyData'

function ProductsPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const activeCategory = searchParams.get('category') || 'all'
  const [query, setQuery] = useState('')
  const { items, addToCart, updateQuantity, openCart } = useCart()

  const getCartQuantity = (productId) => {
    const found = items.find((item) => item.id === productId)
    return found ? found.quantity : 0
  }

  const handleCategoryChange = (categoryId) => {
    if (categoryId === 'all') {
      setSearchParams({})
    } else {
      setSearchParams({ category: categoryId })
    }
  }

  const filteredProducts = CATALOG_PRODUCTS.filter((product) => {
    const matchesCat =
      activeCategory === 'all' || product.categoryId === activeCategory
    const q = query.trim().toLowerCase()
    const matchesQuery =
      !q ||
      product.name.toLowerCase().includes(q) ||
      product.summary.toLowerCase().includes(q) ||
      product.categoryLabel.toLowerCase().includes(q)
    return matchesCat && matchesQuery
  })

  const currentCatDetails = PRODUCT_CATEGORIES.find(
    (c) => c.id === activeCategory
  )

  return (
    <>
      <PageHeader
        breadcrumb="Products"
        badge="100% Genuine Healthcare Range"
        title="Our Products"
        subtitle="Browse medicines, supplements, baby care, personal care, healthcare essentials, and certified medical devices."
      />

      <section className="py-10 bg-[#F6FBF8]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 space-y-8">
          {/* Search & Category Tabs */}
          <div className="premium-card rounded-3xl border border-emerald-100 bg-white p-5 space-y-4">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search medicines, vitamins, baby care, BP monitor..."
                  className="w-full rounded-full border border-emerald-200 bg-[#F6FBF8] pl-10 pr-4 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 focus:border-[#15803D] focus:bg-white focus:outline-none"
                />
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={openCart}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-[#15803D] bg-[#EDF9F1] px-4 py-2.5 text-xs font-semibold text-[#0B4F29] hover:bg-emerald-100 transition-all cursor-pointer"
                >
                  <ShoppingCart className="h-4 w-4 text-[#15803D]" />
                  View Cart ({items.reduce((s, i) => s + i.quantity, 0)})
                </button>

                <a
                  href={STORE_INFO.whatsappHref}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#0B532A] to-[#168C48] px-5 py-2.5 text-xs font-semibold text-white shadow hover:brightness-110 transition-all"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  Send Prescription on WhatsApp
                </a>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => handleCategoryChange('all')}
                className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
                  activeCategory === 'all'
                    ? 'bg-[#0B532A] text-white shadow-sm'
                    : 'bg-[#EDF9F1] text-[#0B4F29] hover:bg-emerald-100'
                }`}
              >
                <LayoutGrid className="h-3.5 w-3.5" />
                All Categories ({CATALOG_PRODUCTS.length})
              </button>
              {PRODUCT_CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => handleCategoryChange(cat.id)}
                  className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
                    activeCategory === cat.id
                      ? 'bg-[#0B532A] text-white shadow-sm'
                      : 'bg-[#EDF9F1] text-[#0B4F29] hover:bg-emerald-100'
                  }`}
                >
                  <CategoryIcon categoryId={cat.id} className="h-3.5 w-3.5" />
                  {cat.title}
                </button>
              ))}
            </div>
          </div>

          {/* Active Category Overview Banner */}
          {currentCatDetails && (
            <div className="premium-card rounded-3xl border border-emerald-100 bg-gradient-to-r from-[#EAF8EF] to-white p-6 flex flex-col md:flex-row items-center gap-6">
              <img
                src={currentCatDetails.image}
                alt={currentCatDetails.title}
                className="h-28 w-40 rounded-2xl bg-white object-cover border border-emerald-100 shrink-0"
              />
              <div className="flex-1 space-y-2">
                <h2 className="text-xl font-bold text-[#0B4F29]">
                  {currentCatDetails.title}
                </h2>
                <p className="text-sm text-slate-600">
                  {currentCatDetails.description}
                </p>
                <div className="flex flex-wrap gap-x-5 gap-y-1 pt-1">
                  {currentCatDetails.items.map((item) => (
                    <span
                      key={item}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-700"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5 text-[#16A34A]" />
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Product Grid */}
          {filteredProducts.length === 0 ? (
            <div className="rounded-3xl border border-emerald-100 bg-white p-12 text-center space-y-3">
              <p className="text-lg font-bold text-slate-800">
                No matching products found
              </p>
              <p className="text-sm text-slate-500">
                Call or WhatsApp us directly — we can arrange almost any
                prescribed medicine!
              </p>
              <a
                href={STORE_INFO.phoneHref}
                className="inline-flex items-center gap-2 rounded-full bg-[#0B532A] px-5 py-2.5 text-xs font-semibold text-white"
              >
                <Phone className="h-4 w-4" />
                Call {STORE_INFO.phone}
              </a>
            </div>
          ) : (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {filteredProducts.map((product) => {
                const qty = getCartQuantity(product.id)
                return (
                  <div
                    key={product.id}
                    className="premium-card premium-card-hover group flex flex-col overflow-hidden rounded-3xl border border-emerald-100 bg-white"
                  >
                    <div className="flex items-center justify-between gap-2 px-4 pt-3.5 bg-white">
                      <span className="inline-flex items-center gap-1 rounded-full bg-[#EDF9F1] border border-emerald-200 px-3 py-0.5 text-[11px] font-semibold text-[#0B532A]">
                        <CategoryIcon
                          categoryId={product.categoryId}
                          className="h-3 w-3 text-[#16A34A]"
                        />
                        {product.badge}
                      </span>
                      <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[10px] font-medium text-slate-600">
                        {product.packInfo}
                      </span>
                    </div>

                    <div className="h-44 bg-white px-4 py-3 flex items-center justify-center border-b border-emerald-50">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="h-full w-full rounded-2xl object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>

                    <div className="flex flex-1 flex-col justify-between bg-gradient-to-b from-white to-[#F2FBF5] p-5 space-y-4">
                      <div>
                        <p className="text-[11px] font-semibold uppercase tracking-wider text-[#15803D]">
                          {product.categoryLabel}
                        </p>
                        <h3 className="mt-1 text-base font-bold text-slate-900">
                          {product.name}
                        </h3>
                        <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">
                          {product.summary}
                        </p>
                      </div>

                      <div className="flex items-center justify-between gap-3 pt-3 border-t border-emerald-100">
                        <div>
                          <div className="flex items-baseline gap-1.5">
                            <span className="text-lg font-extrabold text-[#0B532A]">
                              ₹{product.price}
                            </span>
                            {product.mrp && (
                              <span className="text-xs text-slate-400 line-through">
                                ₹{product.mrp}
                              </span>
                            )}
                          </div>
                          <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-[#15803D]">
                            <CheckCircle2 className="h-3 w-3" />
                            In Stock
                          </span>
                        </div>

                        {qty > 0 ? (
                          <div className="inline-flex items-center rounded-full border border-[#0B532A] bg-[#0B532A] text-white shadow-sm">
                            <button
                              type="button"
                              onClick={() => updateQuantity(product.id, -1)}
                              aria-label="Decrease quantity"
                              className="px-2.5 py-1.5 hover:bg-white/15 rounded-l-full cursor-pointer"
                            >
                              <Minus className="h-3.5 w-3.5" />
                            </button>
                            <span className="px-2 text-xs font-bold">
                              {qty}
                            </span>
                            <button
                              type="button"
                              onClick={() => updateQuantity(product.id, 1)}
                              aria-label="Increase quantity"
                              className="px-2.5 py-1.5 hover:bg-white/15 rounded-r-full cursor-pointer"
                            >
                              <Plus className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        ) : (
                          <button
                            type="button"
                            onClick={() => addToCart(product)}
                            className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#0E6031] to-[#178445] px-4 py-2 text-xs font-semibold text-white shadow-xs hover:brightness-110 active:scale-95 transition-all cursor-pointer"
                          >
                            <ShoppingCart className="h-3.5 w-3.5" />
                            Add to Cart
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </div>
      </section>

      {/* Monthly Care Bundles */}
      <section className="py-12 bg-white border-y border-emerald-100">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 space-y-6">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
              Curated Monthly Care Bundles
            </h2>
            <p className="mt-1.5 text-sm text-slate-600">
              Save time with ready-to-order family health kits verified by our
              pharmacists.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {CARE_BUNDLES.map((bundle) => {
              const qty = getCartQuantity(bundle.id)
              return (
                <div
                  key={bundle.id}
                  className="premium-card rounded-3xl border border-emerald-100 bg-gradient-to-b from-[#F7FCF9] to-[#EDF9F1] p-6 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="inline-block rounded-full bg-white border border-emerald-200 px-2.5 py-0.5 text-[10px] font-semibold text-[#0D5B2E]">
                        {bundle.packInfo}
                      </span>
                      <div className="flex items-baseline gap-1.5">
                        <span className="text-base font-extrabold text-[#0B532A]">
                          ₹{bundle.price}
                        </span>
                        <span className="text-xs text-slate-400 line-through">
                          ₹{bundle.mrp}
                        </span>
                      </div>
                    </div>

                    <h3 className="text-lg font-bold text-[#0B4F29]">
                      {bundle.title}
                    </h3>
                    <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">
                      {bundle.subtitle}
                    </p>
                    <ul className="mt-4 space-y-2 border-t border-emerald-200/60 pt-4">
                      {bundle.items.map((item) => (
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

                  {qty > 0 ? (
                    <div className="mt-5 flex items-center justify-between rounded-full bg-[#0B532A] px-4 py-2 text-white">
                      <span className="text-xs font-semibold">
                        Added in Cart ({qty})
                      </span>
                      <div className="inline-flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => updateQuantity(bundle.id, -1)}
                          aria-label="Decrease bundle quantity"
                          className="p-1 hover:bg-white/15 rounded-full cursor-pointer"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => updateQuantity(bundle.id, 1)}
                          aria-label="Increase bundle quantity"
                          className="p-1 hover:bg-white/15 rounded-full cursor-pointer"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => addToCart(bundle)}
                      className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#0B532A] px-4 py-2.5 text-xs font-semibold text-white hover:brightness-110 transition-all cursor-pointer"
                    >
                      <ShoppingCart className="h-4 w-4" />
                      Add Bundle to Cart
                    </button>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Ordering Guide: Prescription vs OTC */}
      <section className="py-12 bg-[#F6FBF8]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 grid gap-6 md:grid-cols-2">
          <div className="premium-card rounded-3xl border border-emerald-100 bg-white p-6 sm:p-7 space-y-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#EDF9F1] text-[#15803D]">
              <ClipboardCheck className="h-6 w-6" />
            </div>
            <h3 className="text-xl font-bold text-slate-900">
              Ordering Prescription (Rx) Medicines
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              For scheduled and chronic-care prescriptions, kindly share a clear
              photo of a valid doctor&apos;s prescription via WhatsApp or bring
              it to our counter. Our pharmacist verifies dosage and brand
              accuracy before dispensing.
            </p>
          </div>

          <div className="premium-card rounded-3xl border border-emerald-100 bg-white p-6 sm:p-7 space-y-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#EDF9F1] text-[#15803D]">
              <PackageCheck className="h-6 w-6" />
            </div>
            <h3 className="text-xl font-bold text-slate-900">
              OTC, Baby Care &amp; Medical Devices
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Supplements, baby products, skin cleansers, first-aid kits, BP
              monitors, and glucometers require no prescription. Call or
              WhatsApp for same-day pickup or home delivery with manufacturer
              warranty.
            </p>
            <div className="pt-1 flex items-center gap-2 text-xs font-semibold text-[#0F6934]">
              <ShieldCheck className="h-4 w-4" />
              100% Sealed &amp; GST Invoiced Products
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export default ProductsPage
