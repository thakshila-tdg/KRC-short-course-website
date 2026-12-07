import {
  RiBriefcaseFill,
  RiTimeLine,
  RiMapPinFill,
  RiArrowRightLine,
  RiCheckDoubleFill,
  RiBuildingLine,
  RiGraduationCapFill
} from 'react-icons/ri'
import { Hero, Breadcrumb, SectionHeader, CtaBlock, Button } from '../components/ui'

const vacancies = [
  {
    title: 'Visiting Lecturer / Instructor — Python & Web Engineering',
    dept: 'Department of Electrical & Computer Engineering',
    faculty: 'Faculty of Engineering Technology',
    type: 'Visiting / Part-time (Weekend Day Schools)',
    deadline: '10 November 2026',
    desc: 'Seeking experienced software engineers to conduct weekend interactive coding sessions and laboratory practicums for the Short Course in Python for Beginners and Web Development.'
  },
  {
    title: 'Visiting Lecturer — Marketing Analytics & Digital Strategy',
    dept: 'Department of Marketing Management',
    faculty: 'Faculty of Management Studies',
    type: 'Visiting / Online Evening Lectures',
    deadline: '15 November 2026',
    desc: 'Conducting advanced modules in Google Analytics 4, customer segmentation, and Power BI dashboards for corporate working learners.'
  },
  {
    title: 'Clinical Practicum Facilitator — Wound Care Nursing',
    dept: 'Department of Nursing',
    faculty: 'Faculty of Health Sciences',
    type: 'Part-time / Hospital Lab Sessions',
    deadline: '20 November 2026',
    desc: 'Supervising clinical simulations, surgical wound assessment protocols, and palliative nursing training at regional teaching hospital networks.'
  },
  {
    title: 'Course Instructor — AutoCAD & Revit Architecture',
    dept: 'Department of Civil & Mechanical Engineering',
    faculty: 'Faculty of Engineering Technology',
    type: 'Visiting / Saturday Day Schools',
    deadline: '25 November 2026',
    desc: 'Delivering hands-on structural drafting, 3D modeling, and architectural drafting exercises in Colombo and Kandy CAD laboratories.'
  }
]

export default function Careers() {
  return (
    <>
      <Hero image="/images/hero-staff.jpg" overlay="bg-brand-navy/85" className="py-20">
        <span className="rounded-full bg-brand-orange px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-white">
          Employment & Academic Opportunities
        </span>
        <h1 className="mt-4 max-w-3xl text-4xl font-extrabold tracking-tight md:text-6xl text-white">
          Careers at The Open University of Sri Lanka
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-gray-200">
          Join our distinguished academic community as a visiting lecturer, instructor, or explore career acceleration services via the OUSL Career Guidance Unit.
        </p>
      </Hero>

      <Breadcrumb trail={[{ label: 'Careers & Vacancies' }]} />

      <section className="mx-auto max-w-[1280px] px-5 py-12">
        <SectionHeader
          title="Current Academic & Visiting Vacancies"
          sub="We welcome experienced industry specialists, researchers, and professional practitioners to teach in our short course programmes."
        />

        <div className="grid gap-6 md:grid-cols-2">
          {vacancies.map((v, i) => (
            <div
              key={i}
              className="flex flex-col justify-between rounded-3xl border border-gray-200 bg-white p-8 shadow-sm transition hover:shadow-lg"
            >
              <div>
                <span className="rounded-full bg-brand-mist px-3 py-1 text-xs font-bold text-brand-navy">
                  {v.faculty}
                </span>
                <h3 className="mt-4 text-xl font-bold text-brand-navy leading-snug">{v.title}</h3>
                <p className="mt-1 text-xs font-semibold text-brand-orange">{v.dept}</p>
                <p className="mt-3 text-xs leading-relaxed text-gray-600">{v.desc}</p>

                <div className="mt-6 space-y-1.5 border-t border-gray-100 pt-4 text-xs text-gray-500 font-medium">
                  <p>💼 <strong>Engagement:</strong> {v.type}</p>
                  <p>⏰ <strong>Application Deadline:</strong> <span className="text-brand-red font-bold">{v.deadline}</span></p>
                </div>
              </div>

              <div className="mt-8 pt-4 border-t border-gray-100">
                <Button
                  to={`/contact?subject=Application+for+${encodeURIComponent(v.title)}`}
                  variant="primary"
                  className="w-full text-xs py-3"
                >
                  Submit Academic CV & Cover Letter
                </Button>
              </div>
            </div>
          ))}
        </div>

        {/* Career Guidance Unit (CGU) Section for Students */}
        <div className="mt-16 rounded-3xl bg-brand-mist/60 border border-gray-200 p-8 md:p-12">
          <div className="grid items-center gap-8 md:grid-cols-12">
            <div className="md:col-span-8">
              <span className="rounded-full bg-brand-red/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-brand-red">
                For Enrolled Students & Alumni
              </span>
              <h3 className="mt-2 text-2xl font-bold text-brand-navy">
                OUSL Career Guidance Unit (CGU)
              </h3>
              <p className="mt-3 text-xs leading-relaxed text-gray-600">
                The Career Guidance Unit connects short course graduates with corporate recruiters, tech start-ups, hospital networks, and government agencies. Services include resume audits, LinkedIn workshops, and priority internship placements across our network of 150+ employer partners.
              </p>
            </div>
            <div className="md:col-span-4 text-left md:text-right">
              <Button to="/contact" variant="navy">
                Contact Career Unit
              </Button>
            </div>
          </div>
        </div>
      </section>

      <CtaBlock />
    </>
  )
}

