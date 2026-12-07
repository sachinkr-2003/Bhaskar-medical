import { useState } from 'react'
import {
  CalendarClock,
  CheckCircle2,
  Minus,
  Pill,
  Plus,
  Printer,
  RefreshCw,
  Search,
  ShoppingCart,
} from 'lucide-react'
import { useCart } from '../context/cartStore'
import { useLanguage } from '../context/languageStore'
import { MEDICINE_STOCK_LIST, STORE_INFO } from '../data/pharmacyData'

const STOCK_STORAGE_KEY = 'citycare_weekly_stock_v1'

function loadStockItems() {
  try {
    const raw = localStorage.getItem(STOCK_STORAGE_KEY)
    if (!raw) return MEDICINE_STOCK_LIST
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) && parsed.length > 0
      ? parsed
      : MEDICINE_STOCK_LIST
  } catch {
    return MEDICINE_STOCK_LIST
  }
}

function MedicineStockSection({ sectionClassName = 'py-14 bg-white border-y border-emerald-100' }) {
  const [stockList, setStockList] = useState(loadStockItems)
  const [searchQuery, setSearchQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState('All')
  const [weeklyNotice, setWeeklyNotice] = useState(false)
  const { items, addToCart, updateQuantity } = useCart()
  const { t } = useLanguage()

  const getCartQuantity = (id) => {
    const found = items.find((i) => i.id === id)
    return found ? found.quantity : 0
  }

  const handleAdjustStock = (id, delta) => {
    const todayLabel = new Date().toLocaleDateString('en-GB', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    })
    const updated = stockList.map((med) => {
      if (med.id !== id) return med
      const nextStock = Math.max(0, med.availableStock + delta)
      const nextStatus =
        nextStock === 0
          ? 'Out of Stock'
          : nextStock <= 20
            ? 'Low Stock'
            : 'In Stock'
      return {
        ...med,
        availableStock: nextStock,
        status: nextStatus,
        lastUpdated: todayLabel,
      }
    })
    setStockList(updated)
    try {
      localStorage.setItem(STOCK_STORAGE_KEY, JSON.stringify(updated))
    } catch {
      // Ignore storage error
    }
  }

  const handleWeeklyRefresh = () => {
    const todayLabel = new Date().toLocaleDateString('en-GB', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    })
    const refreshed = stockList.map((med) => ({
      ...med,
      lastUpdated: todayLabel,
    }))
    setStockList(refreshed)
    try {
      localStorage.setItem(STOCK_STORAGE_KEY, JSON.stringify(refreshed))
    } catch {
      // Ignore storage error
    }
    setWeeklyNotice(true)
    setTimeout(() => setWeeklyNotice(false), 3500)
  }

  const filteredStock = stockList.filter((med) => {
    const matchesStatus = statusFilter === 'All' || med.status === statusFilter
    const q = searchQuery.trim().toLowerCase()
    const matchesQuery =
      !q ||
      med.medicineName.toLowerCase().includes(q) ||
      med.brandName.toLowerCase().includes(q) ||
      med.manufacturer.toLowerCase().includes(q)
    return matchesStatus && matchesQuery
  })

  const lastUpdatedDate = stockList[0]?.lastUpdated || STORE_INFO.lastStockUpdate

  return (
    <section id="stock-price" className={sectionClassName}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EDF9F1] border border-emerald-200 px-3.5 py-1 text-[11px] font-semibold text-[#0D5B2E] mb-2">
              <CalendarClock className="h-3.5 w-3.5 text-[#16A34A]" />
              {STORE_INFO.weeklyUpdateSchedule} • {t.stock.lastUpdatedLabel}:{' '}
              {lastUpdatedDate}
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              {t.stock.heading}
            </h2>
            <p className="mt-1 text-xs sm:text-sm text-slate-600">
              {t.stock.sub}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 print:hidden">
            <button
              type="button"
              onClick={handleWeeklyRefresh}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#15803D] bg-[#EDF9F1] px-4 py-2 text-xs font-semibold text-[#0B4F29] hover:bg-emerald-100 transition-colors cursor-pointer"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              {t.stock.markWeekly}
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#0B532A] px-4 py-2 text-xs font-semibold text-white hover:brightness-110 transition-all cursor-pointer"
            >
              <Printer className="h-3.5 w-3.5" />
              {t.stock.printBtn}
            </button>
          </div>
        </div>

        {weeklyNotice && (
          <div className="rounded-2xl border border-emerald-200 bg-[#EDF9F1] px-4 py-2.5 text-xs font-semibold text-[#0B4F29] flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 text-[#16A34A]" />
            Weekly stock timestamp updated to {lastUpdatedDate}!
          </div>
        )}

        {/* Search & Stock Status Filters */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-2xl border border-emerald-100 bg-[#F7FCF9] p-4 print:hidden">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t.stock.searchPlaceholder}
              className="w-full rounded-full border border-emerald-200 bg-white pl-10 pr-4 py-2 text-xs sm:text-sm text-slate-800 focus:border-[#15803D] focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            {['All', 'In Stock', 'Low Stock', 'Out of Stock'].map((st) => (
              <button
                key={st}
                type="button"
                onClick={() => setStatusFilter(st)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
                  statusFilter === st
                    ? 'bg-[#0B532A] text-white'
                    : 'bg-white border border-emerald-200 text-[#0B4F29] hover:bg-emerald-50'
                }`}
              >
                {st}
              </button>
            ))}
          </div>
        </div>

        {/* Desktop Stock & Price Table */}
        <div className="hidden md:block overflow-x-auto rounded-3xl border border-emerald-100 shadow-sm">
          <table className="w-full text-left text-xs">
            <thead className="bg-gradient-to-r from-[#0A4D27] to-[#136E39] text-white">
              <tr>
                <th className="px-4 py-3.5 font-bold">{t.stock.colMed}</th>
                <th className="px-4 py-3.5 font-bold">{t.stock.colBrand}</th>
                <th className="px-4 py-3.5 font-bold">{t.stock.colMfg}</th>
                <th className="px-4 py-3.5 font-bold">{t.stock.colStock}</th>
                <th className="px-4 py-3.5 font-bold">{t.stock.colMrp}</th>
                <th className="px-4 py-3.5 font-bold">{t.stock.colPrice}</th>
                <th className="px-4 py-3.5 font-bold">{t.stock.colUpdated}</th>
                <th className="px-4 py-3.5 font-bold text-right print:hidden">
                  {t.stock.colOrder}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-emerald-100 bg-white">
              {filteredStock.map((med) => {
                const cartQty = getCartQuantity(med.id)
                const cartItemPayload = {
                  id: med.id,
                  name: `${med.brandName} (${med.medicineName})`,
                  image: '/images/cat-medicines.jpg',
                  packInfo: med.packInfo,
                  price: med.price,
                }

                return (
                  <tr
                    key={med.id}
                    className="hover:bg-[#F7FCF9] transition-colors"
                  >
                    <td className="px-4 py-3.5">
                      <div className="flex items-start gap-2">
                        <Pill className="h-4 w-4 text-[#16A34A] shrink-0 mt-0.5" />
                        <div>
                          <p className="font-bold text-slate-900">
                            {med.medicineName}
                          </p>
                          <p className="text-[11px] text-slate-500">
                            {med.packInfo}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3.5 font-semibold text-[#0B532A]">
                      {med.brandName}
                    </td>
                    <td className="px-4 py-3.5 text-slate-600">
                      {med.manufacturer}
                    </td>
                    <td className="px-4 py-3.5">
                      <div className="flex items-center gap-2">
                        <span
                          className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                            med.status === 'In Stock'
                              ? 'bg-[#EDF9F1] text-[#15803D] border border-emerald-200'
                              : med.status === 'Low Stock'
                                ? 'bg-amber-50 text-amber-800 border border-amber-200'
                                : 'bg-red-50 text-red-700 border border-red-200'
                          }`}
                        >
                          {med.availableStock} {med.stockUnit}
                        </span>
                        <div className="inline-flex items-center rounded-lg border border-slate-200 bg-slate-50 print:hidden">
                          <button
                            type="button"
                            onClick={() => handleAdjustStock(med.id, -1)}
                            aria-label="Decrease weekly stock"
                            className="p-1 hover:bg-slate-200 rounded-l-lg cursor-pointer"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleAdjustStock(med.id, 1)}
                            aria-label="Increase weekly stock"
                            className="p-1 hover:bg-slate-200 rounded-r-lg cursor-pointer"
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3.5 text-slate-500 line-through">
                      ₹{med.mrp}
                    </td>
                    <td className="px-4 py-3.5 text-sm font-extrabold text-[#0B532A]">
                      ₹{med.price}
                    </td>
                    <td className="px-4 py-3.5 text-slate-600 whitespace-nowrap">
                      {med.lastUpdated}
                    </td>
                    <td className="px-4 py-3.5 text-right print:hidden">
                      {cartQty > 0 ? (
                        <div className="inline-flex items-center rounded-full bg-[#0B532A] text-white">
                          <button
                            type="button"
                            onClick={() => updateQuantity(med.id, -1)}
                            className="px-2 py-1 hover:bg-white/15 rounded-l-full cursor-pointer"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="px-2 text-xs font-bold">
                            {cartQty}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateQuantity(med.id, 1)}
                            className="px-2 py-1 hover:bg-white/15 rounded-r-full cursor-pointer"
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          disabled={med.availableStock === 0}
                          onClick={() => addToCart(cartItemPayload)}
                          className="inline-flex items-center gap-1 rounded-full bg-[#EDF9F1] border border-[#15803D] px-3 py-1 text-[11px] font-semibold text-[#0B4F29] hover:bg-[#0B532A] hover:text-white disabled:opacity-40 transition-colors cursor-pointer"
                        >
                          <ShoppingCart className="h-3 w-3" />
                          {t.stock.addBtn}
                        </button>
                      )}
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>

        {/* Mobile Responsive Cards View */}
        <div className="grid gap-3 md:hidden">
          {filteredStock.map((med) => (
            <div
              key={med.id}
              className="rounded-2xl border border-emerald-100 bg-[#F7FCF9] p-4 space-y-2.5"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="text-sm font-bold text-slate-900">
                    {med.medicineName}
                  </p>
                  <p className="text-xs font-semibold text-[#0F6934]">
                    {med.brandName} • {med.manufacturer}
                  </p>
                </div>
                <span className="rounded-full bg-white border border-emerald-200 px-2.5 py-0.5 text-[10px] font-bold text-[#15803D] shrink-0">
                  {med.availableStock} {med.stockUnit}
                </span>
              </div>

              <div className="flex items-center justify-between border-t border-emerald-100 pt-2 text-xs">
                <div>
                  <span className="text-slate-400 line-through mr-1.5">
                    MRP ₹{med.mrp}
                  </span>
                  <span className="text-base font-extrabold text-[#0B532A]">
                    ₹{med.price}
                  </span>
                </div>
                <span className="text-[11px] text-slate-500">
                  Updated: {med.lastUpdated}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default MedicineStockSection
