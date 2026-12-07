import { useState } from 'react'
import {
  ArrowRight,
  BadgeCheck,
  Building2,
  Download,
  FileText,
  MapPin,
  Phone,
  ShieldCheck,
  UserCheck,
  X,
  ZoomIn,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { useLanguage } from '../context/languageStore'
import { PHARMACIST_PROFILES, STORE_INFO } from '../data/pharmacyData'
import QrStoreCard from './QrStoreCard'

function LicenceQrStrip() {
  const [showCertModal, setShowCertModal] = useState(false)
  const { t } = useLanguage()
  const leadPharmacist = PHARMACIST_PROFILES[0]

  return (
    <section className="py-12 sm:py-14 bg-white border-b border-emerald-100/80">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 space-y-8">
        {/* Centered Header */}
        <div className="text-center max-w-2xl mx-auto">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EDF9F1] border border-emerald-200 px-3.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#0D5B2E] mb-2.5">
            <ShieldCheck className="h-3.5 w-3.5 text-[#16A34A]" />
            {t.licence.eyebrow}
          </span>
          <div className="flex items-center justify-center gap-4">
            <span className="hidden sm:block h-px w-14 md:w-24 bg-gradient-to-r from-transparent to-emerald-300" />
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900">
              {t.licence.heading}
            </h2>
            <span className="hidden sm:block h-px w-14 md:w-24 bg-gradient-to-l from-transparent to-emerald-300" />
          </div>
          <p className="mt-1.5 text-xs sm:text-sm text-slate-600">
            {t.licence.sub}
          </p>
        </div>

        {/* 2-Column Top Grid: Store Details + Pharmacist & Demo Certificate */}
        <div className="grid gap-6 lg:grid-cols-12">
          {/* 1. Medical Store & Drug Licence */}
          <div className="lg:col-span-5 premium-card rounded-3xl border border-emerald-100 bg-[#F7FCF9] p-6 flex flex-col justify-between space-y-4">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white text-[#15803D] border border-emerald-200 shadow-2xs">
                  <Building2 className="h-5 w-5" />
                </div>
                <span className="rounded-full bg-[#0B532A] px-3 py-0.5 text-[10px] font-bold text-white">
                  {t.licence.storeTag}
                </span>
              </div>

              <h3 className="text-lg font-bold text-slate-900">
                {t.licence.storeTitle}
              </h3>

              <dl className="space-y-2 text-xs">
                <div className="rounded-xl bg-white border border-emerald-100 px-3.5 py-2.5">
                  <dt className="text-[10px] font-semibold uppercase text-slate-500">
                    {t.licence.storeNameLabel}
                  </dt>
                  <dd className="text-sm font-bold text-slate-900">
                    {STORE_INFO.fullName}
                  </dd>
                </div>
                <div className="rounded-xl bg-white border border-emerald-100 px-3.5 py-2.5">
                  <dt className="text-[10px] font-semibold uppercase text-slate-500">
                    {t.licence.dlLabel}
                  </dt>
                  <dd className="text-sm font-mono font-bold text-[#0B532A]">
                    {STORE_INFO.drugLicenceNo}
                  </dd>
                  <dd className="text-[11px] text-slate-500">
                    {STORE_INFO.licenceForm}
                  </dd>
                </div>
                <div className="rounded-xl bg-white border border-emerald-100 px-3.5 py-2.5">
                  <dt className="text-[10px] font-semibold uppercase text-slate-500">
                    {t.licence.holderLabel}
                  </dt>
                  <dd className="text-sm font-bold text-slate-900">
                    {STORE_INFO.licenceHolderName}
                  </dd>
                </div>
                <div className="rounded-xl bg-white border border-emerald-100 px-3.5 py-2.5 space-y-1">
                  <dt className="text-[10px] font-semibold uppercase text-slate-500">
                    {t.licence.addrLabel}
                  </dt>
                  <dd className="font-semibold text-slate-800 flex items-start gap-1.5">
                    <MapPin className="h-3.5 w-3.5 text-[#16A34A] shrink-0 mt-0.5" />
                    {STORE_INFO.address}
                  </dd>
                  <dd className="font-semibold text-[#0F6934] flex items-center gap-1.5">
                    <Phone className="h-3.5 w-3.5 shrink-0" />
                    {STORE_INFO.phone}
                  </dd>
                </div>
              </dl>
            </div>

            <Link
              to="/stock-price"
              className="inline-flex items-center justify-center gap-1.5 rounded-full bg-gradient-to-r from-[#0B532A] to-[#168C48] px-4 py-2.5 text-xs font-semibold text-white shadow-xs hover:brightness-110 transition-all"
            >
              {t.licence.fullBtn}
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          {/* 2. Registered Pharmacist + Demo Certificate Preview */}
          <div className="lg:col-span-7 premium-card rounded-3xl border border-emerald-100 bg-[#F7FCF9] p-6 flex flex-col justify-between space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white text-[#15803D] border border-emerald-200 shadow-2xs">
                  <UserCheck className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900">
                    {t.licence.pharmTitle}
                  </h3>
                  <p className="text-xs text-slate-500">
                    {t.licence.pharmSub}
                  </p>
                </div>
              </div>
              <span className="hidden sm:inline-flex items-center gap-1 rounded-full bg-emerald-100 px-3 py-0.5 text-[10px] font-bold text-[#0D5B2E]">
                <BadgeCheck className="h-3 w-3" />
                {t.licence.verifiedReg}
              </span>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 items-stretch">
              {/* Pharmacist Profile Cards */}
              <div className="space-y-3">
                {PHARMACIST_PROFILES.map((pharm) => (
                  <div
                    key={pharm.id}
                    className="flex items-center gap-3 rounded-2xl bg-white border border-emerald-100 p-3 shadow-2xs"
                  >
                    <img
                      src={pharm.photo}
                      alt={pharm.name}
                      className="h-16 w-16 rounded-xl object-cover object-top shrink-0 border border-emerald-100"
                    />
                    <div className="min-w-0">
                      <span className="text-[10px] font-bold text-[#15803D]">
                        {pharm.designation}
                      </span>
                      <p className="text-sm font-bold text-slate-900 truncate">
                        {pharm.name}
                      </p>
                      <p className="text-xs font-mono font-bold text-[#0B532A]">
                        Reg No: {pharm.regNumber}
                      </p>
                      <p className="text-[11px] text-slate-500 truncate">
                        {pharm.council}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Demo Registration Certificate Preview */}
              <div className="rounded-2xl border border-emerald-200 bg-white p-3 flex flex-col justify-between">
                <button
                  type="button"
                  onClick={() => setShowCertModal(true)}
                  className="group w-full text-left cursor-pointer"
                >
                  <div className="overflow-hidden rounded-xl border border-emerald-100 bg-[#FFFDF7]">
                    <img
                      src={leadPharmacist.demoCertificate}
                      alt="Demo Pharmacy Registration Certificate"
                      className="h-36 w-full object-contain group-hover:scale-[1.03] transition-transform"
                    />
                  </div>
                  <div className="mt-2 flex items-center justify-between text-[11px] font-semibold text-[#0B4F29]">
                    <span className="inline-flex items-center gap-1">
                      <FileText className="h-3.5 w-3.5 text-[#16A34A]" />
                      {t.licence.demoLabel}
                    </span>
                    <span className="inline-flex items-center gap-1 text-[#15803D] group-hover:underline">
                      <ZoomIn className="h-3.5 w-3.5" />
                      {t.licence.zoomLabel}
                    </span>
                  </div>
                </button>

                <a
                  href={leadPharmacist.demoCertificate}
                  download="city-care-demo-registration-certificate.svg"
                  className="mt-2.5 inline-flex w-full items-center justify-center gap-1.5 rounded-full border border-[#15803D] bg-[#EDF9F1] px-3 py-1.5 text-[11px] font-semibold text-[#0B4F29] hover:bg-emerald-100 transition-colors"
                >
                  <Download className="h-3.5 w-3.5" />
                  {t.licence.downloadCert}
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Public URL & Scannable QR Code */}
        <QrStoreCard compact />
      </div>

      {/* Demo Certificate Lightbox Modal */}
      {showCertModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-xs p-4"
          onClick={() => setShowCertModal(false)}
        >
          <div
            className="relative max-w-3xl w-full overflow-hidden rounded-3xl bg-white shadow-2xl border border-emerald-200"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setShowCertModal(false)}
              aria-label="Close certificate preview"
              className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white text-slate-800 shadow hover:bg-emerald-50 cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
            <img
              src={leadPharmacist.demoCertificate}
              alt="Demo Pharmacy Registration Certificate"
              className="w-full max-h-[82vh] object-contain bg-[#FFFDF7] p-3"
            />
          </div>
        </div>
      )}
    </section>
  )
}

export default LicenceQrStrip
