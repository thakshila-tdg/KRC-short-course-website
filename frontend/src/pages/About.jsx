import {
  RiBankFill,
  RiCompass3Fill,
  RiFocus2Fill,
  RiMapPinFill,
  RiPhoneFill,
  RiMailFill,
  RiBuildingLine,
  RiTimeLine,
  RiAwardFill,
  RiExternalLinkLine
} from 'react-icons/ri'
import { Hero, Breadcrumb, SectionHeader, CtaBlock, Button } from '../components/ui'
import { regionalCentres, studyCentres, leadership, faculties } from '../data/site'

const values = [
  { title: 'Excellence in ODL', text: 'Adopting contemporary distance pedagogy, blended technologies, and continuous quality assurance benchmarks.' },
  { title: 'Equity & Inclusion', text: 'Removing geographical, socioeconomic, age, and institutional barriers to university-level education across Sri Lanka.' },
  { title: 'Lifelong Flexibility', text: 'Enabling learners to pursue high-value qualifications without interrupting full-time careers or personal responsibilities.' },
  { title: 'National Relevance', text: 'Designing short courses and diploma curricula directly aligned with emerging market demands and employer requirements.' },
]

export default function About() {
  return (
    <>
      {/* Hero Banner */}
      <Hero image="/images/hero-home.jpg" overlay="bg-brand-navy/85" className="py-20">
        <span className="rounded-full bg-brand-orange px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-white">
          State University • Established 1980
        </span>
        <h1 className="mt-4 max-w-3xl text-4xl font-extrabold tracking-tight md:text-6xl text-white">
          About The Open University of Sri Lanka
        </h1>
        <p className="mt-5 max-w-2xl text-lg text-gray-200 leading-relaxed">
          The pioneer and only national state university in Sri Lanka dedicated to Open, Distance and Flexible Education. Empowering over 40,000 active students through nationwide regional centres.
        </p>
      </Hero>

      <Breadcrumb trail={[{ label: 'About OUSL' }]} />

      {/* University History & Statutory Foundation */}
      <section className="mx-auto max-w-[1280px] px-5 py-16">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <SectionHeader
              title="A Legacy of Democratic Higher Education"
              sub="Chartered under the Universities Act No. 16 of 1978 and Open University of Sri Lanka Ordinance No. 1 of 1980."
            />
            <p className="text-base leading-relaxed text-gray-600">
              The Open University of Sri Lanka was founded on the fundamental democratic premise that high-quality higher education should be accessible to every aspiring citizen, regardless of age, employment status, or geographic location.
            </p>
            <p className="mt-4 text-base leading-relaxed text-gray-600">
              As a full state university recognized by the University Grants Commission (UGC) and an active member of the Association of Commonwealth Universities (ACU) and Asian Association of Open Universities (AAOU), qualifications conferred by OUSL enjoy equal statutory weight, prestige, and employment currency as those of conventional state universities.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <div className="rounded-2xl border border-gray-200 bg-brand-mist/60 p-5">
                <span className="text-2xl font-black text-brand-navy">1980</span>
                <p className="text-xs text-gray-600 font-medium mt-1">Year of Foundation</p>
              </div>
              <div className="rounded-2xl border border-gray-200 bg-brand-mist/60 p-5">
                <span className="text-2xl font-black text-brand-navy">40,000+</span>
                <p className="text-xs text-gray-600 font-medium mt-1">Active Learners</p>
              </div>
              <div className="rounded-2xl border border-gray-200 bg-brand-mist/60 p-5">
                <span className="text-2xl font-black text-brand-navy">09</span>
                <p className="text-xs text-gray-600 font-medium mt-1">Regional Centres</p>
              </div>
              <div className="rounded-2xl border border-gray-200 bg-brand-mist/60 p-5">
                <span className="text-2xl font-black text-brand-navy">19</span>
                <p className="text-xs text-gray-600 font-medium mt-1">Study Centres</p>
              </div>
            </div>
          </div>

          <div className="overflow-hidden rounded-3xl shadow-xl">
            <img
              src="/images/login.jpg"
              alt="The Open University of Sri Lanka Nawala Main Campus Building"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Vision & Mission Cards */}
      <section className="bg-brand-navy text-white py-20">
        <div className="mx-auto max-w-[1280px] px-5">
          <div className="grid gap-8 md:grid-cols-2">
            {/* Vision */}
            <div className="rounded-3xl border border-white/20 bg-white/10 p-8 backdrop-blur-sm">
              <span className="rounded-full bg-brand-orange px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-white">
                Our Vision
              </span>
              <h3 className="mt-4 text-2xl font-extrabold text-white">To Be the Premier ODL Institution in Asia</h3>
              <blockquote className="mt-4 text-lg italic leading-relaxed text-gray-200">
                &ldquo;To be the premier Open and Distance Learning institution in Asia through excellence, efficiency and equity in lifelong learning.&rdquo;
              </blockquote>
            </div>

            {/* Mission */}
            <div className="rounded-3xl border border-white/20 bg-white/10 p-8 backdrop-blur-sm">
              <span className="rounded-full bg-brand-red px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-white">
                Our Mission
              </span>
              <h3 className="mt-4 text-2xl font-extrabold text-white">Lifelong Learning for All</h3>
              <blockquote className="mt-4 text-lg italic leading-relaxed text-gray-200">
                &ldquo;To provide lifelong learning opportunities through Open, Distance and Flexible Education with a commitment to excellence in teaching and research.&rdquo;
              </blockquote>
            </div>
          </div>

          {/* Core Values */}
          <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v) => (
              <div key={v.title} className="rounded-2xl bg-white/5 border border-white/10 p-6">
                <h4 className="text-base font-bold text-brand-orange">{v.title}</h4>
                <p className="mt-2 text-xs leading-relaxed text-gray-300">{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* University Leadership: Chancellor & Vice Chancellor */}
      <section className="mx-auto max-w-[1280px] px-5 py-20">
        <SectionHeader
          title="University Leadership & Governance"
          sub="Guided by distinguished academic leadership committed to expanding educational frontiers."
          center
        />

        <div className="grid gap-12 md:grid-cols-2">
          {/* Chancellor */}
          <div className="flex flex-col rounded-3xl border border-gray-200 bg-white p-8 shadow-sm">
            <div className="flex items-center gap-4 border-b border-gray-100 pb-6">
              <div className="h-20 w-20 shrink-0 overflow-hidden rounded-2xl bg-gray-100">
                <img src={leadership.chancellor.image} alt={leadership.chancellor.name} className="h-full w-full object-cover" />
              </div>
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-brand-red">The Chancellor</span>
                <h3 className="text-xl font-bold text-brand-navy">{leadership.chancellor.name}</h3>
                <p className="text-xs text-gray-500">{leadership.chancellor.title}</p>
              </div>
            </div>
            <p className="mt-6 text-sm leading-relaxed text-gray-600">
              {leadership.chancellor.bio}
            </p>
            <div className="mt-6 border-l-4 border-brand-orange bg-brand-mist/50 p-4 rounded-r-xl">
              <p className="italic text-xs text-gray-700 font-medium">
                &ldquo;{leadership.chancellor.quote}&rdquo;
              </p>
            </div>
          </div>

          {/* Vice-Chancellor */}
          <div className="flex flex-col rounded-3xl border border-gray-200 bg-white p-8 shadow-sm">
            <div className="flex items-center gap-4 border-b border-gray-100 pb-6">
              <div className="h-20 w-20 shrink-0 overflow-hidden rounded-2xl bg-gray-100">
                <img src={leadership.viceChancellor.image} alt={leadership.viceChancellor.name} className="h-full w-full object-cover" />
              </div>
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-brand-red">The Vice-Chancellor</span>
                <h3 className="text-xl font-bold text-brand-navy">{leadership.viceChancellor.name}</h3>
                <p className="text-xs text-gray-500">{leadership.viceChancellor.title}</p>
              </div>
            </div>
            <p className="mt-6 text-sm leading-relaxed text-gray-600">
              {leadership.viceChancellor.bio}
            </p>
            <div className="mt-6 border-l-4 border-brand-orange bg-brand-mist/50 p-4 rounded-r-xl">
              <p className="italic text-xs text-gray-700 font-medium">
                &ldquo;{leadership.viceChancellor.quote}&rdquo;
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How Open & Distance Learning (ODL) Works */}
      <section id="odl" className="bg-brand-mist/50 py-20 border-y border-gray-200">
        <div className="mx-auto max-w-[1280px] px-5">
          <SectionHeader
            title="How Open and Distance Learning (ODL) Works at OUSL"
            sub="A multi-modal learning ecosystem engineered to fit comfortably into your professional and personal lifestyle."
          />

          <div className="grid gap-6 md:grid-cols-3">
            <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
              <div className="h-12 w-12 rounded-xl bg-blue-100 text-brand-navy flex items-center justify-center font-bold text-xl mb-4">
                1
              </div>
              <h4 className="text-lg font-bold text-brand-navy">Self-Instructional Course Materials</h4>
              <p className="mt-2 text-xs leading-relaxed text-gray-600">
                Comprehensive printed course packs, e-books, and digital modules designed specifically for self-paced learning, authored by senior university scholars.
              </p>
            </div>

            <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
              <div className="h-12 w-12 rounded-xl bg-amber-100 text-brand-orange flex items-center justify-center font-bold text-xl mb-4">
                2
              </div>
              <h4 className="text-lg font-bold text-brand-navy">Weekend Day Schools & Tutorials</h4>
              <p className="mt-2 text-xs leading-relaxed text-gray-600">
                Interactive discussions, problem-solving workshops, and question-and-answer tutorials held at your regional centre or broadcast online via Zoom.
              </p>
            </div>

            <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
              <div className="h-12 w-12 rounded-xl bg-purple-100 text-purple-700 flex items-center justify-center font-bold text-xl mb-4">
                3
              </div>
              <h4 className="text-lg font-bold text-brand-navy">OUSL Moodle LMS & Lab Practicums</h4>
              <p className="mt-2 text-xs leading-relaxed text-gray-600">
                Continuous 24/7 access to recorded lectures, discussion boards, assignments, and supervised practical hands-on laboratories for technical and science programmes.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Regional Centres Network Section */}
      <section id="regional-centres" className="mx-auto max-w-[1280px] px-5 py-20">
        <SectionHeader
          title="Island-Wide Regional Centres Network"
          sub="Our 9 Regional Centres and 19 Study Centres ensure accessible academic support and examination services across all provinces."
        />

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {regionalCentres.map((r) => (
            <div
              key={r.id}
              className="flex flex-col justify-between rounded-3xl border border-gray-200 bg-white p-6 shadow-sm transition hover:shadow-lg"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-brand-mist px-3 py-1 text-xs font-bold text-brand-navy">
                    {r.province}
                  </span>
                  <span className="text-xs font-semibold text-brand-red">{r.students}</span>
                </div>

                <h4 className="mt-4 text-xl font-bold text-brand-navy">{r.name}</h4>
                <p className="mt-2 flex items-start gap-2 text-xs text-gray-600">
                  <RiMapPinFill className="mt-0.5 shrink-0 text-brand-orange" size={16} />
                  <span>{r.address}</span>
                </p>

                <div className="mt-4 space-y-1.5 border-t border-gray-100 pt-3 text-xs text-gray-600">
                  <p className="flex items-center gap-2">
                    <RiPhoneFill className="text-brand-orange" size={14} />
                    <span>{r.phone}</span>
                  </p>
                  <p className="flex items-center gap-2">
                    <RiMailFill className="text-brand-orange" size={14} />
                    <span>{r.email}</span>
                  </p>
                  <p className="flex items-center gap-2">
                    <RiTimeLine className="text-brand-orange" size={14} />
                    <span>{r.hours}</span>
                  </p>
                </div>

                <div className="mt-4 border-t border-gray-100 pt-3">
                  <p className="text-[11px] font-bold text-gray-500 uppercase tracking-wider mb-2">Available Facilities</p>
                  <div className="flex flex-wrap gap-1">
                    {r.facilities.slice(0, 4).map((f) => (
                      <span key={f} className="rounded bg-gray-100 px-2 py-0.5 text-[10px] text-gray-600 font-medium">
                        {f}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <a
                href={r.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 flex items-center justify-center gap-1.5 rounded-xl border border-brand-orange py-2.5 text-xs font-bold text-brand-orange hover:bg-brand-orange hover:text-white transition"
              >
                Get Directions <RiExternalLinkLine size={14} />
              </a>
            </div>
          ))}
        </div>

        {/* 19 Study Centres Directory Table */}
        <div className="mt-16 rounded-3xl border border-gray-200 bg-white p-8 shadow-sm">
          <h4 className="text-xl font-bold text-brand-navy">19 Island-Wide Study Centres</h4>
          <p className="mt-1 text-xs text-gray-500">
            For course inquiries, printed material collection, and regional study group coordination.
          </p>

          <div className="mt-6 overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-gray-200 text-gray-500 uppercase">
                  <th className="py-3 px-4 font-bold">Study Centre</th>
                  <th className="py-3 px-4 font-bold">District</th>
                  <th className="py-3 px-4 font-bold">Telephone</th>
                  <th className="py-3 px-4 font-bold">Services</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {studyCentres.map((sc) => (
                  <tr key={sc.town} className="hover:bg-brand-mist/30 transition">
                    <td className="py-3 px-4 font-bold text-brand-navy">{sc.town} Study Centre</td>
                    <td className="py-3 px-4 text-gray-600">{sc.district}</td>
                    <td className="py-3 px-4 font-mono text-gray-700">{sc.phone}</td>
                    <td className="py-3 px-4 text-gray-500">Application intake, Material issues, Advisory</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Convocation & Campus Life Gallery */}
      <section className="bg-brand-mist/50 py-16 border-t border-gray-200">
        <div className="mx-auto max-w-[1280px] px-5">
          <SectionHeader
            title="Campus Life, Graduation & Student Activities"
            sub="Glimpses of academic ceremonies, day schools, student exhibitions, and laboratories at OUSL."
          />

          <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-4">
            <div className="overflow-hidden rounded-2xl shadow-sm">
              <img src="/images/news-convocation.jpg" alt="OUSL General Convocation at BMICH" className="h-56 w-full object-cover transition hover:scale-105 duration-300" />
            </div>
            <div className="overflow-hidden rounded-2xl shadow-sm">
              <img src="/images/news-art.jpg" alt="OUSL Art Circle Cultural Festival" className="h-56 w-full object-cover transition hover:scale-105 duration-300" />
            </div>
            <div className="overflow-hidden rounded-2xl shadow-sm">
              <img src="/images/faculty-health.jpg" alt="Healthcare and Nursing Laboratory Practicum" className="h-56 w-full object-cover transition hover:scale-105 duration-300" />
            </div>
            <div className="overflow-hidden rounded-2xl shadow-sm">
              <img src="/images/faculty-eng.jpg" alt="Engineering Workshops & CAD Labs" className="h-56 w-full object-cover transition hover:scale-105 duration-300" />
            </div>
          </div>
        </div>
      </section>

      <CtaBlock />
    </>
  )
}

