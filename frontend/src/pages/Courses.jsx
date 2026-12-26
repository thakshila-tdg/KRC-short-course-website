import { RiCheckboxCircleFill, RiTimeLine, RiMoneyDollarCircleLine, RiGraduationCapFill, RiArrowRightLine } from 'react-icons/ri'
import { Hero, SearchCard, SectionHeader, Breadcrumb, Button, CtaBlock } from '../components/ui'
import { diplomas } from '../data/site'
import { Link } from 'react-router-dom'

const perks = [
  'Flexible weekend and evening schedules tailored for working adults',
  'Recognized state university qualifications approved by University Grants Commission (UGC)',
  'Hands-on laboratory practicums, workshops, and real-world project portfolios',
  'Blended learning via OUSL Moodle LMS combined with provincial day schools',
  'Direct progression pathways from Short Courses to Advanced Certificates, Diplomas, and Degrees',
]

const pathways = [
  { level: 'Level 1', name: 'Short Course / CPD', duration: '3 – 6 Months', desc: 'Acquire immediate, job-ready skills in software, accounting, nursing, or languages.' },
  { level: 'Level 2', name: 'Advanced Certificate', duration: '6 – 12 Months', desc: 'Deepen functional expertise with rigorous university evaluations.' },
  { level: 'Level 3', name: 'National Diploma', duration: '1 – 2 Years', desc: 'Comprehensive technical grounding eligible for professional body memberships.' },
  { level: 'Level 4+', name: 'Bachelor Degree (BSc / BA / BTech)', duration: '3 – 4 Years', desc: 'Full undergraduate degrees recognized locally and internationally for graduate employment.' },
]

export default function Courses() {
  return (
    <>
      <Hero image="/images/hero-diploma.jpg" overlay="bg-brand-navy/85" className="py-20">
        <span className="rounded-full bg-brand-orange px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-white">
          Accredited Academic Programmes
        </span>
        <h1 className="mt-4 max-w-2xl text-4xl font-extrabold tracking-tight md:text-6xl text-white">
          Build Your Future With an OUSL Diploma
        </h1>
        <p className="mt-4 max-w-xl text-lg text-gray-200">
          Gain comprehensive practical knowledge and industry-relevant qualifications from Sri Lanka&rsquo;s premier open university.
        </p>
        <SearchCard className="mt-10 max-w-3xl" />
      </Hero>

      <Breadcrumb trail={[{ label: 'Diplomas & Higher Programmes' }]} />

      <section className="mx-auto grid max-w-[1280px] gap-12 px-5 py-12 lg:grid-cols-2">
        <div>
          <SectionHeader
            title="Learn. Grow. Achieve."
            sub="Explore flexible diploma programmes from The Open University of Sri Lanka. Strengthen your professional skills and earn credentials that unlock higher career trajectories."
          />
          <div className="flex flex-wrap gap-4 mt-6">
            <Button to="/short-courses" variant="primary">
              Explore Short Courses
            </Button>
            <Button to="/apply" variant="outline">
              Apply for 2026 Intakes
            </Button>
          </div>
        </div>

        <div className="rounded-3xl border border-gray-200 bg-brand-mist/50 p-8 shadow-sm">
          <h3 className="mb-4 text-xl font-bold text-brand-navy">What You Can Expect at OUSL</h3>
          <ul className="space-y-3.5">
            {perks.map((p) => (
              <li key={p} className="flex items-start gap-3 text-sm text-gray-700">
                <RiCheckboxCircleFill className="mt-0.5 shrink-0 text-brand-orange" size={20} />
                <span>{p}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Diploma Programmes Grid */}
      <section className="bg-white py-16 border-t border-gray-200">
        <div className="mx-auto max-w-[1280px] px-5">
          <SectionHeader
            title="Featured Diploma Programmes"
            sub="Explore comprehensive diplomas offered by our faculties across computing, management, science, education, and healthcare."
          />

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {diplomas.map((d) => (
              <div
                key={d.slug}
                className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                <div>
                  <div className="relative aspect-[16/10] overflow-hidden bg-brand-mist">
                    <img
                      src={d.image}
                      alt={d.title}
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                    <span className="absolute top-3 left-3 rounded-full bg-brand-navy/90 px-3 py-1 text-xs font-semibold text-white shadow">
                      {d.faculty}
                    </span>
                  </div>

                  <div className="p-6">
                    <h3 className="text-lg font-bold text-brand-navy group-hover:text-brand-orange transition">
                      {d.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-gray-600">
                      {d.description}
                    </p>

                    <div className="mt-4 flex items-center justify-between border-t border-gray-100 pt-3 text-xs text-gray-600 font-medium">
                      <span className="flex items-center gap-1">
                        <RiTimeLine className="text-brand-orange" size={16} /> {d.duration}
                      </span>
                      <span className="flex items-center gap-1 font-bold text-brand-navy text-sm">
                        <RiMoneyDollarCircleLine className="text-brand-orange" size={16} /> {d.fee}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="border-t border-gray-100 bg-gray-50/50 p-4">
                  <Link
                    to={`/apply?course=${encodeURIComponent(d.slug)}`}
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-brand-navy py-2.5 text-xs font-bold text-white transition hover:bg-brand-navy/90"
                  >
                    Apply for Diploma <RiArrowRightLine size={16} />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Degree Ladder Pathway */}
      <section className="bg-brand-mist/50 py-16 border-t border-gray-200">
        <div className="mx-auto max-w-[1280px] px-5">
          <SectionHeader
            title="Educational Ladder: From Short Course to Degree"
            sub="OUSL's flexible credit framework lets you step into education with a short course and transfer credits towards a full degree."
            center
          />

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {pathways.map((pw, i) => (
              <div key={pw.level} className="relative rounded-3xl border border-gray-200 bg-white p-6 shadow-sm">
                <span className="rounded-full bg-brand-orange px-3 py-1 text-xs font-bold text-white">
                  {pw.level}
                </span>
                <h4 className="mt-4 text-lg font-bold text-brand-navy">{pw.name}</h4>
                <p className="mt-1 text-xs font-semibold text-brand-red">{pw.duration}</p>
                <p className="mt-3 text-xs leading-relaxed text-gray-600">{pw.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBlock />
    </>
  )
}
