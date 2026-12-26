import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  RiSearchLine,
  RiMailFill,
  RiBuildingLine,
  RiGraduationCapFill,
  RiArrowRightLine,
  RiQuestionAnswerFill
} from 'react-icons/ri'
import { Hero, SectionHeader, CtaBlock, Breadcrumb, Button } from '../components/ui'
import { instructors, leadership, faqs } from '../data/site'
import { useStaff } from '../hooks/useStaff'

const initials = (name = '') =>
  name.split(' ').filter(Boolean).slice(0, 2).map((w) => w[0]).join('').toUpperCase()

const filters = ['All staff', 'Department heads', 'Instructors']

export default function Staff() {
  const [filter, setFilter] = useState('All staff')
  const [q, setQ] = useState('')
  // Instructors registered in the system with a public profile (database)
  const { staff: platformStaff } = useStaff()

  const list = instructors.filter((p) => {
    const matchesFilter = filter === 'All staff' || p.role === filter
    const matchesQuery = `${p.name} ${p.topic} ${p.faculty}`.toLowerCase().includes(q.toLowerCase())
    return matchesFilter && matchesQuery
  })

  return (
    <>
      {/* Hero Banner */}
      <Hero image="/images/hero-staff.jpg" overlay="bg-brand-navy/85" className="py-20 md:py-24">
        <span className="rounded-full bg-brand-orange px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-white">
          Academic Faculty & Leadership
        </span>
        <h1 className="mt-4 max-w-3xl text-4xl font-extrabold tracking-tight md:text-6xl text-white">
          Learn From People Who Love to Teach
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-gray-200">
          Meet the Chancellor, Vice-Chancellor, Faculty Deans, and distinguished course coordinators who shape every short course at The Open University of Sri Lanka.
        </p>
        <div className="mt-8 flex flex-wrap gap-4">
          <a
            href="#instructors"
            className="inline-flex rounded-xl bg-brand-orange px-6 py-3.5 font-bold text-white shadow-md transition hover:brightness-95"
          >
            Browse Faculty Directory
          </a>
          <a
            href="#chancellor"
            className="inline-flex rounded-xl bg-white px-6 py-3.5 font-bold text-brand-navy shadow-md transition hover:bg-gray-100"
          >
            Chancellor&rsquo;s Address
          </a>
        </div>
      </Hero>

      <Breadcrumb trail={[{ label: 'Faculty & Staff' }]} />

      {/* Leadership Messages: Chancellor & Vice Chancellor */}
      <section id="chancellor" className="mx-auto max-w-[1280px] px-5 py-16">
        <div className="grid gap-12 lg:grid-cols-2">
          {/* Chancellor Card */}
          <div className="rounded-3xl border border-gray-200 bg-white p-8 shadow-sm">
            <div className="flex items-center gap-4 border-b border-gray-100 pb-6">
              <img
                src={leadership.chancellor.image}
                alt={leadership.chancellor.name}
                className="h-20 w-20 rounded-2xl object-cover bg-gray-100"
              />
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-brand-red">
                  Official Message
                </span>
                <h3 className="text-xl font-bold text-brand-navy">{leadership.chancellor.name}</h3>
                <p className="text-xs text-gray-500 font-semibold">{leadership.chancellor.title}</p>
              </div>
            </div>
            <p className="mt-6 text-sm leading-relaxed text-gray-600">
              &ldquo;{leadership.chancellor.quote}&rdquo;
            </p>
            <p className="mt-4 text-xs leading-relaxed text-gray-500">
              {leadership.chancellor.bio}
            </p>
          </div>

          {/* Vice-Chancellor Card */}
          <div className="rounded-3xl border border-gray-200 bg-white p-8 shadow-sm">
            <div className="flex items-center gap-4 border-b border-gray-100 pb-6">
              <img
                src={leadership.viceChancellor.image}
                alt={leadership.viceChancellor.name}
                className="h-20 w-20 rounded-2xl object-cover bg-gray-100"
              />
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-brand-red">
                  Official Message
                </span>
                <h3 className="text-xl font-bold text-brand-navy">{leadership.viceChancellor.name}</h3>
                <p className="text-xs text-gray-500 font-semibold">{leadership.viceChancellor.title}</p>
              </div>
            </div>
            <p className="mt-6 text-sm leading-relaxed text-gray-600">
              &ldquo;{leadership.viceChancellor.quote}&rdquo;
            </p>
            <p className="mt-4 text-xs leading-relaxed text-gray-500">
              {leadership.viceChancellor.bio}
            </p>
          </div>
        </div>
      </section>

      {/* Faculty & Instructor Directory */}
      <section id="instructors" className="bg-brand-mist/50 py-16 border-t border-gray-200">
        <div className="mx-auto max-w-[1280px] px-5">
          <SectionHeader
            title="Faculty Deans & Short Course Coordinators"
            sub="Search by instructor name, academic discipline, or department to find your mentor."
          />

          {/* Search and Filters */}
          <div className="mb-10 flex flex-wrap items-center justify-between gap-4">
            <div role="group" aria-label="Filter staff" className="flex flex-wrap gap-2">
              {filters.map((f) => (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  aria-pressed={filter === f}
                  className={`rounded-full px-5 py-2.5 text-xs font-bold transition ${
                    filter === f
                      ? 'bg-brand-navy text-white shadow-sm'
                      : 'bg-white border border-gray-200 text-brand-navy hover:bg-gray-100'
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>

            <div className="relative min-w-[280px] flex-1 max-w-md">
              <RiSearchLine className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
              <input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Search staff by name, topic, or faculty..."
                className="w-full rounded-xl border border-gray-300 py-2.5 pl-11 pr-4 text-xs outline-none focus:border-brand-navy bg-white"
              />
            </div>
          </div>

          {list.length === 0 ? (
            <div className="rounded-3xl border border-dashed border-gray-300 p-12 text-center bg-white">
              <p className="text-sm font-semibold text-gray-600">No instructors match your search criteria.</p>
              <button
                onClick={() => { setFilter('All staff'); setQ('') }}
                className="mt-4 rounded-xl bg-brand-orange px-5 py-2 text-xs font-bold text-white"
              >
                Reset Search
              </button>
            </div>
          ) : (
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {list.map((p) => (
                <div
                  key={p.id}
                  className="flex flex-col justify-between overflow-hidden rounded-3xl border border-gray-200 bg-white p-6 shadow-sm transition hover:shadow-lg"
                >
                  <div>
                    <div className="aspect-[4/3] overflow-hidden rounded-2xl bg-gray-100">
                      <img
                        src={p.image}
                        alt={p.name}
                        className="h-full w-full object-cover"
                      />
                    </div>

                    <div className="mt-5">
                      <span className="rounded-full bg-brand-mist px-3 py-1 text-[11px] font-bold text-brand-navy">
                        {p.faculty}
                      </span>
                      <h3 className="mt-2 text-lg font-bold text-brand-navy">{p.name}</h3>
                      <p className="mt-1 text-xs font-semibold text-brand-red">{p.role}</p>
                      <p className="mt-2 text-xs text-gray-600 font-medium">Focus: {p.topic}</p>
                      <blockquote className="mt-3 border-l-2 border-brand-orange pl-3 text-xs italic text-gray-500">
                        &ldquo;{p.quote}&rdquo;
                      </blockquote>
                    </div>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-gray-100 pt-4">
                    <a
                      href={`mailto:${p.email}`}
                      className="flex items-center gap-1.5 text-xs font-bold text-brand-navy hover:text-brand-orange transition"
                    >
                      <RiMailFill size={16} className="text-brand-orange" />
                      {p.email}
                    </a>
                    <Link
                      to={`/contact?subject=Inquiry+for+${encodeURIComponent(p.name)}`}
                      className="rounded-lg bg-brand-mist px-3 py-1.5 text-xs font-bold text-brand-navy hover:bg-brand-navy hover:text-white transition"
                    >
                      Message
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Instructors registered on the portal (loaded from the database) */}
      {platformStaff.length > 0 && (
        <section id="platform-instructors" className="border-t border-gray-200 py-16">
          <div className="mx-auto max-w-[1280px] px-5">
            <SectionHeader
              title="Instructors Teaching Short Courses"
              sub="Instructors currently registered on the Short Courses portal and the courses they teach."
            />
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {platformStaff.map((p) => (
                <div
                  key={p.id}
                  className="flex flex-col justify-between rounded-3xl border border-gray-200 bg-white p-6 shadow-sm transition hover:shadow-lg"
                >
                  <div>
                    <div className="flex items-center gap-4">
                      {p.photo_url ? (
                        <img src={p.photo_url} alt={p.full_name} className="h-16 w-16 rounded-full object-cover" />
                      ) : (
                        <div
                          aria-hidden="true"
                          className="flex h-16 w-16 items-center justify-center rounded-full bg-brand-navy text-lg font-bold text-white"
                        >
                          {initials(p.full_name)}
                        </div>
                      )}
                      <div>
                        <h3 className="text-lg font-bold text-brand-navy">
                          {p.title ? `${p.title} ` : ''}{p.full_name}
                        </h3>
                        <p className="text-xs font-semibold text-brand-red">{p.department || 'Short Courses Instructor'}</p>
                      </div>
                    </div>
                    {p.qualifications && (
                      <p className="mt-4 text-xs font-medium text-gray-600">{p.qualifications}</p>
                    )}
                    {p.bio && <p className="mt-2 line-clamp-4 text-xs text-gray-500">{p.bio}</p>}
                  </div>

                  {p.courses.length > 0 && (
                    <div className="mt-5 border-t border-gray-100 pt-4">
                      <p className="text-[11px] font-bold uppercase tracking-wider text-brand-orange">Teaches</p>
                      <ul className="mt-2 space-y-1">
                        {p.courses.map((c) => (
                          <li key={c.slug}>
                            <Link
                              to={`/short-courses/${c.slug}`}
                              className="text-xs font-semibold text-brand-navy transition hover:text-brand-orange"
                            >
                              {c.title}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Frequently Asked Questions */}
      <section className="mx-auto max-w-[960px] px-5 py-20">
        <SectionHeader
          title="Frequently Asked Academic & Admission Questions"
          sub="Everything you need to know about instructor interactions, day schools, and university policies."
          center
        />

        <div className="mt-8 space-y-4">
          {faqs.map((faq, i) => (
            <details
              key={i}
              className="group rounded-2xl border border-gray-200 bg-white p-6 shadow-sm [&_summary::-webkit-details-marker]:hidden"
            >
              <summary className="flex cursor-pointer items-center justify-between gap-4 font-bold text-brand-navy">
                <span className="text-base">{faq.question}</span>
                <span className="ml-4 shrink-0 rounded-full bg-brand-mist p-1.5 text-brand-navy transition group-open:rotate-180">
                  ↓
                </span>
              </summary>
              <p className="mt-4 text-xs leading-relaxed text-gray-600 border-t border-gray-100 pt-3">
                {faq.answer}
              </p>
            </details>
          ))}
        </div>
      </section>

      <CtaBlock />
    </>
  )
}
