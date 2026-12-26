import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  RiHeartPulseFill,
  RiCustomerService2Fill,
  RiComputerFill,
  RiBankCardFill,
  RiWheelchairFill,
  RiBriefcaseFill,
  RiPhoneFill,
  RiMailFill,
  RiMapPinFill,
  RiShieldCheckFill,
  RiUserSmileFill
} from 'react-icons/ri'
import { Hero, Breadcrumb, SectionHeader, CtaBlock, Button } from '../components/ui'

const services = [
  {
    icon: RiUserSmileFill,
    color: 'bg-blue-100 text-brand-navy',
    title: 'Student Advisory & Counseling Service (SACS)',
    desc: 'Confidential psychological, academic, and personal counseling delivered by qualified student counselors to help learners manage study stress, career transitions, and personal challenges.',
    contact: 'sacs@ou.ac.lk | Ext. 350'
  },
  {
    icon: RiCustomerService2Fill,
    color: 'bg-amber-100 text-brand-orange',
    title: 'Regional Student Help Desks',
    desc: 'Frontline service desks located at all 9 Regional Centres and 19 Study Centres assisting with admission document verification, student ID cards, study pack distribution, and timetable advice.',
    contact: 'Direct counter at your local Regional Centre'
  },
  {
    icon: RiComputerFill,
    color: 'bg-purple-100 text-purple-700',
    title: 'IT Helpdesk & Moodle LMS Support',
    desc: 'Dedicated technical assistance for student portal logins, password recovery, Moodle course enrollment keys, online assignment submission issues, and virtual Day School access.',
    contact: 'ithelpdesk@ou.ac.lk | +94 11 2881456'
  },
  {
    icon: RiBankCardFill,
    color: 'bg-emerald-100 text-emerald-700',
    title: 'Fee Payment & Installment Guidance',
    desc: 'Support with Bank of Ceylon voucher reconciliation, installment scheduling for recognized diploma programmes, and special fee verification for corporate or government sponsored applicants.',
    contact: 'bursar@ou.ac.lk | BOC Nawala A/C 7417821'
  },
  {
    icon: RiWheelchairFill,
    color: 'bg-red-100 text-brand-red',
    title: 'Equal Opportunity & Disability Support',
    desc: 'Tailored academic accommodations including wheelchair-accessible examination halls, audio study materials, extra examination time allocations, and specialized tutor assistance.',
    contact: 'inclusivity@ou.ac.lk | Central Administration'
  },
  {
    icon: RiBriefcaseFill,
    color: 'bg-cyan-100 text-cyan-800',
    title: 'Career Guidance & Employability Unit',
    desc: 'Workshops on curriculum vitae preparation, professional LinkedIn networking, internship connections with national industries, and career orientation for short course graduates.',
    contact: 'cgu@ou.ac.lk | Career Unit'
  },
]

