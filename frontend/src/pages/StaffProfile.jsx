import { useParams, Link } from 'react-router-dom'
import {
  RiMailFill,
  RiBuildingLine,
  RiGraduationCapFill,
  RiTimeLine,
  RiCalendarEventFill,
  RiArrowRightLine
} from 'react-icons/ri'
import { Hero, Breadcrumb, Button, CtaBlock } from '../components/ui'
import { instructors } from '../data/site'
import { useCourses } from '../hooks/useCourses'

export default function StaffProfile() {
  const { id } = useParams()
  const instructor = instructors.find((i) => i.id === id) || instructors[0]

  const { courses } = useCourses()
  const assignedCourses = courses
    .filter((c) => c.faculty === instructor.faculty)
    .slice(0, 3)

  return (
    <>
      <Hero image="/images/hero-staff.jpg" overlay="bg-brand-navy/90" className="py-16 md:py-20">
        <span className="rounded-full bg-brand-orange px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-white">
          Academic Profile
        </span>
        <h1 className="mt-4 max-w-3xl text-3xl font-extrabold tracking-tight md:text-5xl text-white">
          {instructor.name}
        </h1>
        <p className="mt-2 text-base text-brand-orange font-bold">
          {instructor.role} • {instructor.faculty}
        </p>
        <p className="mt-4 max-w-2xl text-base text-gray-200">
          Focus Area: {instructor.topic}
        </p>
      </Hero>

      <Breadcrumb
        trail={[
          { label: 'Faculty & Staff', to: '/staff' },
          { label: instructor.name }
        ]}
      />

      <section className="mx-auto max-w-[1280px] px-5 py-12">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Left Column: Photo & Details */}
          <div className="lg:col-span-4">
            <div className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm">
              <div className="aspect-[4/3] overflow-hidden rounded-2xl bg-gray-100">
                <img
                  src={instructor.image}
                  alt={instructor.name}
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="mt-6 border-b border-gray-100 pb-4">
                <h3 className="text-xl font-bold text-brand-navy">{instructor.name}</h3>
                <p className="text-xs text-brand-red font-semibold">{instructor.role}</p>
                <p className="text-xs text-gray-500 mt-1">{instructor.faculty}</p>
              </div>

              <div className="mt-4 space-y-3 text-xs text-gray-600">
                <p className="flex items-center gap-2">
                  <RiMailFill className="text-brand-orange" size={16} />
                  <a href={`mailto:${instructor.email}`} className="font-semibold text-brand-navy hover:underline">
                    {instructor.email}
                  </a>
                </p>
                <p className="flex items-center gap-2">
                  <RiBuildingLine className="text-brand-orange" size={16} />
                  <span>Room 204, Faculty Administration Block</span>
                </p>
                <p className="flex items-center gap-2">
                  <RiTimeLine className="text-brand-orange" size={16} />
                  <span>Consultation: Tuesday & Thursday 2–4 PM</span>
                </p>
              </div>

              <div className="mt-6">
                <Link
                  to={`/contact?subject=Meeting+Request+for+${encodeURIComponent(instructor.name)}`}
                  className="block w-full rounded-xl bg-brand-orange py-3 text-center text-xs font-bold text-white hover:brightness-95 transition shadow-sm"
                >
                  Schedule an Academic Consultation
                </Link>
              </div>
            </div>
          </div>

          {/* Right Column: Bio & Associated Courses */}
          <div className="space-y-10 lg:col-span-8">
            <div className="rounded-3xl border border-gray-200 bg-white p-8 shadow-sm">
              <h3 className="text-xl font-bold text-brand-navy">Academic Biography & Teaching Philosophy</h3>
              <blockquote className="mt-4 border-l-4 border-brand-orange bg-brand-mist/50 p-4 text-sm italic text-gray-700 rounded-r-xl">
                &ldquo;{instructor.quote}&rdquo;
              </blockquote>
              <p className="mt-4 text-sm leading-relaxed text-gray-600">
                {instructor.name} serves as a prominent academic leader within the {instructor.faculty} at The Open University of Sri Lanka. With decades of research and pedagogical expertise, their teaching methodology integrates theoretical rigor with applied problem-solving tailored for distance learners across Sri Lanka.
              </p>
              <p className="mt-3 text-sm leading-relaxed text-gray-600">
                Specializing in {instructor.topic}, their work focuses on delivering accessible, industry-aligned short course curricula that bridge the gap between academic theory and practical corporate requirements.
              </p>
            </div>

            {/* Courses Coordinated */}
            <div>
              <h3 className="text-xl font-bold text-brand-navy mb-4">
                Short Programmes Supervised by {instructor.faculty}
              </h3>
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {assignedCourses.map((c) => (
                  <div key={c.slug} className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm flex flex-col justify-between">
                    <div>
                      <span className="text-[10px] font-bold text-brand-red uppercase">{c.mode}</span>
                      <h4 className="text-sm font-bold text-brand-navy mt-1 line-clamp-2">{c.title}</h4>
                      <p className="text-xs text-gray-500 mt-2">Duration: {c.duration}</p>
                      <p className="text-xs font-bold text-brand-navy mt-1">{c.fee}</p>
                    </div>
                    <Link
                      to={`/short-courses/${c.slug}`}
                      className="mt-4 flex items-center justify-between text-xs font-bold text-brand-orange hover:underline pt-2 border-t border-gray-100"
                    >
                      View Details <RiArrowRightLine size={14} />
                    </Link>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <CtaBlock />
    </>
  )
}

