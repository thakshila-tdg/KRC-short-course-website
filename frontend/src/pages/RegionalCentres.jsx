import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  RiMapPinFill,
  RiPhoneFill,
  RiMailFill,
  RiTimeLine,
  RiExternalLinkLine,
  RiSearchLine,
  RiBuilding2Fill,
  RiCompass3Fill,
  RiUserSharedFill
} from 'react-icons/ri'
import { Hero, Breadcrumb, SectionHeader, CtaBlock } from '../components/ui'
import { regionalCentres, studyCentres } from '../data/site'

const provinces = [
  'All Provinces',
  'Western Province',
  'Central Province',
  'Southern Province',
  'Northern Province',
  'North Central Province',
  'Eastern Province',
  'North Western Province',
  'Uva Province',
  'Sabaragamuwa Province'
]

export default function RegionalCentres() {
  const [selectedProvince, setSelectedProvince] = useState('All Provinces')
  const [searchTerm, setSearchTerm] = useState('')

  const filteredCentres = regionalCentres.filter((r) => {
    const matchesProvince = selectedProvince === 'All Provinces' || r.province === selectedProvince
    const matchesSearch = `${r.name} ${r.address} ${r.province}`.toLowerCase().includes(searchTerm.toLowerCase())
    return matchesProvince && matchesSearch
  })

  const filteredStudyCentres = studyCentres.filter((s) => {
    return `${s.town} ${s.district}`.toLowerCase().includes(searchTerm.toLowerCase())
  })

  return (
    <>
      {/* Hero Banner */}
      <Hero image="/images/hero-home.jpg" overlay="bg-brand-navy/90" className="py-16 md:py-20">
        <span className="rounded-full bg-brand-orange px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-white">
          Island-Wide Network • 9 Provinces • 28 Campuses
        </span>
        <h1 className="mt-4 max-w-3xl text-3xl font-extrabold tracking-tight md:text-5xl text-white">
          Regional Centres Network
        </h1>
        <p className="mt-4 max-w-2xl text-base md:text-lg text-gray-200 leading-relaxed">
          Bringing university education to your doorstep. Access classrooms, modern IT and science laboratories, lending libraries, examination centres, and in-person student support across Sri Lanka.
        </p>
      </Hero>

      <Breadcrumb trail={[{ label: 'Regional Centres Network' }]} />

      <div className="mx-auto max-w-[1280px] px-5 py-12">
        {/* Filter and Search Bar */}
        <section className="mb-10">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            {/* Search Input */}
            <div className="relative flex-1 max-w-md">
              <RiSearchLine className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
              <input
                type="text"
                placeholder="Search regional or study centre by name, town or province..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full rounded-2xl border border-gray-200 bg-white py-3 pl-10 pr-4 text-xs md:text-sm text-gray-800 shadow-xs outline-none focus:border-brand-orange"
              />
            </div>

            {/* Province Dropdown on mobile / Chips on desktop */}
            <div className="flex flex-wrap gap-1.5">
              {provinces.slice(0, 5).map((p) => (
                <button
                  key={p}
                  onClick={() => setSelectedProvince(p)}
                  className={`rounded-xl px-3 py-1.5 text-xs font-bold transition ${selectedProvince === p ? 'bg-brand-orange text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
                >
                  {p.replace(' Province', '')}
                </button>
              ))}
              <select
                value={selectedProvince}
                onChange={(e) => setSelectedProvince(e.target.value)}
                className="rounded-xl border border-gray-200 bg-white px-3 py-1.5 text-xs font-bold text-gray-700 outline-none"
              >
                <option value="All Provinces">All 9 Provinces</option>
                {provinces.filter(p => p !== 'All Provinces').map(p => (
                  <option key={p} value={p}>{p}</option>
                ))}
              </select>
            </div>
          </div>
        </section>

        {/* 9 Regional Centres Grid */}
        <section className="mb-16">
          <SectionHeader
            title="9 Major Regional Centres"
            sub="Full-service university campuses offering lecture halls, computer/science labs, regional libraries, and testing halls."
          />

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {filteredCentres.map((r) => (
              <div
                key={r.id}
                className="flex flex-col justify-between rounded-3xl border border-gray-200 bg-white p-6 shadow-sm transition duration-300 hover:shadow-xl"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="rounded-full bg-brand-mist px-3 py-1 text-xs font-bold text-brand-navy">
                      {r.province}
                    </span>
                    <span className="text-xs font-semibold text-brand-red">{r.students}</span>
                  </div>

                  <h3 className="mt-4 text-xl font-bold text-brand-navy">{r.name}</h3>

                  <div className="mt-4 space-y-2 text-xs text-gray-600">
                    <p className="flex items-start gap-2">
                      <RiMapPinFill className="mt-0.5 shrink-0 text-brand-orange" size={16} />
                      <span>{r.address}</span>
                    </p>
                    <p className="flex items-center gap-2">
                      <RiPhoneFill className="shrink-0 text-brand-orange" size={15} />
                      <span>{r.phone}</span>
                    </p>
                    <p className="flex items-center gap-2">
                      <RiMailFill className="shrink-0 text-brand-orange" size={15} />
                      <span>{r.email}</span>
                    </p>
                    <p className="flex items-center gap-2">
                      <RiTimeLine className="shrink-0 text-brand-orange" size={15} />
                      <span>{r.hours}</span>
                    </p>
                  </div>

                  <div className="mt-5 border-t border-gray-100 pt-3">
                    <h4 className="text-[11px] font-bold uppercase tracking-wider text-gray-400">Campus Facilities</h4>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {r.facilities.map((fac) => (
                        <span key={fac} className="rounded-md bg-gray-50 border border-gray-200 px-2 py-0.5 text-[10px] font-medium text-gray-600">
                          {fac}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-gray-100 pt-4">
                  <a
                    href={r.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 text-xs font-bold text-brand-navy hover:text-brand-orange transition"
                  >
                    <span>Google Maps Directions</span>
                    <RiExternalLinkLine size={14} />
                  </a>
                  <Link
                    to={`/short-courses`}
                    className="rounded-xl bg-brand-navy/5 px-3 py-1.5 text-xs font-bold text-brand-navy hover:bg-brand-orange hover:text-white transition"
                  >
                    Courses Available
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 19 Study Centres Section */}
        <section className="mb-16 rounded-3xl bg-brand-mist/50 p-8 border border-gray-200">
          <SectionHeader
            title="19 Provincial Study Centres"
            sub="Auxiliary centres providing student advisory services, day school sessions, and examination liaison."
          />

          <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {filteredStudyCentres.map((sc) => (
              <div key={sc.town} className="rounded-2xl border border-gray-200 bg-white p-4 shadow-xs">
                <span className="text-[10px] font-bold uppercase tracking-wide text-brand-orange">{sc.district} District</span>
                <h4 className="mt-1 font-bold text-brand-navy text-sm">{sc.town} Study Centre</h4>
                <p className="mt-2 flex items-center gap-1.5 text-xs text-gray-600">
                  <RiPhoneFill size={14} className="text-brand-orange shrink-0" />
                  <span>{sc.phone}</span>
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Key Services Provided */}
        <section className="rounded-3xl bg-brand-navy p-8 md:p-12 text-white">
          <SectionHeader
            title="Services at Your Regional Campus"
            sub="Everything you need to successfully complete your short course or diploma without coming to Colombo."
          />

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm">
              <RiBuilding2Fill className="text-brand-orange mb-3" size={28} />
              <h4 className="font-bold text-white text-base">Course Registration</h4>
              <p className="mt-2 text-xs text-gray-300">
                Submit original certificates for physical verification, finalize enrollments, and pay fees via local Bank of Ceylon branches.
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm">
              <RiUserSharedFill className="text-brand-orange mb-3" size={28} />
              <h4 className="font-bold text-white text-base">Book Lending & Study</h4>
              <p className="mt-2 text-xs text-gray-300">
                Borrow course reference texts, access quiet study cubicles, and use high-speed university computer terminals.
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm">
              <RiCompass3Fill className="text-brand-orange mb-3" size={28} />
              <h4 className="font-bold text-white text-base">Day Schools & Labs</h4>
              <p className="mt-2 text-xs text-gray-300">
                Attend weekend tutorials with senior lecturers and complete hands-on practical experiments in regional laboratories.
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm">
              <RiTimeLine className="text-brand-orange mb-3" size={28} />
              <h4 className="font-bold text-white text-base">Regional Examinations</h4>
              <p className="mt-2 text-xs text-gray-300">
                Sit for official continuous assessments and end-of-term written and practical examinations in your home province.
              </p>
            </div>
          </div>
        </section>
      </div>

      <CtaBlock />
    </>
  )
}
