import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import {
  RiTimeLine,
  RiMoneyDollarCircleLine,
  RiCalendarLine,
  RiGlobalLine,
  RiAwardLine,
  RiBuildingLine,
  RiCheckDoubleLine,
  RiBankCardFill,
  RiPhoneFill,
  RiMailFill,
  RiArrowRightLine,
  RiShareLine,
  RiCheckLine
} from 'react-icons/ri'
import { Hero, Breadcrumb, CourseCard, CtaBlock, Button, Badge } from '../components/ui'
import { useCourse, useCourses } from '../hooks/useCourses'

export default function CourseDetail() {
  const { slug } = useParams()
  const [copied, setCopied] = useState(false)

  // The course comes from the database (GET /api/courses/:slug); related courses from the summary list
  const { course, loading, notFound } = useCourse(slug)
  const { courses: allCourses } = useCourses()

  const relatedCourses = course
    ? allCourses
        .filter((c) => c.slug !== course.slug && (c.category === course.category || c.faculty === course.faculty))
        .slice(0, 3)
    : []

  const copyLink = () => {
    navigator.clipboard.writeText(window.location.href)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  if (loading) {
    return (
      <section className="mx-auto max-w-[1280px] px-5 py-32 text-center" role="status" aria-live="polite">
        <p className="text-sm font-semibold text-gray-600">Loading course details&hellip;</p>
      </section>
    )
  }

  if (notFound || !course) {
    return (
      <section className="mx-auto max-w-[960px] px-5 py-28 text-center">
        <h1 className="text-3xl font-extrabold text-brand-navy">Course not found</h1>
        <p className="mt-3 text-gray-600">
          We could not find that course. It may have been renamed or removed from the catalogue.
        </p>
        <div className="mt-8">
          <Button to="/short-courses" variant="primary" className="px-8 py-4">
            Browse all courses
          </Button>
        </div>
      </section>
    )
  }

  return (
    <>
      {/* Course Hero Banner */}
      <Hero image={course.fallbackImage || '/images/hero-home.jpg'} overlay="bg-brand-navy/90" className="py-14 md:py-18">
        <div className="flex flex-wrap items-center gap-2 mb-4">
          <span className="rounded-full bg-brand-orange px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-white">
            {course.category}
          </span>
          <span className="rounded-full bg-white/20 border border-white/30 px-3 py-1 text-xs font-semibold text-white">
            {course.mode} Format
          </span>
          <span className="rounded-full bg-white/20 border border-white/30 px-3 py-1 text-xs font-semibold text-white">
            Medium: {course.language}
          </span>
        </div>

        <h1 className="max-w-4xl text-3xl font-extrabold tracking-tight md:text-5xl text-white leading-tight">
          {course.title}
        </h1>

        <p className="mt-4 max-w-3xl text-base text-gray-200 leading-relaxed md:text-lg">
          {course.shortDescription}
        </p>

        <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-brand-orange">
          Offered by {course.department}, {course.faculty}
        </p>

        <div className="mt-8 flex flex-wrap gap-4">
          <Button to={`/apply?course=${encodeURIComponent(course.slug)}`} variant="primary" className="px-8 py-4">
            Apply Online for This Course
          </Button>
          <Button to="/compare" variant="outline" className="border-white text-white hover:bg-white/10 px-6 py-4">
            Add to Compare
          </Button>
          <button
            onClick={copyLink}
            className="inline-flex items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-5 py-4 font-semibold text-white hover:bg-white/20 transition"
          >
            {copied ? <RiCheckLine size={20} className="text-emerald-400" /> : <RiShareLine size={20} />}
            {copied ? 'Link Copied!' : 'Share Course'}
          </button>
        </div>
      </Hero>

      <Breadcrumb
        trail={[
          { label: 'Short Courses', to: '/short-courses' },
          { label: course.title }
        ]}
      />

      {/* Main Content Area */}
      <section className="mx-auto max-w-[1280px] px-5 py-10">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Main Course Info - 8 Cols */}
          <div className="space-y-12 lg:col-span-8">
            {/* Quick Fact Highlights Bar */}
            <div className="grid grid-cols-2 gap-4 rounded-3xl border border-gray-200 bg-white p-6 shadow-sm sm:grid-cols-4">
              <div>
                <span className="flex items-center gap-1.5 text-xs text-gray-500 font-medium">
                  <RiTimeLine className="text-brand-orange" size={16} /> Duration
                </span>
                <p className="mt-1 text-sm font-bold text-brand-navy">{course.duration}</p>
              </div>
              <div>
                <span className="flex items-center gap-1.5 text-xs text-gray-500 font-medium">
                  <RiMoneyDollarCircleLine className="text-brand-orange" size={16} /> Total Fee
                </span>
                <p className="mt-1 text-sm font-bold text-brand-navy">{course.fee}</p>
              </div>
              <div>
                <span className="flex items-center gap-1.5 text-xs text-gray-500 font-medium">
                  <RiCalendarLine className="text-brand-orange" size={16} /> Next Intake
                </span>
                <p className="mt-1 text-sm font-bold text-brand-navy">{course.intake.replace('Next Intake: ', '')}</p>
              </div>
              <div>
                <span className="flex items-center gap-1.5 text-xs text-gray-500 font-medium">
                  <RiGlobalLine className="text-brand-orange" size={16} /> Delivery Mode
                </span>
                <p className="mt-1 text-sm font-bold text-brand-navy">{course.mode}</p>
              </div>
            </div>

            {/* Course Overview */}
            <div>
              <h2 className="text-2xl font-bold text-brand-navy">Course Overview</h2>
              <p className="mt-4 text-base leading-relaxed text-gray-600">
                {course.overview}
              </p>
            </div>

            {/* Objectives */}
            <div className="rounded-3xl border border-gray-200 bg-brand-mist/40 p-8">
              <h3 className="text-xl font-bold text-brand-navy">Key Learning Objectives</h3>
              <ul className="mt-4 space-y-3">
                {course.objectives.map((obj, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-gray-700">
                    <RiCheckDoubleLine className="mt-0.5 shrink-0 text-brand-orange" size={20} />
                    <span>{obj}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Curriculum Modules */}
            <div>
              <h3 className="text-xl font-bold text-brand-navy">Curriculum & Syllabus Structure</h3>
              <p className="mt-2 text-sm text-gray-600">
                Modules are taught through interactive day school lectures, hands-on lab sessions, and digital LMS course materials.
              </p>
              <div className="mt-6 space-y-3">
                {course.curriculum.map((mod, i) => (
                  <div key={i} className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
                    <div className="flex items-center justify-between">
                      <h4 className="font-bold text-brand-navy text-sm md:text-base">{mod}</h4>
                      <span className="text-xs font-semibold text-brand-red bg-brand-red/10 px-2.5 py-1 rounded">
                        Unit {i + 1}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Eligibility Criteria */}
            <div>
              <h3 className="text-xl font-bold text-brand-navy">Entry Requirements & Admission Criteria</h3>
              <ul className="mt-4 space-y-2.5">
                {course.eligibility.map((req, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-gray-700">
                    <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-navy text-[11px] font-bold text-white">
                      {i + 1}
                    </span>
                    <span>{req}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Target Audience & Career Prospects */}
            <div>
              <h3 className="text-xl font-bold text-brand-navy">Career Pathways & Target Audience</h3>
              <ul className="mt-4 space-y-2.5">
                {course.careerPaths.map((cp, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-gray-700">
                    <RiArrowRightLine className="mt-0.5 shrink-0 text-brand-orange" size={18} />
                    <span>{cp}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Payment & BOC Account Details */}
            <div className="rounded-3xl border border-brand-orange/40 bg-brand-orange/5 p-8">
              <div className="flex items-center gap-3">
                <RiBankCardFill size={28} className="text-brand-orange" />
                <h3 className="text-xl font-bold text-brand-navy">Bank of Ceylon (BOC) Payment Instructions</h3>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-gray-700">
                You can pay the course fee of <strong className="text-brand-navy font-bold">{course.fee}</strong> at any branch of Bank of Ceylon across Sri Lanka, or pay online using debit/credit card during online registration.
              </p>
              <div className="mt-4 grid gap-4 rounded-2xl bg-white p-5 border border-brand-orange/20 sm:grid-cols-2 text-xs">
                <div>
                  <span className="text-gray-500 font-medium">Bank & Branch</span>
                  <p className="font-bold text-brand-navy text-sm">Bank of Ceylon (BOC) — Nawala Branch</p>
                </div>
                <div>
                  <span className="text-gray-500 font-medium">Account Number</span>
                  <p className="font-extrabold text-brand-red text-base tracking-wider">7417821</p>
                </div>
                <div>
                  <span className="text-gray-500 font-medium">Account Name</span>
                  <p className="font-bold text-brand-navy">The Open University of Sri Lanka</p>
                </div>
                <div>
                  <span className="text-gray-500 font-medium">Payment Reference</span>
                  <p className="font-bold text-brand-navy">Short Course — {course.slug.slice(0, 18)}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar - 4 Cols */}
          <div className="space-y-8 lg:col-span-4">
            {/* Quick Application Card */}
            <div className="sticky top-28 rounded-3xl border border-gray-200 bg-white p-6 shadow-xl">
              <div className="aspect-[16/10] overflow-hidden rounded-2xl bg-gray-100">
                <img
                  src={course.image || course.fallbackImage}
                  alt={course.title}
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="mt-6 border-b border-gray-100 pb-4">
                <span className="text-xs text-gray-500 uppercase tracking-wider font-semibold">Total Course Fee</span>
                <p className="text-3xl font-black text-brand-navy">{course.fee}</p>
                <p className="text-xs text-emerald-600 font-semibold mt-1">✓ No hidden registration charges</p>
              </div>

              <div className="mt-4 space-y-2.5 text-xs text-gray-600">
                <p className="flex justify-between">
                  <span>Duration:</span>
                  <strong className="text-brand-navy">{course.duration}</strong>
                </p>
                <p className="flex justify-between">
                  <span>Delivery Format:</span>
                  <strong className="text-brand-navy">{course.mode}</strong>
                </p>
                <p className="flex justify-between">
                  <span>Intake:</span>
                  <strong className="text-brand-red">{course.intake}</strong>
                </p>
                <p className="flex justify-between">
                  <span>Award:</span>
                  <strong className="text-brand-navy">OUSL Certificate</strong>
                </p>
              </div>

              <div className="mt-6 space-y-3">
                <Button
                  to={`/apply?course=${encodeURIComponent(course.slug)}`}
                  variant="primary"
                  className="w-full py-4 text-base"
                >
                  Apply Online Now
                </Button>
                <Button
                  to="/contact"
                  variant="outline"
                  className="w-full py-3 text-sm"
                >
                  Request Course Information
                </Button>
              </div>

              {/* Department Help desk */}
              <div className="mt-6 border-t border-gray-100 pt-5 text-xs text-gray-600">
                <h5 className="font-bold text-brand-navy text-sm mb-2">Have Questions? Contact Us</h5>
                <p className="flex items-center gap-2 mb-1.5">
                  <RiPhoneFill className="text-brand-orange" size={16} />
                  <span>General: +94 11 2881000 / Ext 1256</span>
                </p>
                <p className="flex items-center gap-2 mb-1.5">
                  <RiMailFill className="text-brand-orange" size={16} />
                  <span>Email: pio@ou.ac.lk</span>
                </p>
                <p className="flex items-center gap-2">
                  <RiBuildingLine className="text-brand-orange" size={16} />
                  <span>{course.faculty}</span>
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Related Short Courses */}
        {relatedCourses.length > 0 && (
          <div className="mt-20 border-t border-gray-200 pt-16">
            <h3 className="text-2xl font-bold text-brand-navy mb-8">
              Related Courses from {course.faculty}
            </h3>
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {relatedCourses.map((c) => (
                <CourseCard key={c.slug} course={c} />
              ))}
            </div>
          </div>
        )}
      </section>

      <CtaBlock />
    </>
  )
}

