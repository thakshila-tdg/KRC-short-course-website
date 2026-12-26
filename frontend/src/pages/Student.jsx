import {
  RiBarChartFill,
  RiFocus3Line,
  RiTeamFill,
  RiBookOpenFill,
  RiHeartPulseFill,
  RiBriefcaseFill,
  RiShieldCheckFill,
  RiComputerFill,
  RiArrowRightLine,
  RiCheckboxCircleFill
} from 'react-icons/ri'
import { SectionHeader, CtaBlock, Breadcrumb, Button, Hero } from '../components/ui'
import { Link } from 'react-router-dom'

const chips = [
  [RiBarChartFill, 'Flexible ODL Learning'],
  [RiFocus3Line, 'Recognised State Qualifications'],
  [RiTeamFill, 'Island-Wide Supportive Community'],
]

const stats = [
  ['400,000+', 'Total Alumni Since 1980'],
  ['40,000+', 'Active Students Island-Wide'],
  ['54% / 46%', 'Female / Male Ratio'],
  ['09', 'Full Regional Hubs'],
  ['19', 'Study Centres Network'],
]

const aid = [
  ['Low Instalments', 'Pay fees in structured monthly or semester-wise instalments through Bank of Ceylon.'],
  ['Flexible Terms', 'Progress through modules at your pace without paying for future terms in advance.'],
  ['Open to All', 'Affordable state university tuition rates accessible to school leavers and working adults.'],
  ['Direct Bank Support', 'BOC educational loan schemes and easy payment plans available for accredited diplomas.'],
]

const services = [
  {
    icon: RiComputerFill,
    title: 'OUSL Moodle LMS',
    desc: '24/7 digital access to course lecture recordings, study packs, online quizzes, and direct coordinator forums.',
    link: '/student/portal',
    label: 'Open Portal'
  },
  {
    icon: RiBookOpenFill,
    title: 'Library & E-Resources',
    desc: 'Central Nawala Library plus 9 provincial regional libraries with OPAC search and digital thesis repositories.',
    link: '/library',
    label: 'Explore Library'
  },
  {
    icon: RiBriefcaseFill,
    title: 'Career Guidance Unit (CGU)',
    desc: 'Professional CV clinics, mock interview workshops, internship matchmaking, and corporate networking fairs.',
    link: '/careers',
    label: 'Career Unit'
  },
  {
    icon: RiHeartPulseFill,
    title: 'Student Health & Counseling',
    desc: 'Free, confidential psychological counseling services, peer support groups, and on-campus health clinics.',
    link: '/contact',
    label: 'Contact Support'
  },
  {
    icon: RiShieldCheckFill,
    title: 'Safe Campus & Zero Ragging',
    desc: 'Strict zero-tolerance policy against ragging, harassment, and discrimination with dedicated complaint channels.',
    link: '/about',
    label: 'Policy Details'
  },
  {
    icon: RiTeamFill,
    title: 'OUSL Art Circle & Clubs',
    desc: 'Enriching university life through theatrical productions, national visual arts exhibitions, and student unions.',
    link: '/news/ousl-art-circle-exhibition',
    label: 'Art Circle'
  },
]

