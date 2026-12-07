import {
  ArrowRight,
  Award,
  CalendarCheck,
  CheckCircle2,
  Clock,
  FileCheck2,
  HeartHandshake,
  MapPin,
  Package,
  PackageCheck,
  Phone,
  ShieldCheck,
  Sparkles,
  ThermometerSnowflake,
  Truck,
  Users,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import PageHeader from '../components/PageHeader'
import { WhatsAppIcon } from '../components/SocialIcons'
import { STORE_INFO } from '../data/pharmacyData'

const VALUES = [
  {
    icon: ShieldCheck,
    title: '100% Genuine Medicines',
    desc: 'Every batch is sourced strictly from authorized pharmaceutical distributors with proper expiry & cold-chain checks.',
  },
  {
    icon: Users,
    title: 'Qualified Pharmacists',
    desc: 'Our experienced team verifies prescriptions carefully and explains dosage, timing, and precautions clearly.',
  },
  {
    icon: HeartHandshake,
    title: 'Patient-First Care',
    desc: 'Whether it is an urgent late-evening medicine or routine monthly refills, we treat every customer like family.',
  },
  {
    icon: Award,
    title: 'Wide Healthcare Range',
    desc: 'From chronic care tablets to baby nutrition, dermatology skincare, and digital monitors under one roof.',
  },
]

const STATS = [
  { icon: Users, value: '10,000+', label: 'Happy Customers' },
  { icon: Package, value: '5,000+', label: 'Genuine Products' },
  { icon: CalendarCheck, value: '7 Days', label: 'Open Every Week' },
  { icon: ShieldCheck, value: '100%', label: 'Verified Sourcing' },
]

const MILESTONES = [
  {
    icon: Truck,
    year: 'Step 01',
    title: 'Authorized Distributor Sourcing',
    desc: 'We procure every medicine directly from licensed C&F agents and verified stockists — zero grey-market sourcing.',
  },
  {
    icon: ThermometerSnowflake,
    year: 'Step 02',
    title: 'Batch & Cold-Chain Inspection',
    desc: 'Insulin, vaccines, eye drops, and probiotics are checked on arrival and stored at strict 2°C–8°C refrigeration.',
  },
  {
    icon: FileCheck2,
    year: 'Step 03',
    title: 'Dual Pharmacist Verification',
    desc: 'Every prescription is cross-checked for exact strength, dosage timing, and drug interactions before billing.',
  },
  {
    icon: PackageCheck,
    year: 'Step 04',
    title: 'Safe Packaging & Guidance',
    desc: 'Orders leave with clear GST billing, expiry visibility, and easy-to-follow usage notes for home care.',
  },
]

const TEAM_MEMBERS = [
  {
    image: '/images/team-arvind.jpg',
    name: 'Dr. Arvind Kumar (B.Pharm)',
    role: 'Chief Pharmacist & Store Head',
    regNumber: 'UPPC-REG-48219',
    desc: '12+ years of clinical dispensing experience, specializing in chronic diabetes & cardiac prescription care.',
  },
  {
    image: '/images/team-sneha.jpg',
    name: 'Sneha Pandey (D.Pharm)',
    role: 'Senior Dispensing Pharmacist',
    regNumber: 'UPPC-REG-53904',
    desc: 'Guides families on pediatric formulations, baby care nutrition, and safe supplement combinations.',
  },
  {
    image: '/images/team-rohit.jpg',
    name: 'Rohit Mishra',
    role: 'WhatsApp Desk & Express Delivery Lead',
    regNumber: 'Store Operations Lead',
    desc: 'Ensures rapid stock confirmation on WhatsApp and timely same-day doorstep delivery across Lucknow.',
  },
]

function AboutPage() {
  return (
    <>
      <PageHeader
        breadcrumb="About Us"
        badge="Your Trusted Pharmacy in Lucknow"
        title="About Our Pharmacy"
        subtitle="Serving Lucknow families with authentic medicines, expert pharmacist guidance, and compassionate healthcare support."
      />

      {/* Story + Store Image */}
      <section className="py-12 bg-[#F6FBF8]">
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 sm:px-6 lg:grid-cols-12">
          <div className="lg:col-span-6 overflow-hidden rounded-3xl border-4 border-white shadow-xl bg-white">
            <img
              src="/images/store-front.jpg"
              alt="City Care Medical Store Lucknow"
              className="h-72 sm:h-96 w-full object-cover"
            />
          </div>

          <div className="lg:col-span-6 space-y-5">
            <span className="inline-block rounded-full bg-emerald-100 px-3.5 py-1 text-xs font-semibold text-[#0D5B2E]">
              Who We Are
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              Committed to Quality Medicines &amp; Honest Care
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Located at <strong>{STORE_INFO.address}</strong>, City Care
              Medical Store was built with a simple promise: making authentic
              healthcare products accessible, transparent, and stress-free for
              every household.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              Our experienced staff double-checks every prescription, maintains
              strict storage temperatures for sensitive medicines like insulin,
              and helps you understand your health devices and supplements
              without rushing.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              {[
                'Licensed & Registered Pharmacy',
                'Temperature-Controlled Storage',
                'Same-Day Local Home Delivery',
                'Transparent GST Billing',
              ].map((point) => (
                <div
                  key={point}
                  className="flex items-center gap-2 text-xs font-semibold text-slate-800"
                >
                  <CheckCircle2 className="h-4 w-4 text-[#16A34A] shrink-0" />
                  <span>{point}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                to="/products"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#0B532A] to-[#168C48] px-6 py-2.5 text-sm font-semibold text-white shadow hover:brightness-110 transition-all"
              >
                Explore Products
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full border border-[#15803D] bg-white px-6 py-2.5 text-sm font-semibold text-[#0B4F29] hover:bg-emerald-50 transition-all"
              >
                <MapPin className="h-4 w-4 text-[#16A34A]" />
                Visit Our Store
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Strip */}
      <section className="py-8 bg-white border-y border-emerald-100">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-4 px-4 sm:px-6 lg:grid-cols-4">
          {STATS.map(({ icon: StatIcon, value, label }) => (
            <div
              key={label}
              className="premium-card rounded-2xl bg-[#EDF9F1] border border-emerald-100 p-5 text-center space-y-1.5"
            >
              <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-xl bg-white text-[#15803D] border border-emerald-100 shadow-2xs">
                <StatIcon className="h-5 w-5" />
              </div>
              <p className="text-2xl sm:text-3xl font-extrabold text-[#0B532A]">
                {value}
              </p>
              <p className="text-xs font-semibold text-slate-600">{label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Core Values */}
      <section className="py-14 bg-[#F6FBF8]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white border border-emerald-200 px-3.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#0D5B2E] shadow-2xs mb-2.5">
              <HeartHandshake className="h-3.5 w-3.5 text-[#16A34A]" />
              Our Core Values
            </span>
            <div className="flex items-center justify-center gap-4">
              <span className="hidden sm:block h-px w-14 md:w-24 bg-gradient-to-r from-transparent to-emerald-300" />
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900">
                Why Families Trust City Care
              </h2>
              <span className="hidden sm:block h-px w-14 md:w-24 bg-gradient-to-l from-transparent to-emerald-300" />
            </div>
            <p className="mt-1.5 text-sm text-slate-600">
              Our commitment goes beyond handing over medicines — we care about
              your recovery and daily wellness.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {VALUES.map(({ icon: Icon, title, desc }, idx) => (
              <div
                key={title}
                className="premium-card premium-card-hover rounded-3xl border border-emerald-100 bg-white p-6 flex flex-col justify-between space-y-5"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#EDF9F1] to-[#DCFCE7] border border-emerald-200/80 text-[#15803D]">
                      <Icon className="h-6 w-6" />
                    </div>
                    <span className="text-xs font-extrabold text-emerald-600/70">
                      0{idx + 1}
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-slate-900">
                    {title}
                  </h3>
                  <p className="mt-2 text-xs text-slate-600 leading-relaxed">
                    {desc}
                  </p>
                </div>

                <div className="pt-3 border-t border-emerald-50 flex items-center gap-1.5 text-[11px] font-semibold text-[#15803D]">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  City Care Standard
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quality & Cold-Chain Assurance Pipeline */}
      <section className="py-14 bg-white border-y border-emerald-100">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EDF9F1] border border-emerald-200 px-3.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#0D5B2E] mb-2.5">
              <ThermometerSnowflake className="h-3.5 w-3.5 text-[#16A34A]" />
              4-Point Quality Protocol
            </span>
            <div className="flex items-center justify-center gap-4">
              <span className="hidden sm:block h-px w-12 md:w-20 bg-gradient-to-r from-transparent to-emerald-300" />
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900">
                How We Guarantee Authentic Medicines
              </h2>
              <span className="hidden sm:block h-px w-12 md:w-20 bg-gradient-to-l from-transparent to-emerald-300" />
            </div>
            <p className="mt-1.5 text-sm text-slate-600">
              Every single product passes strict checks from warehouse arrival to
              the moment it reaches your hands.
            </p>
          </div>

          <div className="relative">
            {/* Subtle Connector Line Behind Cards (Desktop) */}
            <div
              aria-hidden="true"
              className="hidden lg:block absolute top-11 left-12 right-12 h-0.5 bg-gradient-to-r from-emerald-200 via-emerald-400 to-emerald-200"
            />

            <div className="relative grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {MILESTONES.map((step) => {
                const StepIcon = step.icon
                return (
                  <div
                    key={step.year}
                    className="premium-card premium-card-hover rounded-3xl border border-emerald-100 bg-gradient-to-b from-[#F7FCF9] to-white p-6 flex flex-col justify-between space-y-4"
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-[#0B532A] to-[#168C48] text-white shadow-sm">
                          <StepIcon className="h-5 w-5" />
                        </span>
                        <span className="rounded-full bg-[#EDF9F1] border border-emerald-200 px-2.5 py-0.5 text-[10px] font-semibold text-[#0D5B2E]">
                          {step.year}
                        </span>
                      </div>

                      <h3 className="text-base font-bold text-slate-900">
                        {step.title}
                      </h3>
                      <p className="text-xs text-slate-600 leading-relaxed">
                        {step.desc}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-emerald-100/80 flex items-center gap-1.5 text-[11px] font-semibold text-[#15803D]">
                      <ShieldCheck className="h-3.5 w-3.5" />
                      Verified Quality Gate
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Meet Our Pharmacy Team */}
      <section className="py-14 bg-[#F6FBF8]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white border border-emerald-200 px-3.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#0D5B2E] shadow-2xs mb-2.5">
              <Sparkles className="h-3.5 w-3.5 text-[#16A34A]" />
              Caring Professionals
            </span>
            <div className="flex items-center justify-center gap-4">
              <span className="hidden sm:block h-px w-14 md:w-24 bg-gradient-to-r from-transparent to-emerald-300" />
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900">
                Meet Our Pharmacy Team
              </h2>
              <span className="hidden sm:block h-px w-14 md:w-24 bg-gradient-to-l from-transparent to-emerald-300" />
            </div>
            <p className="mt-1.5 text-sm text-slate-600">
              Friendly, qualified experts dedicated to guiding you with accurate
              medication information.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {TEAM_MEMBERS.map((member) => (
              <div
                key={member.name}
                className="premium-card premium-card-hover group rounded-3xl border border-emerald-100 bg-white p-3 flex flex-col"
              >
                <div className="h-64 w-full overflow-hidden rounded-2xl bg-[#EDF9F1]">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="h-full w-full object-cover object-top group-hover:scale-105 transition-transform duration-300"
                  />
                </div>

                <div className="p-4 flex-1 flex flex-col justify-between space-y-2.5">
                  <div>
                    <span className="inline-block rounded-full bg-[#EDF9F1] border border-emerald-200 px-2.5 py-0.5 text-[10px] font-semibold text-[#0D5B2E] mb-2">
                      {member.role}
                    </span>
                    <h3 className="text-base sm:text-lg font-bold text-slate-900">
                      {member.name}
                    </h3>
                    <p className="mt-0.5 text-[11px] font-mono font-bold text-[#0F6934]">
                      {member.regNumber}
                    </p>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {member.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA Banner */}
      <section className="pb-12 bg-[#F6FBF8]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="rounded-3xl bg-gradient-to-r from-[#0A4D27] to-[#15783E] p-7 sm:p-9 text-white flex flex-col lg:flex-row items-center justify-between gap-6 shadow-xl">
            <div className="space-y-2 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-emerald-200">
                <Clock className="h-4 w-4" />
                {STORE_INFO.hoursShort}
                <span className="hidden sm:inline">•</span>
                <Truck className="hidden sm:inline h-4 w-4" />
                <span className="hidden sm:inline">Same-Day Home Delivery</span>
              </div>
              <h2 className="text-2xl font-bold">
                Need Advice or Want to Check Medicine Stock?
              </h2>
              <p className="text-sm text-emerald-100">
                Call our pharmacy desk or message us on WhatsApp anytime during
                store hours.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href={STORE_INFO.phoneHref}
                className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-[#0B4F29] hover:bg-emerald-50 transition-colors"
              >
                <Phone className="h-4 w-4" />
                Call Now
              </a>
              <a
                href={STORE_INFO.whatsappHref}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-white/10 px-5 py-2.5 text-sm font-semibold text-white hover:bg-white/20 transition-colors"
              >
                <WhatsAppIcon className="h-4 w-4" />
                WhatsApp Us
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export default AboutPage
