import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  RiBookOpenFill,
  RiComputerFill,
  RiCalendarEventFill,
  RiFlaskFill,
  RiAwardFill,
  RiCheckFill,
  RiTimeLine,
  RiCompass3Fill,
  RiQuestionAnswerFill,
  RiArrowRightLine
} from 'react-icons/ri'
import { Hero, Breadcrumb, SectionHeader, CtaBlock, Button } from '../components/ui'

const pillars = [
  {
    step: '01',
    icon: RiBookOpenFill,
    color: 'bg-blue-100 text-brand-navy',
    title: 'Self-Instructional Course Packages',
    desc: 'Each short course is anchored by printed study packages and digital interactive PDFs designed specifically for independent learning. Every module contains clear learning outcomes, real-world case studies, and self-assessment checkpoints.',
  },
  {
    step: '02',
    icon: RiCalendarEventFill,
    color: 'bg-amber-100 text-brand-orange',
    title: 'Weekend Day Schools & Tutorials',
    desc: 'Interactive lectures, discussion sessions, and problem-solving workshops held on weekends at your nearest regional centre or broadcast live online via Zoom. Meet course coordinators and fellow learners.',
  },
  {
    step: '03',
    icon: RiComputerFill,
    color: 'bg-purple-100 text-purple-700',
    title: 'OUSL Moodle LMS Virtual Campus',
    desc: 'Round-the-clock access to digital resources, recorded lecture sessions, peer discussion forums, online quizzes, and digital assignment dropboxes accessible from any PC, tablet, or smartphone.',
  },
  {
    step: '04',
    icon: RiFlaskFill,
    color: 'bg-emerald-100 text-emerald-700',
    title: 'Laboratory Practicums & Fieldwork',
    desc: 'For technical, engineering, computing, and health sciences short courses, hands-on lab practicums and hospital clinical attachments are conducted under direct supervision at state-of-the-art facilities.',
  },
  {
    step: '05',
    icon: RiAwardFill,
    color: 'bg-red-100 text-brand-red',
    title: 'Continuous Assessment & Final Exams',
    desc: 'Student achievement is measured through Tutor-Marked Assignments (TMAs), Continuous Assessment Tests (CATs), and end-of-term proctored examinations administered at all 9 provincial regional centers.',
  },
]

const steps = [
  { num: '1', title: 'Choose & Apply Online', text: 'Select from 60+ short courses, complete the streamlined web form, and upload your educational certificates and BOC bank deposit slip.' },
  { num: '2', title: 'Collect Materials & LMS Access', text: 'Receive your official student number, collect printed study packs from your chosen regional centre, and log into OUSL Moodle.' },
  { num: '3', title: 'Attend Day Schools & Practicums', text: 'Participate in weekend face-to-face or virtual tutorials, interact with faculty members, and execute hands-on lab tasks.' },
  { num: '4', title: 'Earn Your State University Credential', text: 'Complete continuous evaluations and end-of-course exams to earn certificates recognized by the UGC and international bodies.' },
]

