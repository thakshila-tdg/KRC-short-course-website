import {
  RiDownload2Fill,
  RiFileTextFill,
  RiBookOpenFill,
  RiComputerFill,
  RiExternalLinkLine,
  RiBankCardFill
} from 'react-icons/ri'
import { Hero, Breadcrumb, SectionHeader, CtaBlock } from '../components/ui'

const downloads = [
  {
    title: 'Short Courses & CPD Prospectus 2026/2027',
    category: 'Prospectus',
    size: '8.4 MB (PDF)',
    desc: 'Complete overview of all 60+ short course syllabi, entry qualifications, fee schedules, and regional centre allocations.'
  },
  {
    title: 'Bank of Ceylon (BOC) OUSL Special Deposit Voucher',
    category: 'Finance / Payment',
    size: '1.2 MB (PDF)',
    desc: 'Printable official 3-copy deposit slip for cash payments to Account No. 7417821 at any BOC branch island-wide.'
  },
  {
    title: 'Student Handbook & Code of Academic Conduct',
    category: 'Regulations',
    size: '3.6 MB (PDF)',
    desc: 'Guidelines on continuous assessments, examination eligibility, plagiarism, and student welfare by-laws.'
  },
  {
    title: 'OUSL Moodle LMS Student Quick-Start Guide',
    category: 'E-Learning',
    size: '2.8 MB (PDF)',
    desc: 'Step-by-step instructions on accessing lecture recordings, submitting assignments, and taking online quizzes.'
  },
  {
    title: 'Regional Day Schools & Laboratory Practicum Schedule',
    category: 'Timetable',
    size: '1.9 MB (PDF)',
    desc: 'Timetable of weekend physical and online day schools across the 9 Regional Centres for the current academic semester.'
  },
  {
    title: 'Continuous Assessment & Examination By-Laws',
    category: 'Examination',
    size: '2.1 MB (PDF)',
    desc: 'Official regulations regarding eligibility criteria, marks calculation, and certificate issuance.'
  }
]

export default function Resources() {
  return (
    <>
      <Hero image="/images/hero-student.jpg" overlay="bg-brand-navy/90" className="py-20">
        <span className="rounded-full bg-brand-orange px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-white">
          Downloads & Guides
        </span>
        <h1 className="mt-4 max-w-3xl text-4xl font-extrabold tracking-tight md:text-6xl text-white">
          Student Resources & Downloads
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-gray-200">
          Official prospectuses, Bank of Ceylon vouchers, Moodle LMS guides, and academic by-laws for OUSL short course students.
        </p>
      </Hero>

      <Breadcrumb trail={[{ label: 'Resources & Downloads' }]} />

      <section className="mx-auto max-w-[1280px] px-5 py-12">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {downloads.map((d, i) => (
            <div
              key={i}
              className="flex flex-col justify-between rounded-3xl border border-gray-200 bg-white p-6 shadow-sm transition hover:shadow-lg"
            >
              <div>
                <div className="flex items-center justify-between text-xs font-bold">
                  <span className="rounded bg-brand-mist px-2.5 py-1 text-brand-navy">{d.category}</span>
                  <span className="text-gray-400 font-mono">{d.size}</span>
                </div>
                <h3 className="mt-4 text-base font-bold text-brand-navy leading-snug">{d.title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-gray-600">{d.desc}</p>
              </div>

              <div className="mt-6 border-t border-gray-100 pt-4">
                <a
                  href={`/api/resources/download/${d.category.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}
                  target="_blank"
                  rel="noreferrer"
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-brand-navy py-2.5 text-xs font-bold text-white hover:bg-brand-navy/90 transition shadow-sm text-center"
                >
                  <RiDownload2Fill size={16} /> Download Document
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Moodle LMS Quick Link */}
        <div className="mt-16 rounded-3xl bg-brand-mist/60 border border-gray-200 p-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-orange text-white shrink-0">
              <RiComputerFill size={36} />
            </div>
            <div>
              <h4 className="text-lg font-bold text-brand-navy">Looking for OUSL Moodle (LMS)?</h4>
              <p className="text-xs text-gray-600 mt-1">
                Access your online courses, assignments, and digital day schools through the official learning management system.
              </p>
            </div>
          </div>
          <a
            href="https://ou.ac.lk"
            target="_blank"
            rel="noreferrer"
            className="rounded-xl bg-brand-orange px-6 py-3.5 text-xs font-bold text-white hover:brightness-95 transition shadow-sm shrink-0 flex items-center gap-2"
          >
            Launch Moodle LMS <RiExternalLinkLine size={16} />
          </a>
        </div>
      </section>

      <CtaBlock />
    </>
  )
}

