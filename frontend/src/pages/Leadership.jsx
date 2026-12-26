import { Link } from 'react-router-dom'
import {
  RiAwardFill,
  RiBuildingLine,
  RiMailFill,
  RiPhoneFill,
  RiGraduationCapFill,
  RiBookOpenFill,
  RiGovernmentFill
} from 'react-icons/ri'
import { Hero, Breadcrumb, SectionHeader, CtaBlock } from '../components/ui'
import { leadership, faculties } from '../data/site'

const officers = [
  { role: 'The Registrar', name: 'Mrs. W. L. V. Kanthi', email: 'registrar@ou.ac.lk', desc: 'Custodian of university records, admissions, legal statutes, and graduation proceedings.' },
  { role: 'The Bursar', name: 'Mr. P. A. D. R. Wijeratne', email: 'bursar@ou.ac.lk', desc: 'Directs financial administration, BOC student fee reconciliation, and research grant allocations.' },
  { role: 'The Librarian', name: 'Dr. (Mrs.) P. K. S. Manatunga', email: 'librarian@ou.ac.lk', desc: 'Oversees the Central Library at Nawala and lending networks across all 9 regional branches.' },
]

export default function Leadership() {
  return (
    <>
      {/* Hero Banner */}
      <Hero image="/images/hero-staff.jpg" overlay="bg-brand-navy/90" className="py-16 md:py-20">
        <span className="rounded-full bg-brand-orange px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-white">
          University Governance • State University
        </span>
        <h1 className="mt-4 max-w-3xl text-3xl font-extrabold tracking-tight md:text-5xl text-white">
          Chancellor & Leadership
        </h1>
        <p className="mt-4 max-w-2xl text-base md:text-lg text-gray-200 leading-relaxed">
          Guided by distinguished scholars, institutional visionaries, and academic deans committed to empowering learners through flexible open and distance education across Sri Lanka.
        </p>
      </Hero>

      <Breadcrumb trail={[{ label: 'Chancellor & Leadership' }]} />

      <div className="mx-auto max-w-[1280px] px-5 py-12">
        {/* Principal Leadership: Chancellor & Vice-Chancellor */}
        <section className="mb-16">
          <SectionHeader
            title="University Academic Leadership"
            sub="Meet the principal executive officers steering the academic mission and strategic growth of OUSL."
          />

          <div className="grid gap-12 lg:grid-cols-2">
            {/* The Chancellor */}
            <div className="flex flex-col rounded-3xl border border-gray-200 bg-white p-8 shadow-sm">
              <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 border-b border-gray-100 pb-6 text-center sm:text-left">
                <div className="h-28 w-28 shrink-0 overflow-hidden rounded-2xl bg-gray-100 shadow-md">
                  <img src={leadership.chancellor.image} alt={leadership.chancellor.name} className="h-full w-full object-cover" />
                </div>
                <div>
                  <span className="rounded-full bg-red-100 px-3 py-0.5 text-xs font-bold uppercase tracking-wider text-brand-red">
                    Head of the University
                  </span>
                  <h3 className="mt-2 text-2xl font-bold text-brand-navy">{leadership.chancellor.name}</h3>
                  <p className="text-xs font-semibold text-gray-500">{leadership.chancellor.title}</p>
                </div>
              </div>

              <div className="mt-6 space-y-4 text-sm text-gray-600 leading-relaxed">
                <p>{leadership.chancellor.bio}</p>
                <div className="rounded-2xl border-l-4 border-brand-orange bg-brand-mist/50 p-4">
                  <p className="italic text-xs text-gray-700 font-medium">
                    &ldquo;{leadership.chancellor.quote}&rdquo;
                  </p>
                </div>
              </div>
            </div>

            {/* The Vice-Chancellor */}
            <div className="flex flex-col rounded-3xl border border-gray-200 bg-white p-8 shadow-sm">
              <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 border-b border-gray-100 pb-6 text-center sm:text-left">
                <div className="h-28 w-28 shrink-0 overflow-hidden rounded-2xl bg-gray-100 shadow-md">
                  <img src={leadership.viceChancellor.image} alt={leadership.viceChancellor.name} className="h-full w-full object-cover" />
                </div>
                <div>
                  <span className="rounded-full bg-blue-100 px-3 py-0.5 text-xs font-bold uppercase tracking-wider text-brand-navy">
                    Chief Academic & Executive Officer
                  </span>
                  <h3 className="mt-2 text-2xl font-bold text-brand-navy">{leadership.viceChancellor.name}</h3>
                  <p className="text-xs font-semibold text-gray-500">{leadership.viceChancellor.title}</p>
                </div>
              </div>

              <div className="mt-6 space-y-4 text-sm text-gray-600 leading-relaxed">
                <p>{leadership.viceChancellor.bio}</p>
                <div className="rounded-2xl border-l-4 border-brand-orange bg-brand-mist/50 p-4">
                  <p className="italic text-xs text-gray-700 font-medium">
                    &ldquo;{leadership.viceChancellor.quote}&rdquo;
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Officers of the University */}
        <section className="mb-16">
          <SectionHeader
            title="Principal Officers of the University"
            sub="Executive administrative custodians directing student admissions, fiscal operations, and library resources."
          />

          <div className="grid gap-6 md:grid-cols-3">
            {officers.map((off) => (
              <div key={off.role} className="flex flex-col justify-between rounded-3xl border border-gray-200 bg-white p-6 shadow-sm">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-brand-orange">{off.role}</span>
                  <h4 className="mt-2 text-lg font-bold text-brand-navy">{off.name}</h4>
                  <p className="mt-3 text-xs text-gray-600 leading-relaxed">{off.desc}</p>
                </div>
                <div className="mt-6 border-t border-gray-100 pt-3">
                  <a href={`mailto:${off.email}`} className="flex items-center gap-2 text-xs font-semibold text-brand-navy hover:text-brand-orange transition">
                    <RiMailFill size={14} className="text-brand-orange" />
                    <span>{off.email}</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Deans of the 6 Faculties */}
        <section className="mb-16">
          <SectionHeader
            title="Deans of Faculties"
            sub="Academic leaders heading the 6 constituent faculties that design and deliver OUSL short courses."
          />

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {faculties.map((f) => (
              <div key={f.id} className="overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-sm transition hover:shadow-lg">
                <div className="h-40 overflow-hidden bg-gray-100">
                  <img src={f.image} alt={f.name} className="h-full w-full object-cover transition duration-500 hover:scale-105" />
                </div>
                <div className="p-6">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-brand-orange">{f.shortName}</span>
                  <h4 className="mt-1 text-base font-bold text-brand-navy">{f.name}</h4>
                  <p className="mt-2 text-xs font-semibold text-gray-800">Dean: {f.dean}</p>
                  <p className="mt-2 text-xs text-gray-500 line-clamp-3">{f.description}</p>

                  <div className="mt-4 border-t border-gray-100 pt-3">
                    <Link
                      to={`/short-courses?faculty=${encodeURIComponent(f.name)}`}
                      className="inline-flex items-center gap-1 text-xs font-bold text-brand-navy hover:text-brand-orange transition"
                    >
                      View {f.coursesCount} Short Courses →
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      <CtaBlock />
    </>
  )
}