export default function Student() {
  return (
    <>
      {/* Hero Section */}
      <section className="bg-brand-mist/60 border-b border-gray-200">
        <div className="mx-auto grid max-w-[1280px] items-center gap-10 px-5 py-16 lg:grid-cols-2">
          <div>
            <span className="rounded-full bg-brand-orange px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-white">
              Student Life & Services
            </span>
            <h1 className="mt-4 text-4xl font-extrabold text-brand-navy md:text-5xl tracking-tight">
              Your Learning Journey Starts Here
            </h1>
            <p className="mt-4 text-xl font-medium text-brand-navy leading-relaxed">
              Everything you need to succeed, thrive, and manage your learning experience with OUSL.
            </p>
            <p className="mt-3 text-base text-gray-600 leading-relaxed">
              Access digital learning management systems, provincial day school timetables, library archives, and student welfare services all in one centralized hub.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Button to="/student/portal" variant="primary">
                Go to Student Portal
              </Button>
              <Button to="/contact" variant="outline">
                Contact Student Welfare
              </Button>
            </div>
            <ul className="mt-8 flex flex-wrap gap-6">
              {chips.map(([Icon, t]) => (
                <li key={t} className="flex items-center gap-2 text-xs font-bold text-brand-navy">
                  <Icon size={18} className="text-brand-orange" />
                  <span>{t}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="overflow-hidden rounded-3xl shadow-xl">
            <img
              src="/images/hero-student-new.jpg"
              alt="OUSL Students studying collaboratively"
              className="aspect-[4/3] w-full object-cover"
            />
          </div>
        </div>
      </section>

      <Breadcrumb trail={[{ label: 'Student Life' }]} />

      {/* Community Numbers */}
      <section className="mx-auto max-w-[1280px] px-5 py-14">
        <SectionHeader
          title="About the OUSL Student Community"
          sub="A learning community that spans every walk of life—from ambitious school leavers to corporate executives, across Sri Lanka and abroad."
        />
        <dl className="grid gap-6 text-center sm:grid-cols-2 lg:grid-cols-5">
          {stats.map(([n, l]) => (
            <div key={l} className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm">
              <dt className="text-3xl font-black text-brand-navy">{n}</dt>
              <dd className="mt-2 text-xs font-semibold text-gray-500">{l}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Student Services Directory */}
      <section className="bg-white py-16 border-t border-gray-200">
        <div className="mx-auto max-w-[1280px] px-5">
          <SectionHeader
            title="Comprehensive Learner Support Services"
            sub="We provide dedicated academic, career, and psychological guidance to support every phase of your education."
          />

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s) => {
              const Icon = s.icon
              return (
                <div
                  key={s.title}
                  className="rounded-3xl border border-gray-200 bg-brand-mist/30 p-8 shadow-sm transition hover:shadow-lg flex flex-col justify-between"
                >
                  <div>
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-navy text-white shadow-sm mb-6">
                      <Icon size={28} />
                    </div>
                    <h3 className="text-xl font-bold text-brand-navy">{s.title}</h3>
                    <p className="mt-2 text-xs leading-relaxed text-gray-600">{s.desc}</p>
                  </div>
                  <Link
                    to={s.link}
                    className="mt-6 inline-flex items-center gap-1.5 text-xs font-bold text-brand-red hover:text-brand-orange transition"
                  >
                    {s.label} <RiArrowRightLine size={16} />
                  </Link>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Student Financial Aid & Instalment Support */}
      <section className="bg-brand-mist/60 py-16 border-t border-gray-200">
        <div className="mx-auto max-w-[1280px] px-5">
          <SectionHeader
            title="Flexible Financial Aid & Instalment Plans"
            sub="We believe the cost of education should never prevent a motivated student from advancing their knowledge and career."
          />

          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {aid.map(([t, s]) => (
              <li key={t} className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
                <RiCheckboxCircleFill className="text-brand-orange mb-3" size={24} />
                <h3 className="text-lg font-bold text-brand-navy">{t}</h3>
                <p className="mt-2 text-xs leading-relaxed text-gray-600">{s}</p>
              </li>
            ))}
          </ul>

          <div className="mt-10 rounded-3xl bg-brand-navy p-8 text-white flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h4 className="text-xl font-bold">Need Guidance on Course Fees or BOC Vouchers?</h4>
              <p className="text-xs text-gray-300 mt-1">
                Our Student Advisory Desk at the Colombo Regional Centre is available to help you configure an instalment plan.
              </p>
            </div>
            <Button to="/contact" variant="primary" className="shrink-0">
              Speak with a Counselor
            </Button>
          </div>
        </div>
      </section>

      <CtaBlock />
    </>
  )
}