export default function HowOdlWorks() {
  const [openFaq, setOpenFaq] = useState(null)

  const faqs = [
    {
      q: 'Do OUSL qualifications carry the same value as conventional state universities?',
      a: 'Yes, absolutely. The Open University of Sri Lanka is a full national state university chartered under the Universities Act No. 16 of 1978. Qualifications conferred by OUSL comply with the Sri Lanka Qualifications Framework (SLQF) and are recognized by the University Grants Commission (UGC), government departments, and international universities.'
    },
    {
      q: 'Can I study while working a full-time job or living outside Colombo?',
      a: 'Yes. ODL is specifically engineered for working adults, professionals, and regional learners. All lectures (Day Schools) are scheduled on weekends or recorded online, study materials are self-guided, and 9 Regional Centres ensure you never have to travel far for exams or labs.'
    },
    {
      q: 'What if I miss a scheduled weekend Day School?',
      a: 'All lecture presentations, discussion summaries, and reading resources are accessible through the OUSL Moodle LMS. Furthermore, you can consult course tutors during designated weekly consultation hours.'
    },
    {
      q: 'How are practical skills taught in IT, Engineering, and Health courses?',
      a: 'Courses requiring practical competencies feature supervised weekend laboratory sessions at our Nawala Main Campus or designated Regional Centres (such as Kandy, Matara, and Jaffna), equipped with modern workstations and scientific equipment.'
    }
  ]

  return (
    <>
      {/* Hero Banner */}
      <Hero image="/images/hero-home.jpg" overlay="bg-brand-navy/90" className="py-16 md:py-20">
        <span className="rounded-full bg-brand-orange px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-white">
          Distance Pedagogy • Flexibility • Lifelong Learning
        </span>
        <h1 className="mt-4 max-w-3xl text-3xl font-extrabold tracking-tight md:text-5xl text-white">
          How Open and Distance Learning (ODL) Works
        </h1>
        <p className="mt-4 max-w-2xl text-base md:text-lg text-gray-200 leading-relaxed">
          Discover how the Open University of Sri Lanka breaks physical and geographical barriers, allowing you to earn recognized university credentials without sacrificing your career or personal commitments.
        </p>
        <div className="mt-8 flex flex-wrap gap-4">
          <Button to="/short-courses" variant="primary">
            Explore 60+ Short Courses
          </Button>
          <Button to="/regional-centres" variant="outline" className="border-white text-white hover:bg-white/10">
            Locate Nearest Regional Centre
          </Button>
        </div>
      </Hero>

      <Breadcrumb trail={[{ label: 'How ODL Works' }]} />

      <div className="mx-auto max-w-[1280px] px-5 py-12">
        {/* The 5 Pillars Section */}
        <section className="mb-16">
          <SectionHeader
            title="The 5 Pillars of Distance Education at OUSL"
            sub="A blended, learner-centric pedagogical ecosystem engineered for deep comprehension and practical application."
          />

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {pillars.map((p) => {
              const Icon = p.icon
              return (
                <div key={p.step} className="flex flex-col justify-between rounded-3xl border border-gray-200 bg-white p-6 shadow-sm transition hover:shadow-lg">
                  <div>
                    <div className="flex items-center justify-between">
                      <div className={`rounded-2xl p-3 ${p.color}`}>
                        <Icon size={24} />
                      </div>
                      <span className="font-mono text-2xl font-black text-gray-300">{p.step}</span>
                    </div>
                    <h3 className="mt-5 text-lg font-bold text-brand-navy">{p.title}</h3>
                    <p className="mt-3 text-xs md:text-sm text-gray-600 leading-relaxed">{p.desc}</p>
                  </div>
                </div>
              )
            })}
          </div>
        </section>

        {/* Step by Step Learner Journey */}
        <section className="mb-16 rounded-3xl bg-brand-navy p-8 md:p-12 text-white shadow-xl">
          <SectionHeader
            title="The Learner's Journey at OUSL"
            sub="Four clear milestones from admission to certificate conferment."
          />

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((s) => (
              <div key={s.num} className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-orange text-lg font-black text-white">
                  {s.num}
                </span>
                <h4 className="mt-4 text-base font-bold text-white">{s.title}</h4>
                <p className="mt-2 text-xs text-gray-300 leading-relaxed">{s.text}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Comparison: ODL vs Conventional */}
        <section className="mb-16">
          <SectionHeader
            title="Why Choose OUSL Distance Learning?"
            sub="How our open modality offers distinct advantages for modern lifelong learners."
          />

          <div className="overflow-x-auto rounded-3xl border border-gray-200 bg-white shadow-sm">
            <table className="w-full text-left text-xs md:text-sm">
              <thead className="bg-gray-50 uppercase font-bold text-gray-700 border-b border-gray-200">
                <tr>
                  <th className="p-4">Feature</th>
                  <th className="p-4 text-brand-orange">OUSL Open & Distance Learning</th>
                  <th className="p-4 text-gray-500">Conventional Campus Model</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 text-gray-600">
                <tr>
                  <td className="p-4 font-bold text-brand-navy">Study Flexibility</td>
                  <td className="p-4 font-semibold text-emerald-700 flex items-center gap-1.5">
                    <RiCheckFill size={18} /> Weekend tutorials, self-paced hours
                  </td>
                  <td className="p-4">Mandatory weekday 9 AM – 5 PM attendance</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-brand-navy">Geographic Location</td>
                  <td className="p-4 font-semibold text-emerald-700 flex items-center gap-1.5">
                    <RiCheckFill size={18} /> 9 Regional & 19 Study Centres island-wide
                  </td>
                  <td className="p-4">Must relocate to a single physical campus</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-brand-navy">Employment Status</td>
                  <td className="p-4 font-semibold text-emerald-700 flex items-center gap-1.5">
                    <RiCheckFill size={18} /> Maintain your full-time job & income
                  </td>
                  <td className="p-4">Often requires taking leave from employment</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-brand-navy">Affordability & Fees</td>
                  <td className="p-4 font-semibold text-emerald-700 flex items-center gap-1.5">
                    <RiCheckFill size={18} /> Low state university fees + BOC installments
                  </td>
                  <td className="p-4">High hostel, living, and travel overheads</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-brand-navy">Recognition</td>
                  <td className="p-4 font-semibold text-emerald-700 flex items-center gap-1.5">
                    <RiCheckFill size={18} /> UGC Recognized, Commonwealth & AAOU member
                  </td>
                  <td className="p-4">UGC Recognized</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* FAQs */}
        <section className="mb-12">
          <SectionHeader
            title="Frequently Asked Questions About ODL"
            sub="Common inquiries from prospective short course students."
          />

          <div className="space-y-4 max-w-4xl">
            {faqs.map((f, i) => (
              <div key={i} className="rounded-2xl border border-gray-200 bg-white p-5 shadow-xs">
                <button
                  type="button"
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="flex w-full items-center justify-between text-left font-bold text-brand-navy text-sm md:text-base"
                >
                  <span>{f.q}</span>
                  <span className="text-brand-orange text-lg">{openFaq === i ? '−' : '+'}</span>
                </button>
                {openFaq === i && (
                  <p className="mt-3 text-xs md:text-sm text-gray-600 leading-relaxed border-t border-gray-100 pt-3">
                    {f.a}
                  </p>
                )}
              </div>
            ))}
          </div>
        </section>
      </div>

      <CtaBlock />
    </>
  )
}
