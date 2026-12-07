import { useState } from 'react'
import {
  RiCalendarEventFill,
  RiTimeLine,
  RiMapPinFill,
  RiArrowRightLine,
  RiCheckDoubleFill,
  RiDownload2Fill
} from 'react-icons/ri'
import { Hero, Breadcrumb, SectionHeader, CtaBlock, Button } from '../components/ui'
import { upcomingEvents } from '../data/site'

const categories = ['All Events', 'Admissions', 'Orientation', 'Day School', 'Conference']

export default function Events() {
  const [filter, setFilter] = useState('All Events')

  const list = upcomingEvents.filter(
    (e) => filter === 'All Events' || e.category === filter
  )

  return (
    <>
      <Hero image="/images/news-convocation.jpg" overlay="bg-brand-navy/90" className="py-20">
        <span className="rounded-full bg-brand-orange px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-white">
          Academic Calendar & Key Dates
        </span>
        <h1 className="mt-4 max-w-3xl text-4xl font-extrabold tracking-tight md:text-6xl text-white">
          Events & Intake Calendar
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-gray-200">
          Stay updated on short course admission closing deadlines, virtual open days, laboratory day school sessions, and university conferences.
        </p>
      </Hero>

      <Breadcrumb trail={[{ label: 'Upcoming Events' }]} />

      <section className="mx-auto max-w-[1280px] px-5 py-12">
        {/* Category Filters */}
        <div className="flex flex-wrap gap-2 mb-10">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setFilter(c)}
              className={`rounded-full px-5 py-2.5 text-xs font-bold transition ${
                filter === c
                  ? 'bg-brand-navy text-white shadow-sm'
                  : 'bg-brand-mist text-brand-navy hover:bg-gray-200'
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        {/* Events Grid */}
        <div className="grid gap-8 md:grid-cols-2">
          {list.map((evt) => (
            <div
              key={evt.id}
              className="flex flex-col justify-between rounded-3xl border border-gray-200 bg-white p-8 shadow-sm transition hover:shadow-lg"
            >
              <div>
                <div className="flex items-center justify-between text-xs font-bold text-brand-red">
                  <span className="rounded-full bg-brand-red/10 px-3 py-1">{evt.category}</span>
                  <span className="text-gray-500 font-mono">Status: Upcoming</span>
                </div>

                <h3 className="mt-4 text-xl font-bold text-brand-navy leading-snug">{evt.title}</h3>
                <p className="mt-3 text-xs leading-relaxed text-gray-600">{evt.description}</p>

                <div className="mt-6 space-y-2 border-t border-gray-100 pt-4 text-xs text-gray-600">
                  <p className="flex items-center gap-2">
                    <RiCalendarEventFill className="text-brand-orange" size={16} />
                    <strong className="text-brand-navy">Date:</strong> {evt.date}
                  </p>
                  <p className="flex items-center gap-2">
                    <RiTimeLine className="text-brand-orange" size={16} />
                    <strong className="text-brand-navy">Time:</strong> {evt.time}
                  </p>
                  <p className="flex items-center gap-2">
                    <RiMapPinFill className="text-brand-orange" size={16} />
                    <strong className="text-brand-navy">Venue:</strong> {evt.location}
                  </p>
                </div>
              </div>

              <div className="mt-8 flex gap-3 border-t border-gray-100 pt-4">
                <Button to="/apply" variant="primary" className="flex-1 text-xs py-2.5">
                  Register / Apply Now
                </Button>
                <Button to="/contact" variant="outline" className="text-xs py-2.5 px-4">
                  Inquire
                </Button>
              </div>
            </div>
          ))}
        </div>

        {/* 2026/27 Intake Overview Box */}
        <div className="mt-16 rounded-3xl bg-brand-navy p-8 md:p-12 text-white">
          <div className="max-w-2xl">
            <span className="rounded-full bg-brand-orange px-3 py-1 text-xs font-bold uppercase tracking-wider text-white">
              Official Admissions Notice
            </span>
            <h3 className="mt-3 text-2xl font-bold md:text-3xl">2026/2027 Short Course Intake Windows</h3>
            <p className="mt-3 text-xs text-gray-300 leading-relaxed">
              Applications for Batch 01 close on <strong>15 November 2026</strong>. Late submissions are subject to vacancy confirmation. Applications for Batch 02 will commence in February 2027.
            </p>
            <div className="mt-6 flex flex-wrap gap-4">
              <Button to="/short-courses" variant="primary">
                Browse Available Courses
              </Button>
              <Button to="/resources" variant="outline" className="border-white text-white hover:bg-white/10">
                Download Academic Prospectus
              </Button>
            </div>
          </div>
        </div>
      </section>

      <CtaBlock />
    </>
  )
}

