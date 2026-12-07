import { useState } from 'react'
import {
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
import PageHeader from '../components/PageHeader'
import { WhatsAppIcon } from '../components/SocialIcons'
import { STORE_INFO } from '../data/pharmacyData'

function ContactPage() {
  const [formState, setFormState] = useState({
    name: '',
    phone: '',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)
  const [mapMode, setMapMode] = useState('map')
  const [zoom, setZoom] = useState(1)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!formState.name.trim() || !formState.phone.trim()) return
    setSubmitted(true)
    setFormState({ name: '', phone: '', message: '' })
    setTimeout(() => setSubmitted(false), 5000)
  }

  return (
    <>
      <PageHeader
        breadcrumb="Contact Us"
        title="Contact Us"
        subtitle="Visit us at 123 MG Road, Lucknow, call our pharmacy desk, or send a message below."
      />

      {/* Contact Info Card + Clean Message Form */}
      <section className="py-14 bg-[#F6FBF8]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 space-y-8">
          <div className="grid gap-6 lg:grid-cols-12 items-stretch">
            {/* Left: Store Details & Hours */}
            <div className="lg:col-span-5 rounded-3xl bg-gradient-to-br from-[#0A4D27] via-[#0F6132] to-[#083F20] p-7 text-white shadow-xl flex flex-col justify-between space-y-6">
              <div>
                <h2 className="text-2xl font-bold">Get In Touch</h2>
                <p className="mt-1 text-xs text-emerald-100/90">
                  We are here to help with medicines, prescriptions, and health
                  products.
                </p>

                <div className="mt-6 space-y-3 text-sm">
                  <a
                    href={STORE_INFO.phoneHref}
                    className="flex items-center gap-3 rounded-xl bg-white/10 hover:bg-white/15 px-4 py-3 transition-colors"
                  >
                    <Phone className="h-4 w-4 text-emerald-300 shrink-0" />
                    <span className="font-medium">{STORE_INFO.phone}</span>
                  </a>

                  <a
                    href={STORE_INFO.whatsappHref}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-3 rounded-xl bg-white/10 hover:bg-white/15 px-4 py-3 transition-colors"
                  >
                    <WhatsAppIcon className="h-4 w-4 text-emerald-300 shrink-0" />
                    <span className="font-medium">
                      WhatsApp: {STORE_INFO.phone}
                    </span>
                  </a>

                  <a
                    href={`mailto:${STORE_INFO.email}`}
                    className="flex items-center gap-3 rounded-xl bg-white/10 hover:bg-white/15 px-4 py-3 transition-colors break-all"
                  >
                    <Mail className="h-4 w-4 text-emerald-300 shrink-0" />
                    <span className="font-medium">{STORE_INFO.email}</span>
                  </a>

                  <div className="flex items-center gap-3 rounded-xl bg-white/10 px-4 py-3">
                    <MapPin className="h-4 w-4 text-emerald-300 shrink-0" />
                    <span className="font-medium">{STORE_INFO.address}</span>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl bg-black/20 border border-white/15 p-4 flex items-start gap-3">
                <Clock className="h-5 w-5 text-emerald-300 shrink-0 mt-0.5" />
                <div className="text-xs text-emerald-100 space-y-1">
                  <p className="font-bold text-white">Opening Hours</p>
                  <p>Mon – Sat: 8:00 AM – 10:00 PM</p>
                  <p>Sunday: 9:00 AM – 9:00 PM</p>
                </div>
              </div>
            </div>

            {/* Right: Simple Clean Message Form */}
            <div className="lg:col-span-7 premium-card rounded-3xl border border-emerald-100 bg-white p-7 sm:p-8 flex flex-col justify-between">
              <div className="mb-5">
                <h2 className="text-2xl font-bold text-slate-900">
                  Send Us a Message
                </h2>
                <p className="mt-1 text-xs sm:text-sm text-slate-600">
                  Have a question about medicine availability or home delivery?
                  Write to us below.
                </p>
              </div>

              {submitted ? (
                <div className="my-auto rounded-2xl bg-[#EDF9F1] border border-emerald-200 p-8 text-center space-y-2">
                  <CheckCircle2 className="mx-auto h-11 w-11 text-[#16A34A]" />
                  <p className="text-lg font-bold text-[#0B4F29]">
                    Message Sent Successfully!
                  </p>
                  <p className="text-xs text-slate-600">
                    Our pharmacy team will get back to you shortly.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700 mb-1.5">
                        <User className="h-3.5 w-3.5 text-[#15803D]" />
                        Your Name
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="Enter your name"
                        value={formState.name}
                        onChange={(e) =>
                          setFormState({ ...formState, name: e.target.value })
                        }
                        className="w-full rounded-xl border border-emerald-200 bg-[#F7FCF9] px-4 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 focus:border-[#15803D] focus:bg-white focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700 mb-1.5">
                        <Phone className="h-3.5 w-3.5 text-[#15803D]" />
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="+91 98765 43210"
                        value={formState.phone}
                        onChange={(e) =>
                          setFormState({ ...formState, phone: e.target.value })
                        }
                        className="w-full rounded-xl border border-emerald-200 bg-[#F7FCF9] px-4 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 focus:border-[#15803D] focus:bg-white focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700 mb-1.5">
                      <MessageSquare className="h-3.5 w-3.5 text-[#15803D]" />
                      Your Message
                    </label>
                    <textarea
                      rows={5}
                      required
                      placeholder="Write your enquiry or medicine details..."
                      value={formState.message}
                      onChange={(e) =>
                        setFormState({ ...formState, message: e.target.value })
                      }
                      className="w-full resize-none rounded-xl border border-emerald-200 bg-[#F7FCF9] px-4 py-3 text-sm text-slate-800 placeholder:text-slate-400 focus:border-[#15803D] focus:bg-white focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#0B532A] to-[#1FA456] py-3 text-sm font-semibold text-white shadow-md shadow-emerald-900/15 hover:brightness-110 transition-all cursor-pointer"
                  >
                    <Send className="h-4 w-4" />
                    Submit
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Clean Location Map */}
          <div className="premium-card overflow-hidden rounded-3xl border border-emerald-100 bg-white">
            <div className="relative h-72 sm:h-80 overflow-hidden">
              <div className="absolute left-4 top-4 z-20 inline-flex rounded-xl bg-white p-1 shadow-md border border-slate-200 text-xs font-semibold">
                <button
                  type="button"
                  onClick={() => setMapMode('map')}
                  className={`inline-flex items-center gap-1 rounded-lg px-3 py-1 cursor-pointer ${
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
                  className={`inline-flex items-center gap-1 rounded-lg px-3 py-1 cursor-pointer ${
                    mapMode === 'satellite'
                      ? 'bg-[#0B532A] text-white'
                      : 'text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  <Globe className="h-3.5 w-3.5" />
                  Satellite
                </button>
              </div>

              <div className="absolute bottom-4 right-4 z-20 flex flex-col overflow-hidden rounded-xl bg-white shadow-md border border-slate-200">
                <button
                  type="button"
                  onClick={() =>
                    setZoom((z) => Math.min(1.3, +(z + 0.1).toFixed(1)))
                  }
                  aria-label="Zoom in map"
                  className="p-2 text-slate-700 hover:bg-slate-100 border-b border-slate-200 cursor-pointer"
                >
                  <Plus className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setZoom((z) => Math.max(0.9, +(z - 0.1).toFixed(1)))
                  }
                  aria-label="Zoom out map"
                  className="p-2 text-slate-700 hover:bg-slate-100 cursor-pointer"
                >
                  <Minus className="h-4 w-4" />
                </button>
              </div>

              <div
                className="h-full w-full transition-transform duration-300"
                style={{ transform: `scale(${zoom})` }}
              >
                <svg
                  viewBox="0 0 900 320"
                  className="h-full w-full object-cover"
                  aria-label="Map of City Care Medical Store in Lucknow"
                >
                  <rect
                    width="900"
                    height="320"
                    fill={mapMode === 'satellite' ? '#2B4C3B' : '#EDF2EE'}
                  />
                  <path
                    d="M0 40 Q260 12 480 68 T900 52 L900 0 L0 0 Z"
                    fill={mapMode === 'satellite' ? '#1E3A5F' : '#CDE4F5'}
                  />
                  <rect
                    x="110"
                    y="96"
                    width="180"
                    height="82"
                    rx="12"
                    fill={mapMode === 'satellite' ? '#365C46' : '#DCEFE1'}
                  />
                  <rect
                    x="590"
                    y="165"
                    width="200"
                    height="90"
                    rx="12"
                    fill={mapMode === 'satellite' ? '#365C46' : '#DCEFE1'}
                  />
                  <path
                    d="M-20 175 L920 138 M380 -20 L420 340 M180 -20 L230 340 M660 -20 L620 340 M-20 250 L920 230"
                    stroke={mapMode === 'satellite' ? '#708C7C' : '#FFFFFF'}
                    strokeWidth="12"
                  />
                  <path
                    d="M-20 175 L920 138 M380 -20 L420 340"
                    stroke={mapMode === 'satellite' ? '#D4A853' : '#F6D58E'}
                    strokeWidth="3.5"
                  />
                  <text
                    x="290"
                    y="265"
                    textAnchor="middle"
                    fontSize="24"
                    fontWeight="700"
                    fill={mapMode === 'satellite' ? '#F8FAFC' : '#1E293B'}
                  >
                    Lucknow
                  </text>
                </svg>
              </div>

              <a
                href="https://maps.google.com/?q=123+MG+Road+Lucknow"
                target="_blank"
                rel="noreferrer"
                className="absolute left-1/2 top-[46%] -translate-x-1/2 -translate-y-1/2 z-10 flex items-center gap-2 group"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-red-600 text-white shadow-lg ring-4 ring-white/90 group-hover:scale-110 transition-transform">
                  <MapPin className="h-5 w-5 fill-white text-red-600" />
                </div>
                <span className="rounded-xl bg-white/95 px-3 py-1.5 text-xs font-bold text-red-700 shadow-md border border-red-100 whitespace-nowrap">
                  City Care Medical Store
                </span>
              </a>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-emerald-100 bg-white px-6 py-3.5">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700">
                <MapPin className="h-4 w-4 text-[#16A34A]" />
                {STORE_INFO.address}
              </span>
              <a
                href="https://maps.google.com/?q=123+MG+Road+Lucknow"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0F6934] hover:underline"
              >
                Open in Google Maps
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export default ContactPage
