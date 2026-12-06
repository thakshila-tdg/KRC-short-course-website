import { Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { isStaff } from '../lib/permissions'
import {
  RiGlobalLine,
  RiBuildingLine,
  RiSmartphoneLine,
  RiMapPinFill,
  RiTimeLine,
  RiArrowRightLine,
  RiCheckboxCircleFill,
  RiMailLine,
  RiPhoneFill,
  RiBankCardFill,
  RiInformationLine
} from 'react-icons/ri'
import { Hero, Breadcrumb, Button, CtaBlock, SectionHeader } from '../components/ui'

const methods = [
  {
    id: 'online',
    icon: RiGlobalLine,
    badge: 'Recommended',
    badgeColor: 'bg-emerald-100 text-emerald-800',
    iconBg: 'bg-emerald-500',
    border: 'border-emerald-200',
    bg: 'bg-emerald-50',
    title: 'Pay Online',
    subtitle: "People's Bank CyberSource Gateway",
    steps: [
      <>Go to the <strong>OUSL Online Payment / Find Invoice Page</strong> or the <strong>Make Payment – OUSL Portal</strong>.</>,
      <>Enter your <strong>Student ID / S-Number, Registration Number, SIN/Voucher Reference, or NIC Number</strong>.</>,
      <>Review your fee invoice (tuition and non-tuition fees).</>,
      <>Pay securely via <strong>People's Bank CyberSource gateway</strong> using a credit or debit card (ensure online bank approval is active for debit cards).</>,
    ],
    cta: { label: 'Go to Online Payment', href: 'https://pay.ou.ac.lk', btnColor: 'bg-emerald-500 hover:brightness-95 text-white' },
    note: null,
  },
  {
    id: 'branch',
    icon: RiBuildingLine,
    badge: null,
    iconBg: 'bg-blue-500',
    border: 'border-blue-200',
    bg: 'bg-blue-50',
    title: "People's Bank Branch Cash Deposit",
    subtitle: "Pay at any People's Bank branch island-wide",
    steps: [
      <>Access your invoice or download the <strong>People's Bank Cash Deposit Slip / Voucher</strong>.</>,
      <>Fill out the bank paying voucher and pay at <strong>any People's Bank branch</strong>.</>,
      <>If you do not receive an SMS confirmation, email your receipt and deposit slip to <a href="mailto:payments@ousl.lk" className="font-bold text-blue-700 underline">payments@ousl.lk</a>.</>,
    ],
    cta: null,
    note: "Keep your deposit slip safe until your payment is confirmed via SMS.",
  },
  {
    id: 'cdm',
    icon: RiSmartphoneLine,
    badge: null,
    iconBg: 'bg-purple-500',
    border: 'border-purple-200',
    bg: 'bg-purple-50',
    title: "People's Bank CDM or Online Transfer",
    subtitle: "Cash Deposit Machine or internet banking",
    steps: [
      <>Deposit or transfer the fee to the official OUSL account at People's Bank.</>,
      <>Account Number: <strong className="font-mono text-purple-700 text-base">174100151189657</strong></>,
      <>Email the transfer / CDM receipt to <a href="mailto:payments@ousl.lk" className="font-bold text-purple-700 underline">payments@ousl.lk</a>.</>,
    ],
    cta: null,
    note: null,
  },
  {
    id: 'counter',
    icon: RiMapPinFill,
    badge: null,
    iconBg: 'bg-brand-orange',
    border: 'border-orange-200',
    bg: 'bg-orange-50',
    title: 'OUSL Centre Cash Payment',
    subtitle: 'Colombo & Kandy centres – Shroff counter',
    steps: [
      <>Pay directly at the <strong>Shroff counter in person</strong> (available at Colombo and Kandy regional / study centres).</>,
      <>Email the receipt to your respective academic centre.</>,
    ],
    cta: null,
    note: "Available on weekdays during official working hours only.",
  },
]

export default function Fees() {
  const { user } = useAuth()
  // Staff (instructor, admin, super admin) have no use for the student fee guide
  if (isStaff(user)) {
    return <Navigate to="/admin/dashboard" replace />
  }
  return (
    <>
      {/* ── Hero ─────────────────────────────────────────────── */}
      <Hero image="/images/hero-home.jpg" overlay="bg-brand-navy/85" className="py-14 md:py-20">
        <span className="rounded-full bg-brand-orange px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-white">
          Fee Payment Guide
        </span>
        <h1 className="mt-4 max-w-3xl text-3xl font-extrabold tracking-tight text-white md:text-5xl">
          How to Pay Your OUSL Fees
        </h1>
        <p className="mt-4 max-w-2xl text-base text-gray-200">
          Pay your tuition and non-tuition fees securely using one of the four official methods below. Processing takes up to{' '}
          <span className="font-bold text-brand-orange">3 working days</span>.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Button to="/apply" variant="primary" className="text-sm px-5 py-2.5">
            Apply Now
          </Button>
          <a
            href="https://pay.ou.ac.lk"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl border-2 border-white/40 bg-white/10 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-white/20"
          >
            <RiGlobalLine size={16} /> Go to Online Payment
          </a>
        </div>
      </Hero>

      <Breadcrumb trail={[{ label: 'Fee Payment Guide' }]} />

      {/* ── Processing notice banner ─────────────────────────── */}
      <div className="border-b border-amber-200 bg-amber-50">
        <div className="mx-auto flex max-w-[1280px] items-center gap-3 px-5 py-3 text-xs text-amber-900">
          <RiTimeLine size={16} className="shrink-0 text-amber-600" />
          <p>
            <strong>Processing Time:</strong> All payment methods take up to{' '}
            <strong>3 working days</strong> to reflect. Not confirmed after 3 days? Email{' '}
            <a href="mailto:payments@ousl.lk" className="font-bold underline">
              payments@ousl.lk
            </a>{' '}
            with your receipt.
          </p>
        </div>
      </div>

      {/* ── Payment Method Cards ─────────────────────────────── */}
      <section className="mx-auto max-w-[1280px] px-5 py-14">
        <SectionHeader
          title="Choose Your Payment Method"
          sub="Select the method that suits you best. All payments go to the official OUSL People's Bank account."
          center
        />

        <div className="grid gap-6 md:grid-cols-2">
          {methods.map(({ id, icon: Icon, badge, badgeColor, iconBg, border, bg, title, subtitle, steps, cta, note }) => (
            <div
              key={id}
              className={`rounded-2xl border ${border} ${bg} p-7 flex flex-col gap-5 transition hover:shadow-md`}
            >
              {/* Header */}
              <div className="flex items-start gap-4">
                <span className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full ${iconBg} text-white`}>
                  <Icon size={22} />
                </span>
                <div>
                  {badge && (
                    <span className={`mb-1 inline-block rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider ${badgeColor}`}>
                      {badge}
                    </span>
                  )}
                  <h3 className="text-lg font-extrabold leading-tight text-brand-navy">{title}</h3>
                  <p className="text-xs text-gray-500 mt-0.5">{subtitle}</p>
                </div>
              </div>

              {/* Steps */}
              <ol className="space-y-2.5 text-sm text-gray-700 list-decimal pl-5">
                {steps.map((step, i) => (
                  <li key={i}>{step}</li>
                ))}
              </ol>

              {/* Note */}
              {note && (
                <div className="flex items-start gap-2 rounded-xl bg-white/70 border border-white/80 px-4 py-3 text-xs text-gray-600">
                  <RiInformationLine size={15} className="shrink-0 mt-0.5 text-gray-400" />
                  <span>{note}</span>
                </div>
              )}

              {/* CTA */}
              {cta && (
                <a
                  href={cta.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center gap-2 self-start rounded-xl px-5 py-2.5 text-sm font-bold transition ${cta.btnColor}`}
                >
                  {cta.label} <RiArrowRightLine size={15} />
                </a>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* ── Account Details ───────────────────────────────────── */}
      <section className="bg-brand-mist py-12">
        <div className="mx-auto max-w-[800px] px-5">
          <div className="rounded-2xl border border-brand-navy/10 bg-white p-8 shadow-sm">
            <div className="flex items-center gap-3 mb-5">
              <RiBankCardFill size={22} className="text-brand-orange" />
              <h3 className="text-lg font-extrabold text-brand-navy">Official OUSL Bank Account Details</h3>
            </div>
            <div className="grid gap-3 sm:grid-cols-2 text-sm">
              {[
                ['Bank', "People's Bank"],
                ['Account Name', 'The Open University of Sri Lanka'],
                ['Account Number', '174100151189657'],
                ['Branch', 'Main Branch'],
              ].map(([label, value]) => (
                <div key={label} className="flex items-start gap-2">
                  <RiCheckboxCircleFill size={15} className="mt-0.5 shrink-0 text-brand-orange" />
                  <span>
                    <span className="text-gray-500 font-medium">{label}: </span>
                    <strong className="text-brand-navy font-mono">{value}</strong>
                  </span>
                </div>
              ))}
            </div>
            <p className="mt-5 text-xs text-gray-500 leading-relaxed">
              Always quote your <strong>Student ID / NIC / Application Reference</strong> in the bank transfer description or on the deposit slip so your payment can be matched to your record automatically.
            </p>
          </div>
        </div>
      </section>

      {/* ── Contact for payment issues ────────────────────────── */}
      <section className="mx-auto max-w-[1280px] px-5 py-12">
        <div className="rounded-2xl bg-brand-navy p-8 text-white text-center">
          <h3 className="text-xl font-extrabold mb-2">Need Help with Your Payment?</h3>
          <p className="text-sm text-gray-300 mb-6 max-w-xl mx-auto">
            If your payment hasn't been confirmed after 3 working days, or you're facing any issues, contact the OUSL Finance Division directly.
          </p>
          <div className="flex flex-wrap justify-center gap-4 text-sm">
            <a
              href="mailto:payments@ousl.lk"
              className="inline-flex items-center gap-2 rounded-xl bg-white/10 border border-white/20 px-5 py-2.5 font-semibold text-white hover:bg-white/20 transition"
            >
              <RiMailLine size={16} /> payments@ousl.lk
            </a>
            <a
              href="tel:+94112881000"
              className="inline-flex items-center gap-2 rounded-xl bg-brand-orange px-5 py-2.5 font-semibold text-white hover:brightness-95 transition"
            >
              <RiPhoneFill size={16} /> +94 11 2881000
            </a>
          </div>
        </div>
      </section>

      <CtaBlock />
    </>
  )
}
