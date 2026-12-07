import {
  ArrowRight,
  Check,
  Gem,
  Headphones,
  Phone,
  ShieldCheck,
  Users,
} from 'lucide-react'
import { STORE_INFO } from '../data/pharmacyData'
import { useLanguage } from '../context/languageStore'
import { WhatsAppIcon } from './SocialIcons'

const TRUST_ICONS = [ShieldCheck, Gem, Users, Headphones]

function Hero() {
  const { t } = useLanguage()
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-gradient-to-br from-[#EAF8EF] via-[#F7FCF9] to-white border-b border-emerald-100/80 lg:min-h-[calc(100vh-100px)] flex items-center"
    >
      {/* Soft Radial Mint Glow Behind Headline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-8 h-96 w-96 rounded-full bg-emerald-200/35 blur-3xl"
      />

      {/* Right-Side Blended Pharmacy Photo (Desktop) */}
      <div className="hidden lg:block absolute inset-y-0 right-0 w-[62%] pointer-events-none">
        <img
          src="/images/hero-pharmacist.jpg"
          alt="City Care Medical Store pharmacist ready to help"
          className="h-full w-full object-cover object-[100%_25%]"
        />

        {/* Soft Inner White/Mint Mist Right After Curve for Smooth Blend */}
        <div className="absolute inset-y-0 left-[14%] w-28 bg-gradient-to-r from-[#F7FCF9]/80 via-[#F7FCF9]/30 to-transparent" />

        {/* Curved Left Cutout + Double Green Arc */}
        <svg
          viewBox="0 0 220 600"
          preserveAspectRatio="none"
          className="absolute inset-y-0 left-0 h-full w-[24%]"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="heroCurveFill" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#F4FBF6" />
              <stop offset="100%" stopColor="#F8FDFA" />
            </linearGradient>
            <linearGradient id="heroArcGreen" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#22C55E" />
              <stop offset="50%" stopColor="#127A3D" />
              <stop offset="100%" stopColor="#16A34A" />
            </linearGradient>
          </defs>

          {/* Solid Background Cutout Masking Left Edge Behind Text */}
          <path
            d="M0 0 L195 0 C110 160, 110 440, 202 600 L0 600 Z"
            fill="url(#heroCurveFill)"
          />

          {/* Soft Outer Mint Glow Curve */}
          <path
            d="M208 -6 C123 155, 123 445, 214 606"
            fill="none"
            stroke="#BBF7D0"
            strokeWidth="12"
            opacity="0.85"
          />

          {/* Primary Emerald Curved Arc */}
          <path
            d="M195 -6 C110 155, 110 445, 202 606"
            fill="none"
            stroke="url(#heroArcGreen)"
            strokeWidth="10"
          />
        </svg>

        {/* Clean Floating Script Tagline in Open Top-Right Wall Space */}
        <div className="absolute right-3 top-5 xl:right-5 xl:top-7 text-center">
          <p className="font-script text-[24px] xl:text-[30px] font-bold leading-[1.05] text-[#0F6934] [text-shadow:_0_2px_10px_rgb(255_255_255_/_98%)]">
            {t.hero.scriptTop}
            <span className="block">{t.hero.scriptBottom}</span>
          </p>
        </div>
      </div>

      {/* Natural Botanical Green Leaves Cluster on Bottom-Left */}
      <svg
        viewBox="0 0 140 220"
        className="pointer-events-none absolute left-0 bottom-0 h-44 w-28 opacity-90 hidden lg:block"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="leafDark" x1="0" y1="1" x2="1" y2="0">
            <stop offset="0%" stopColor="#0D6832" />
            <stop offset="100%" stopColor="#22C55E" />
          </linearGradient>
          <linearGradient id="leafLight" x1="0" y1="1" x2="1" y2="0">
            <stop offset="0%" stopColor="#16A34A" />
            <stop offset="100%" stopColor="#86EFAC" />
          </linearGradient>
        </defs>
        {/* Back Soft Leaf */}
        <path
          d="M-8 215 C14 148, 52 108, 92 104 C82 148, 46 196, -8 215Z"
          fill="url(#leafLight)"
          opacity="0.7"
        />
        {/* Tall Main Leaf */}
        <path
          d="M-6 218 C-4 142, 18 76, 54 34 C66 86, 50 160, -6 218Z"
          fill="url(#leafDark)"
        />
        <path
          d="M-4 214 C14 150, 32 96, 51 44"
          fill="none"
          stroke="#BBF7D0"
          strokeWidth="1.8"
          strokeLinecap="round"
          opacity="0.75"
        />
        {/* Small Lower Side Leaf */}
        <path
          d="M-6 220 C24 190, 68 176, 112 184 C84 210, 38 222, -6 220Z"
          fill="#15803D"
          opacity="0.85"
        />
        <path
          d="M0 218 C36 202, 70 192, 104 186"
          fill="none"
          stroke="#DCFCE7"
          strokeWidth="1.4"
          strokeLinecap="round"
          opacity="0.7"
        />
      </svg>

      {/* Main Content Container */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 lg:py-12">
        <div className="lg:w-[44%] space-y-5">
          {/* Top Trust Pill */}
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-white/90 backdrop-blur-xs px-3.5 py-1.5 text-xs font-semibold text-[#0D5B2E] shadow-xs">
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-gradient-to-br from-[#0E6031] to-[#16A34A] text-white">
              <Check className="h-3 w-3 stroke-[3]" />
            </span>
            <span>{t.hero.badge}</span>
            <span className="h-1 w-1 rounded-full bg-emerald-400" />
            <span className="text-[11px] font-medium text-emerald-700">
              Lucknow
            </span>
          </div>

          {/* Headline */}
          <div className="space-y-3">
            <h1 className="text-4xl font-extrabold leading-[1.06] tracking-tight text-slate-900 sm:text-5xl lg:text-[54px]">
              {t.hero.titleLine1}
              <span className="block bg-gradient-to-r from-[#0B532A] via-[#127A3D] to-[#16A34A] bg-clip-text text-transparent">
                {t.hero.titleLine2}
              </span>
            </h1>

            <p className="text-sm font-semibold text-slate-700 sm:text-base">
              {t.hero.subtitle}
            </p>

            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed max-w-md">
              {t.hero.desc}
            </p>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-wrap items-center gap-3.5 pt-1">
            <a
              href={STORE_INFO.phoneHref}
              className="inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-[#0A4D27] via-[#116837] to-[#168C48] px-7 py-3 text-sm font-semibold text-white shadow-lg shadow-emerald-900/25 hover:-translate-y-0.5 hover:brightness-110 active:translate-y-0 transition-all"
            >
              <Phone className="h-4 w-4" />
              {t.hero.callBtn}
              <ArrowRight className="h-4 w-4" />
            </a>

            <a
              href={STORE_INFO.whatsappHref}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2.5 rounded-full border-2 border-[#15803D] bg-white px-6 py-2.5 text-sm font-semibold text-[#0B4F29] shadow-sm hover:-translate-y-0.5 hover:bg-[#EDF9F1] active:translate-y-0 transition-all"
            >
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#DCFCE7] text-[#15803D]">
                <WhatsAppIcon className="h-3.5 w-3.5" />
              </span>
              {t.hero.waBtn}
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>

          {/* 4 Elevated Trust Cards Row — Cleanly Inside 44% Column */}
          <div className="grid grid-cols-2 gap-2.5 pt-3 sm:grid-cols-4">
            {t.hero.trust.map((label, idx) => {
              const Icon = TRUST_ICONS[idx]
              return (
                <div
                  key={label}
                  className="flex items-center gap-2 rounded-2xl border border-emerald-100 bg-white/90 px-2.5 py-2.5 shadow-xs hover:border-emerald-300 transition-colors"
                >
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#EDF9F1] text-[#0F6934] border border-emerald-200/80">
                    <Icon className="h-4 w-4" />
                  </div>
                  <span className="whitespace-pre-line text-[11px] font-bold leading-tight text-slate-800">
                    {label}
                  </span>
                </div>
              )
            })}
          </div>
        </div>

        {/* Mobile/Tablet Hero Image Preview */}
        <div className="mt-8 lg:hidden overflow-hidden rounded-3xl border-4 border-white shadow-xl bg-white">
          <img
            src="/images/hero-pharmacist.jpg"
            alt="City Care Medical Store pharmacist ready to help"
            className="h-64 sm:h-80 w-full object-cover object-[75%_15%]"
          />
          <div className="flex items-center justify-between bg-[#EDF9F1] px-4 py-2.5 border-t border-emerald-100">
            <p className="font-script text-2xl font-bold text-[#0F6934]">
              Stay Healthy, Stay Happy
            </p>
            <span className="text-[11px] font-semibold text-[#0B4F29]">
              8 AM – 10 PM
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
