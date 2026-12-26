import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  RiGitMergeFill,
  RiTimeLine,
  RiMoneyDollarCircleLine,
  RiGlobalLine,
  RiBuildingLine,
  RiCheckDoubleLine,
  RiArrowRightLine
} from 'react-icons/ri'
import { Hero, Breadcrumb, CtaBlock, Button } from '../components/ui'
import { useCourses } from '../hooks/useCourses'

export default function Compare() {
  // Courses come from the database; the compare table needs the full records (curriculum, eligibility)
  const { courses, loading } = useCourses({ full: true })

  // The visitor's choices. Until they pick something, the first three courses are shown.
  const [course1Slug, setCourse1Slug] = useState('')
  const [course2Slug, setCourse2Slug] = useState('')
  const [course3Slug, setCourse3Slug] = useState('')

  if (courses.length === 0) {
    return (
      <section className="mx-auto max-w-[1280px] px-5 py-32 text-center" role="status" aria-live="polite">
        <p className="text-sm font-semibold text-gray-600">
          {loading ? 'Loading courses\u2026' : 'Courses could not be loaded. Please try again later.'}
        </p>
      </section>
    )
  }

  const pick = (slug, index) =>
    courses.find((c) => c.slug === slug) || courses[Math.min(index, courses.length - 1)]
  const c1 = pick(course1Slug, 0)
  const c2 = pick(course2Slug, 1)
  const c3 = pick(course3Slug, 2)

  const compared = [c1, c2, c3]

  return (
    <>
      <Hero image="/images/hero-home.jpg" overlay="bg-brand-navy/85" className="py-16 md:py-20">
        <span className="rounded-full bg-brand-orange px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-white">
          Decision Assistant
        </span>
        <h1 className="mt-4 max-w-3xl text-4xl font-extrabold tracking-tight md:text-5xl text-white">
          Compare OUSL Short Courses
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-gray-200">
          Compare course curriculum, duration, tuition fees, and admission criteria side-by-side to choose the best qualification for your career.
        </p>
      </Hero>

      <Breadcrumb trail={[{ label: 'Compare Courses' }]} />

      <section className="mx-auto max-w-[1280px] px-5 py-12">
        {/* Course Selectors */}
        <div className="grid gap-6 md:grid-cols-3 mb-10">
          {[
            { val: c1.slug, set: setCourse1Slug, label: 'Course 1' },
            { val: c2.slug, set: setCourse2Slug, label: 'Course 2' },
            { val: c3.slug, set: setCourse3Slug, label: 'Course 3' },
          ].map((item, i) => (
            <div key={i} className="rounded-2xl border border-gray-200 bg-white p-4 shadow-sm">
              <label className="block text-xs font-bold uppercase tracking-wider text-brand-orange mb-2">
                Select {item.label}
              </label>
              <select
                value={item.val}
                onChange={(e) => item.set(e.target.value)}
                className="w-full rounded-xl border border-gray-300 p-2.5 text-xs font-medium text-gray-800 outline-none focus:border-brand-navy"
              >
                {courses.map((c) => (
                  <option key={c.slug} value={c.slug}>
                    {c.title}
                  </option>
                ))}
              </select>
            </div>
          ))}
        </div>

        {/* Side by Side Comparison Table */}
        <div className="overflow-x-auto rounded-3xl border border-gray-200 bg-white shadow-xl">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-gray-200 bg-brand-navy text-white">
                <th className="p-5 font-bold w-1/4">Criteria</th>
                {compared.map((c, i) => (
                  <th key={i} className="p-5 font-bold w-1/4">
                    <span className="text-[10px] text-brand-orange uppercase block">{c.category}</span>
                    <span className="text-sm font-extrabold line-clamp-2 mt-1">{c.title}</span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              <tr>
                <td className="p-5 font-bold text-gray-700 bg-gray-50">Course Preview</td>
                {compared.map((c, i) => (
                  <td key={i} className="p-5">
                    <img
                      src={c.image || c.fallbackImage}
                      alt={c.title}
                      className="h-28 w-full rounded-xl object-cover"
                    />
                  </td>
                ))}
              </tr>

              <tr>
                <td className="p-5 font-bold text-gray-700 bg-gray-50">Total Course Fee</td>
                {compared.map((c, i) => (
                  <td key={i} className="p-5">
                    <span className="text-base font-extrabold text-brand-navy">{c.fee}</span>
                    <span className="block text-[11px] text-gray-500 mt-0.5">Payable via BOC Nawala</span>
                  </td>
                ))}
              </tr>

              <tr>
                <td className="p-5 font-bold text-gray-700 bg-gray-50">Duration</td>
                {compared.map((c, i) => (
                  <td key={i} className="p-5 font-semibold text-gray-800">{c.duration}</td>
                ))}
              </tr>

              <tr>
                <td className="p-5 font-bold text-gray-700 bg-gray-50">Delivery Format</td>
                {compared.map((c, i) => (
                  <td key={i} className="p-5">
                    <span className="rounded-full bg-brand-mist border border-brand-navy/20 px-3 py-1 font-bold text-brand-navy">
                      {c.mode}
                    </span>
                  </td>
                ))}
              </tr>

              <tr>
                <td className="p-5 font-bold text-gray-700 bg-gray-50">Faculty & Department</td>
                {compared.map((c, i) => (
                  <td key={i} className="p-5 text-gray-600">
                    <strong className="text-brand-navy block">{c.faculty}</strong>
                    <span>{c.department}</span>
                  </td>
                ))}
              </tr>

              <tr>
                <td className="p-5 font-bold text-gray-700 bg-gray-50">Next Intake</td>
                {compared.map((c, i) => (
                  <td key={i} className="p-5 font-semibold text-brand-red">{c.intake}</td>
                ))}
              </tr>

              <tr>
                <td className="p-5 font-bold text-gray-700 bg-gray-50">Admission Criteria</td>
                {compared.map((c, i) => (
                  <td key={i} className="p-5 text-gray-600 space-y-1">
                    {(c.eligibility || []).slice(0, 2).map((e, idx) => (
                      <p key={idx}>• {e}</p>
                    ))}
                  </td>
                ))}
              </tr>

              <tr>
                <td className="p-5 font-bold text-gray-700 bg-gray-50">Syllabus Outline</td>
                {compared.map((c, i) => (
                  <td key={i} className="p-5 text-gray-600 space-y-1">
                    {(c.curriculum || []).slice(0, 3).map((m, idx) => (
                      <p key={idx}>✓ {m}</p>
                    ))}
                  </td>
                ))}
              </tr>

              <tr>
                <td className="p-5 font-bold text-gray-700 bg-gray-50">Award & Credential</td>
                {compared.map((c, i) => (
                  <td key={i} className="p-5 font-semibold text-brand-navy">
                    Certificate of Competence from The Open University of Sri Lanka
                  </td>
                ))}
              </tr>

              <tr className="bg-gray-50/50">
                <td className="p-5 font-bold text-gray-700">Action</td>
                {compared.map((c, i) => (
                  <td key={i} className="p-5">
                    <div className="space-y-2">
                      <Link
                        to={`/apply?course=${encodeURIComponent(c.slug)}`}
                        className="block rounded-xl bg-brand-orange py-2.5 text-center font-bold text-white transition hover:brightness-95 shadow-sm"
                      >
                        Apply Now
                      </Link>
                      <Link
                        to={`/short-courses/${c.slug}`}
                        className="block rounded-xl border border-gray-300 bg-white py-2 text-center font-semibold text-brand-navy hover:bg-gray-100 transition"
                      >
                        View Full Details
                      </Link>
                    </div>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <CtaBlock />
    </>
  )
}