export default function StudentSupport() {
  return (
    <>
      {/* Hero Banner */}
      <Hero image="/images/hero-home.jpg" overlay="bg-brand-navy/90" className="py-16 md:py-20">
        <span className="rounded-full bg-brand-orange px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-white">
          Student Welfare • Nationwide Guidance • Inclusivity
        </span>
        <h1 className="mt-4 max-w-3xl text-3xl font-extrabold tracking-tight md:text-5xl text-white">
          Student Support Services
        </h1>
        <p className="mt-4 max-w-2xl text-base md:text-lg text-gray-200 leading-relaxed">
          At The Open University of Sri Lanka, you are never studying alone. Our comprehensive academic, psychological, IT, and financial support services ensure every student thrives throughout their educational journey.
        </p>
        <div className="mt-8 flex flex-wrap gap-4">
          <Button to="/contact" variant="primary">
            Contact Support Team
          </Button>
          <Button to="/student/portal" variant="outline" className="border-white text-white hover:bg-white/10">
            Open Student Portal
          </Button>
        </div>
      </Hero>

      <Breadcrumb trail={[{ label: 'Student Support Services' }]} />

      <div className="mx-auto max-w-[1280px] px-5 py-12">
        {/* Support Services Grid */}
        <section className="mb-16">
          <SectionHeader
            title="Comprehensive Learner Support Systems"
            sub="Dedicated divisions designed to assist you at every phase of your short course or diploma studies."
          />

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {services.map((s) => {
              const Icon = s.icon
              return (
                <div
                  key={s.title}
                  className="flex flex-col justify-between rounded-3xl border border-gray-200 bg-white p-6 shadow-sm transition duration-300 hover:shadow-xl"
                >
                  <div>
                    <div className={`w-fit rounded-2xl p-3.5 ${s.color}`}>
                      <Icon size={26} />
                    </div>
                    <h3 className="mt-5 text-lg font-bold text-brand-navy">{s.title}</h3>
                    <p className="mt-3 text-xs md:text-sm text-gray-600 leading-relaxed">{s.desc}</p>
                  </div>

                  <div className="mt-6 border-t border-gray-100 pt-3">
                    <p className="text-[11px] font-bold text-brand-orange font-mono">{s.contact}</p>
                  </div>
                </div>
              )
            })}
          </div>
        </section>

        {/* Health & Medical Centre Highlight */}
        <section className="mb-16 rounded-3xl bg-brand-mist/50 p-8 border border-gray-200">
          <div className="grid items-center gap-8 md:grid-cols-2">
            <div>
              <span className="rounded-full bg-brand-navy px-3 py-1 text-xs font-bold text-white uppercase tracking-wider">
                Campus Health & Well-being
              </span>
              <h3 className="mt-4 text-2xl font-bold text-brand-navy">University Health Centre</h3>
              <p className="mt-3 text-xs md:text-sm text-gray-600 leading-relaxed">
                The OUSL Health Centre at Nawala Main Campus provides outpatient care, emergency first aid, routine health check-ups, and official medical certification for examination absentia cases.
              </p>
              <div className="mt-6 space-y-2 text-xs text-gray-700">
                <p className="flex items-center gap-2">
                  <RiMapPinFill className="text-brand-orange" size={16} />
                  <span>Nawala Main Campus, Near Central Library</span>
                </p>
                <p className="flex items-center gap-2">
                  <RiPhoneFill className="text-brand-orange" size={16} />
                  <span>+94 11 2881270 (Monday – Friday: 8:30 AM – 4:15 PM)</span>
                </p>
              </div>
            </div>

            <div className="rounded-2xl border border-white/60 bg-white p-6 shadow-sm">
              <h4 className="font-bold text-brand-navy text-sm md:text-base">Examination Medical Certificates</h4>
              <p className="mt-2 text-xs text-gray-600 leading-relaxed">
                If illness prevents attendance at an examination or continuous assessment, official government medical certificates (SLMC certified) must be submitted to the Chief Medical Officer within 14 days of the test date.
              </p>
              <div className="mt-4 border-t border-gray-100 pt-3">
                <a
                  href="mailto:medical@ou.ac.lk"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-navy hover:text-brand-orange transition"
                >
                  <RiMailFill size={14} className="text-brand-orange" />
                  <span>Contact Chief Medical Officer: medical@ou.ac.lk</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Emergency & Direct Help Desk Contacts */}
        <section className="rounded-3xl bg-brand-navy p-8 md:p-12 text-white shadow-xl">
          <SectionHeader
            title="Need Direct Assistance?"
            sub="Our student advisors are ready to assist you via telephone or email."
          />

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
              <h4 className="font-bold text-brand-orange text-sm">General Hotline</h4>
              <p className="mt-2 text-xs text-gray-300">PABX Lines</p>
              <p className="mt-1 font-mono text-xs text-white font-bold">+94 11 2881000</p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
              <h4 className="font-bold text-brand-orange text-sm">Admissions & Inquiries</h4>
              <p className="mt-2 text-xs text-gray-300">Public Information Office</p>
              <p className="mt-1 font-mono text-xs text-white font-bold">pio@ou.ac.lk</p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
              <h4 className="font-bold text-brand-orange text-sm">IT & LMS Helpdesk</h4>
              <p className="mt-2 text-xs text-gray-300">Moodle & Portal Resets</p>
              <p className="mt-1 font-mono text-xs text-white font-bold">ithelpdesk@ou.ac.lk</p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
              <h4 className="font-bold text-brand-orange text-sm">Student Affairs Division</h4>
              <p className="mt-2 text-xs text-gray-300">Welfare & Identification</p>
              <p className="mt-1 font-mono text-xs text-white font-bold">dsa@ou.ac.lk</p>
            </div>
          </div>
        </section>
      </div>

      <CtaBlock />
    </>
  )
}
