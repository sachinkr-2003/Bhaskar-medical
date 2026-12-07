import { useState } from 'react'
import {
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
import MedicineStockSection from '../components/MedicineStockSection'
import PageHeader from '../components/PageHeader'
import QrStoreCard from '../components/QrStoreCard'
import { PHARMACIST_PROFILES, STORE_INFO } from '../data/pharmacyData'

function StockPricePage() {
  const [showCertModal, setShowCertModal] = useState(false)

  return (
    <>
      <PageHeader
        breadcrumb="Stock & Price List"
        badge="Public Access Without Login"
        title="Licence, Stock & Price List"
        subtitle="Verified medical store registration, pharmacist details, weekly updated medicine stock, applicable MRP price list, and scannable public QR code."
      />

      {/* SECTION 1: Store Licence + Registered Pharmacists + Demo Registration Image */}
      <section className="py-12 bg-[#F6FBF8]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 space-y-8">
          <div className="grid gap-6 lg:grid-cols-12">
            {/* 1. Medical Store & Drug Licence Card */}
            <div className="lg:col-span-4 premium-card rounded-3xl border border-emerald-100 bg-white p-6 space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#EDF9F1] text-[#15803D] border border-emerald-200">
                  <Building2 className="h-5 w-5" />
                </div>
                <span className="rounded-full bg-[#0B532A] px-3 py-0.5 text-[10px] font-bold text-white">
                  1. Medical Store Details
                </span>
              </div>

              <h2 className="text-xl font-bold text-slate-900">
                Store &amp; Drug Licence
              </h2>

              <dl className="space-y-2.5 text-xs">
                <div className="rounded-2xl bg-[#F7FCF9] border border-emerald-100 px-4 py-2.5">
                  <dt className="text-[10px] font-semibold uppercase text-slate-500">
                    Store Name
                  </dt>
                  <dd className="text-sm font-bold text-slate-900">
                    {STORE_INFO.fullName}
                  </dd>
                </div>

                <div className="rounded-2xl bg-[#F7FCF9] border border-emerald-100 px-4 py-2.5">
                  <dt className="text-[10px] font-semibold uppercase text-slate-500">
                    Drug Licence Number
                  </dt>
                  <dd className="text-sm font-mono font-bold text-[#0B532A]">
                    {STORE_INFO.drugLicenceNo}
                  </dd>
                  <dd className="text-[11px] text-slate-500">
                    {STORE_INFO.licenceForm} • Valid till{' '}
                    {STORE_INFO.licenceValidTill}
                  </dd>
                </div>

                <div className="rounded-2xl bg-[#F7FCF9] border border-emerald-100 px-4 py-2.5">
                  <dt className="text-[10px] font-semibold uppercase text-slate-500">
                    Licence Holder Name
                  </dt>
                  <dd className="text-sm font-bold text-slate-900">
                    {STORE_INFO.licenceHolderName}
                  </dd>
                </div>

                <div className="rounded-2xl bg-[#F7FCF9] border border-emerald-100 px-4 py-2.5">
                  <dt className="text-[10px] font-semibold uppercase text-slate-500">
                    Store Address &amp; Contact
                  </dt>
                  <dd className="font-semibold text-slate-800 flex items-start gap-1.5 mt-0.5">
                    <MapPin className="h-3.5 w-3.5 text-[#16A34A] shrink-0 mt-0.5" />
                    {STORE_INFO.address}
                  </dd>
                  <dd className="font-semibold text-[#0F6934] flex items-center gap-1.5 mt-1">
                    <Phone className="h-3.5 w-3.5 shrink-0" />
                    {STORE_INFO.phone}
                  </dd>
                </div>
              </dl>
            </div>

            {/* 2. Pharmacist Details */}
            <div className="lg:col-span-4 premium-card rounded-3xl border border-emerald-100 bg-white p-6 space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#EDF9F1] text-[#15803D] border border-emerald-200">
                  <UserCheck className="h-5 w-5" />
                </div>
                <span className="rounded-full bg-[#EDF9F1] border border-emerald-200 px-3 py-0.5 text-[10px] font-bold text-[#0D5B2E]">
                  2. Pharmacist Details
                </span>
              </div>

              <h2 className="text-xl font-bold text-slate-900">
                Registered Pharmacists
              </h2>

              <div className="space-y-3">
                {PHARMACIST_PROFILES.map((pharm) => (
                  <div
                    key={pharm.id}
                    className="rounded-2xl border border-emerald-100 bg-[#F7FCF9] p-3.5 flex items-center gap-3.5"
                  >
                    <img
                      src={pharm.photo}
                      alt={pharm.name}
                      className="h-16 w-16 rounded-2xl object-cover object-top shrink-0 border-2 border-white shadow-xs"
                    />
                    <div className="min-w-0 space-y-0.5">
                      <span className="inline-flex items-center gap-1 text-[10px] font-bold text-[#15803D]">
                        <BadgeCheck className="h-3 w-3" />
                        {pharm.designation}
                      </span>
                      <p className="text-sm font-bold text-slate-900 truncate">
                        {pharm.name}
                      </p>
                      <p className="text-xs font-mono font-bold text-[#0B532A]">
                        Reg No: {pharm.regNumber}
                      </p>
                      <p className="text-[11px] text-slate-500">
                        {pharm.council}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* 3. Demo Registration Certificate Preview */}
            <div className="lg:col-span-4 premium-card rounded-3xl border border-emerald-100 bg-white p-6 flex flex-col justify-between space-y-4">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#EDF9F1] text-[#15803D] border border-emerald-200">
                    <FileText className="h-5 w-5" />
                  </div>
                  <span className="rounded-full bg-amber-50 border border-amber-200 px-3 py-0.5 text-[10px] font-bold text-amber-800">
                    Sample Demo Certificate
                  </span>
                </div>

                <h2 className="text-xl font-bold text-slate-900">
                  Registration Demo Image
                </h2>

                <button
                  type="button"
                  onClick={() => setShowCertModal(true)}
                  className="group relative w-full overflow-hidden rounded-2xl border border-emerald-200 bg-[#FFFDF7] p-2 cursor-pointer"
                >
                  <img
                    src="/images/demo-registration-cert.svg"
                    alt="Demo Pharmacy Registration Certificate"
                    className="h-48 w-full object-contain rounded-xl group-hover:scale-[1.02] transition-transform"
                  />
                  <span className="mt-2 inline-flex items-center gap-1.5 text-xs font-bold text-[#0F6934] group-hover:underline">
                    <ZoomIn className="h-3.5 w-3.5" />
                    Click to Zoom Full Certificate
                  </span>
                </button>
              </div>

              <a
                href="/images/demo-registration-cert.svg"
                download="city-care-demo-registration-certificate.svg"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#0B532A] to-[#168C48] px-4 py-2.5 text-xs font-semibold text-white shadow-xs hover:brightness-110 transition-all"
              >
                <Download className="h-4 w-4" />
                Download Demo Certificate
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: Weekly Medicine Stock & Applicable MRP Price List */}
      <MedicineStockSection />

      {/* SECTION 3: Public Website URL & Scannable QR Code */}
      <section className="py-12 bg-[#F6FBF8]">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 space-y-4">
          <QrStoreCard />
          <p className="text-center text-xs text-slate-500 flex items-center justify-center gap-1.5">
            <ShieldCheck className="h-3.5 w-3.5 text-[#16A34A]" />
            Publicly accessible without login • Secure HTTPS ready • Weekly
            stock updated every Monday
          </p>
        </div>
      </section>

      {/* Demo Certificate Zoom Modal */}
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
              aria-label="Close certificate modal"
              className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white text-slate-800 shadow hover:bg-emerald-50 cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
            <img
              src="/images/demo-registration-cert.svg"
              alt="Demo Pharmacy Registration Certificate"
              className="w-full max-h-[82vh] object-contain bg-[#FFFDF7] p-3"
            />
          </div>
        </div>
      )}
    </>
  )
}

export default StockPricePage
