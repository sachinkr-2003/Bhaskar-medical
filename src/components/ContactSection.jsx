import { useState } from 'react'
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  ExternalLink,
  Globe,
  Mail,
  Map,
  MapPin,
  MessageSquare,
  Minus,
  Phone,
  Plus,
  Send,
  User,
} from 'lucide-react'
import { useLanguage } from '../context/languageStore'
import { STORE_INFO } from '../data/pharmacyData'
import { WhatsAppIcon } from './SocialIcons'

function ContactSection({
  showHeader = true,
  sectionClassName = 'py-14 bg-[#F6FBF8]',
}) {
  const { t } = useLanguage()
  const [mapMode, setMapMode] = useState('map')
  const [zoom, setZoom] = useState(1)
  const [formState, setFormState] = useState({
    name: '',
    phone: '',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!formState.name.trim() || !formState.phone.trim()) return
    setSubmitted(true)
    setFormState({ name: '', phone: '', message: '' })
    setTimeout(() => setSubmitted(false), 5000)
  }

  return (
    <section id="contact" className={sectionClassName}>
      {showHeader && (
        <div className="mx-auto max-w-7xl px-4 sm:px-6 mb-9 text-center">
          <div className="flex items-center justify-center gap-4">
            <span className="hidden sm:block h-px w-24 md:w-44 bg-gradient-to-r from-transparent to-emerald-300" />
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900">
              {t.contact.heading}
            </h2>
            <span className="hidden sm:block h-px w-24 md:w-44 bg-gradient-to-l from-transparent to-emerald-300" />
          </div>
          <p className="mt-1.5 text-sm text-slate-600">
            {t.contact.sub}
          </p>
        </div>
      )}

      <div className="mx-auto grid max-w-7xl gap-6 px-4 sm:px-6 lg:grid-cols-12 items-stretch">
        {/* 1. Dark Green Contact Info Card */}
        <div className="lg:col-span-4 rounded-3xl bg-gradient-to-br from-[#0A4D27] via-[#0F6132] to-[#0B4B26] p-6 text-white shadow-xl flex flex-col justify-between space-y-5">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 border border-white/20 px-3 py-0.5 text-[11px] font-semibold text-emerald-100 mb-2">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-300" />
              City Care Desk
            </span>
            <h2 className="text-2xl font-bold">{t.contact.cardTitle}</h2>
            <p className="text-xs text-emerald-100/90 mt-1">
              {t.contact.cardSub}
            </p>
          </div>

          <div className="space-y-2.5 text-xs">
            <a
              href={STORE_INFO.phoneHref}
              className="flex items-center gap-3 rounded-xl bg-white/10 hover:bg-white/15 border border-white/10 px-3.5 py-2.5 text-emerald-50 hover:text-white transition-colors"
            >
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white/15">
                <Phone className="h-3.5 w-3.5" />
              </span>
              <span className="font-medium">{STORE_INFO.phone}</span>
            </a>

            <a
              href={STORE_INFO.whatsappHref}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-3 rounded-xl bg-white/10 hover:bg-white/15 border border-white/10 px-3.5 py-2.5 text-emerald-50 hover:text-white transition-colors"
            >
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white/15">
                <WhatsAppIcon className="h-3.5 w-3.5" />
              </span>
              <span className="font-medium">WhatsApp: {STORE_INFO.phone}</span>
            </a>

            <a
              href={`mailto:${STORE_INFO.email}`}
              className="flex items-center gap-3 rounded-xl bg-white/10 hover:bg-white/15 border border-white/10 px-3.5 py-2.5 text-emerald-50 hover:text-white transition-colors break-all"
            >
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white/15">
                <Mail className="h-3.5 w-3.5" />
              </span>
              <span className="font-medium">{STORE_INFO.email}</span>
            </a>

            <div className="flex items-center gap-3 rounded-xl bg-white/10 border border-white/10 px-3.5 py-2.5 text-emerald-50">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white/15">
                <MapPin className="h-3.5 w-3.5" />
              </span>
              <span className="font-medium">{STORE_INFO.address}</span>
            </div>
          </div>

          {/* Opening Hours Compact Footer */}
          <div className="rounded-2xl bg-black/15 border border-white/15 p-4 flex items-center justify-between gap-3">
            <div className="flex items-start gap-2.5">
              <Clock className="h-5 w-5 text-emerald-300 shrink-0 mt-0.5" />
              <div className="text-[11px] text-emerald-100 leading-relaxed">
                <p className="font-bold text-white text-xs">
                  {t.contact.hoursTitle}
                </p>
                <p>Mon–Sat: 8 AM – 10 PM</p>
                <p>Sun: 9 AM – 9 PM</p>
              </div>
            </div>
            <a
              href="#message-form"
              className="shrink-0 inline-flex items-center gap-1 rounded-full bg-white px-3.5 py-1.5 text-[11px] font-bold text-[#0B4F29] hover:bg-emerald-50 transition-colors"
            >
              {t.contact.enquireBtn}
              <ArrowRight className="h-3 w-3" />
            </a>
          </div>
        </div>

        {/* 2. Interactive Lucknow Location Map Card */}
        <div className="lg:col-span-4 relative overflow-hidden rounded-3xl border border-emerald-100 bg-white shadow-sm min-h-[320px]">
          {/* Map / Satellite Toggle */}
          <div className="absolute left-3.5 top-3.5 z-20 inline-flex rounded-xl bg-white p-1 shadow-md border border-slate-200 text-xs font-semibold">
            <button
              type="button"
              onClick={() => setMapMode('map')}
              className={`inline-flex items-center gap-1 rounded-lg px-3 py-1 transition-colors cursor-pointer ${
                mapMode === 'map'
                  ? 'bg-[#0B532A] text-white'
                  : 'text-slate-700 hover:bg-slate-100'
              }`}
            >
              <Map className="h-3.5 w-3.5" />
              Map
            </button>
            <button
              type="button"
              onClick={() => setMapMode('satellite')}
              className={`inline-flex items-center gap-1 rounded-lg px-3 py-1 transition-colors cursor-pointer ${
                mapMode === 'satellite'
                  ? 'bg-[#0B532A] text-white'
                  : 'text-slate-700 hover:bg-slate-100'
              }`}
            >
              <Globe className="h-3.5 w-3.5" />
              Satellite
            </button>
          </div>

          {/* Open in Google Maps Pill */}
          <a
            href="https://maps.google.com/?q=123+MG+Road+Lucknow"
            target="_blank"
            rel="noreferrer"
            className="absolute bottom-3.5 left-3.5 z-20 inline-flex items-center gap-1.5 rounded-xl bg-white/95 px-3 py-1.5 text-[11px] font-bold text-[#0B4F29] shadow-md border border-emerald-100 hover:bg-emerald-50 transition-colors"
          >
            Open in Google Maps
            <ExternalLink className="h-3 w-3" />
          </a>

          {/* Zoom Controls */}
          <div className="absolute bottom-3.5 right-3.5 z-20 flex flex-col overflow-hidden rounded-xl bg-white shadow-md border border-slate-200">
            <button
              type="button"
              onClick={() => setZoom((z) => Math.min(1.3, +(z + 0.1).toFixed(1)))}
              aria-label="Zoom in map"
              className="p-2 text-slate-700 hover:bg-slate-100 border-b border-slate-200 cursor-pointer"
            >
              <Plus className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => setZoom((z) => Math.max(0.9, +(z - 0.1).toFixed(1)))}
              aria-label="Zoom out map"
              className="p-2 text-slate-700 hover:bg-slate-100 cursor-pointer"
            >
              <Minus className="h-4 w-4" />
            </button>
          </div>

          {/* Styled Vector Map Canvas */}
          <div
            className="h-full w-full transition-transform duration-300"
            style={{ transform: `scale(${zoom})` }}
          >
            <svg
              viewBox="0 0 400 320"
              className="h-full w-full object-cover"
              aria-label="Map of City Care Medical Store in Lucknow"
            >
              <rect
                width="400"
                height="320"
                fill={mapMode === 'satellite' ? '#2B4C3B' : '#EDF2EE'}
              />
              <path
                d="M0 36 Q120 12 210 62 T400 50 L400 0 L0 0 Z"
                fill={mapMode === 'satellite' ? '#1E3A5F' : '#CDE4F5'}
              />
              <rect
                x="42"
                y="92"
                width="95"
                height="72"
                rx="8"
                fill={mapMode === 'satellite' ? '#365C46' : '#DCEFE1'}
              />
              <rect
                x="248"
                y="170"
                width="110"
                height="80"
                rx="8"
                fill={mapMode === 'satellite' ? '#365C46' : '#DCEFE1'}
              />
              <path
                d="M-10 165 L410 130 M160 -10 L185 330 M70 -10 L105 330 M280 -10 L260 330 M-10 240 L410 225"
                stroke={mapMode === 'satellite' ? '#708C7C' : '#FFFFFF'}
                strokeWidth="8"
              />
              <path
                d="M-10 165 L410 130 M160 -10 L185 330"
                stroke={mapMode === 'satellite' ? '#D4A853' : '#F6D58E'}
                strokeWidth="3"
              />
              <text
                x="125"
                y="260"
                textAnchor="middle"
                fontSize="20"
                fontWeight="700"
                fill={mapMode === 'satellite' ? '#F8FAFC' : '#1E293B'}
              >
                Lucknow
              </text>
            </svg>
          </div>

          {/* Store Location Pin Overlay */}
          <a
            href="https://maps.google.com/?q=123+MG+Road+Lucknow"
            target="_blank"
            rel="noreferrer"
            className="absolute left-1/2 top-[44%] -translate-x-1/2 -translate-y-1/2 z-10 flex items-center gap-1.5 group"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-red-600 text-white shadow-lg ring-4 ring-white/85 group-hover:scale-110 transition-transform">
              <MapPin className="h-5 w-5 fill-white text-red-600" />
            </div>
            <span className="rounded-lg bg-white/95 px-2.5 py-1 text-xs font-bold text-red-700 shadow-md border border-red-100 whitespace-nowrap">
              City Care Medical Store
            </span>
          </a>
        </div>

        {/* 3. Spacious Professional Message Form Card */}
        <div
          id="message-form"
          className="lg:col-span-4 rounded-3xl border border-emerald-100 bg-white p-6 shadow-sm flex flex-col justify-between"
        >
          <div className="mb-4">
            <span className="inline-block rounded-full bg-[#EDF9F1] border border-emerald-200 px-3 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#0D5B2E] mb-1.5">
              {t.contact.formEyebrow}
            </span>
            <h2 className="text-xl font-bold text-slate-900">
              {t.contact.formTitle}
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              {t.contact.formSub}
            </p>
          </div>

          {submitted ? (
            <div className="my-auto rounded-2xl bg-emerald-50 border border-emerald-200 p-6 text-center space-y-2">
              <CheckCircle2 className="mx-auto h-11 w-11 text-[#16A34A]" />
              <p className="text-base font-bold text-[#0B4F29]">
                Message Sent Successfully!
              </p>
              <p className="text-xs text-slate-600 leading-relaxed">
                Thank you for contacting City Care Medical Store. Our
                pharmacist team will call or message you shortly.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-3.5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-slate-700 mb-1">
                    <User className="h-3 w-3 text-[#15803D]" />
                    {t.contact.nameLabel}
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Rahul Sharma"
                    value={formState.name}
                    onChange={(e) =>
                      setFormState({ ...formState, name: e.target.value })
                    }
                    className="w-full rounded-xl border border-emerald-100 bg-[#F7FCF9] px-3.5 py-2.5 text-xs text-slate-800 placeholder:text-slate-400 focus:border-[#15803D] focus:bg-white focus:outline-none transition-colors"
                  />
                </div>
                <div>
                  <label className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-slate-700 mb-1">
                    <Phone className="h-3 w-3 text-[#15803D]" />
                    {t.contact.phoneLabel}
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="+91 98765 43210"
                    value={formState.phone}
                    onChange={(e) =>
                      setFormState({ ...formState, phone: e.target.value })
                    }
                    className="w-full rounded-xl border border-emerald-100 bg-[#F7FCF9] px-3.5 py-2.5 text-xs text-slate-800 placeholder:text-slate-400 focus:border-[#15803D] focus:bg-white focus:outline-none transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-slate-700 mb-1">
                  <MessageSquare className="h-3 w-3 text-[#15803D]" />
                  {t.contact.msgLabel}
                </label>
                <textarea
                  rows={4}
                  required
                  placeholder="Write your medicine enquiry or delivery address..."
                  value={formState.message}
                  onChange={(e) =>
                    setFormState({ ...formState, message: e.target.value })
                  }
                  className="w-full resize-none rounded-xl border border-emerald-100 bg-[#F7FCF9] px-3.5 py-2.5 text-xs text-slate-800 placeholder:text-slate-400 focus:border-[#15803D] focus:bg-white focus:outline-none transition-colors"
                />
              </div>

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#0E6332] to-[#1FA456] py-3 text-xs sm:text-sm font-semibold text-white shadow-md shadow-emerald-900/15 hover:brightness-110 active:scale-[0.99] transition-all cursor-pointer"
              >
                <Send className="h-4 w-4" />
                {t.contact.submitBtn}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}

export default ContactSection
