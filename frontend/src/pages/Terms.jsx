import { Link } from 'react-router-dom'
import {
  RiFileTextFill,
  RiScales3Fill,
  RiMoneyDollarCircleFill,
  RiGraduationCapFill,
  RiAlertFill,
  RiShieldStarFill,
  RiCheckDoubleFill,
  RiMailFill,
  RiPhoneFill,
  RiMapPinFill
} from 'react-icons/ri'
import { Hero, Breadcrumb, SectionHeader, CtaBlock } from '../components/ui'

export default function Terms() {
  return (
    <>
      {/* Hero Banner */}
      <Hero image="/images/hero-home.jpg" overlay="bg-brand-navy/90" className="py-16 md:py-20">
        <span className="rounded-full bg-brand-orange px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-white">
          Legal Framework • Universities Act No. 16 of 1978
        </span>
        <h1 className="mt-4 max-w-3xl text-3xl font-extrabold tracking-tight md:text-5xl text-white">
          Terms of Use & Student Agreement
        </h1>
        <p className="mt-4 max-w-2xl text-base md:text-lg text-gray-200 leading-relaxed">
          Standard conditions governing online admissions, course registration, academic integrity, fee deposits, and digital learning portal access at The Open University of Sri Lanka.
        </p>
        <p className="mt-2 text-xs text-gray-300">
          Applicable to all prospective applicants, registered students, and visitors across all 9 Regional Centres.
        </p>
      </Hero>

      <Breadcrumb trail={[{ label: 'Terms of Use' }]} />

      <div className="mx-auto max-w-[1280px] px-5 py-12">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Main Content (8 cols) */}
          <main className="space-y-10 lg:col-span-8 text-gray-700 leading-relaxed">
            {/* 1. Introduction & Statutory Authority */}
            <section className="rounded-3xl border border-gray-200 bg-white p-6 md:p-8 shadow-sm">
              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-blue-100 p-2.5 text-brand-navy">
                  <RiScales3Fill size={26} />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-brand-navy md:text-2xl">1. Acceptance of Terms & Statutory Authority</h2>
                  <p className="text-xs text-gray-500 font-medium">Binding Agreement for OUSL Portal Users & Students</p>
                </div>
              </div>
              <p className="mt-5 text-sm md:text-base text-gray-600">
                Welcome to the official Short Courses and Digital Learning platform of <strong>The Open University of Sri Lanka (OUSL)</strong>. By accessing this web portal, submitting an application for any certificate or diploma course, or utilizing our Moodle Learning Management System, you agree to comply with and be bound by these Terms of Use and all statutory rules framed under the <em>Universities Act No. 16 of 1978</em> and the <em>Open University of Sri Lanka Ordinance No. 1 of 1980</em>.
              </p>
              <p className="mt-3 text-sm md:text-base text-gray-600">
                If you do not agree with any provision of these terms, you must refrain from registering for courses or using the university digital systems.
              </p>
            </section>

            {/* 2. Admission, Verification & Eligibility */}
            <section className="rounded-3xl border border-gray-200 bg-white p-6 md:p-8 shadow-sm">
              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-amber-100 p-2.5 text-brand-orange">
                  <RiFileTextFill size={26} />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-brand-navy md:text-2xl">2. Course Admissions & Eligibility Criteria</h2>
                  <p className="text-xs text-gray-500 font-medium">Authenticity of Documentation & Admission Standards</p>
                </div>
              </div>

              <div className="mt-6 space-y-4 text-sm text-gray-600">
                <p>
                  <strong>Submission of True Credentials:</strong> Every applicant is personally responsible for the authenticity of the information, educational certificates, and identity credentials (NIC/Passport) submitted through the online application portal or directly at a regional centre.
                </p>
                <div className="rounded-2xl border-l-4 border-brand-red bg-red-50 p-4 text-xs md:text-sm text-gray-700">
                  <div className="flex items-start gap-2">
                    <RiAlertFill className="mt-0.5 shrink-0 text-brand-red" size={18} />
                    <p>
                      <strong>Fraudulent Documentation Warning:</strong> If any certificate, mark sheet, or personal identification is found to be forged, falsified, or materially inaccurate, the University reserves the unconditional statutory right to cancel the candidate's admission, withhold certificates, and report the matter to appropriate legal authorities without refund.
                    </p>
                  </div>
                </div>
                <p>
                  <strong>Course Prerequisites:</strong> Each short course has defined minimum entry requirements (e.g., G.C.E. O/L, basic computer literacy, or professional prerequisites). Fulfilling minimum criteria does not automatically guarantee admission if intake quotas have been exceeded.
                </p>
              </div>
            </section>

            {/* 3. Fees, Payments & Refunds */}
            <section className="rounded-3xl border border-gray-200 bg-white p-6 md:p-8 shadow-sm">
              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-emerald-100 p-2.5 text-emerald-700">
                  <RiMoneyDollarCircleFill size={26} />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-brand-navy md:text-2xl">3. Tuition Fees, Payment Modes & Refund Policy</h2>
                  <p className="text-xs text-gray-500 font-medium">Official Bank of Ceylon Accounts & Regulations</p>
                </div>
              </div>

              <div className="mt-6 space-y-4 text-sm text-gray-600">
                <p>
                  <strong>Authorized Payment Methods:</strong> All course fees must be deposited directly into the designated <strong>Bank of Ceylon (BOC) Nawala Branch Account No. 7417821</strong> or remitted via the authorized OUSL online payment gateway. Never pay fees in cash to unauthorized individuals.
                </p>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="rounded-2xl border border-gray-100 bg-brand-mist/50 p-4">
                    <h4 className="font-bold text-brand-navy text-xs uppercase tracking-wider">Application / Registration Fees</h4>
                    <p className="mt-1 text-xs text-gray-600">
                      Standard application processing fees (typically Rs. 1,000 – 1,500) are strictly <strong>non-refundable</strong> and non-transferable under any circumstances.
                    </p>
                  </div>
                  <div className="rounded-2xl border border-gray-100 bg-brand-mist/50 p-4">
                    <h4 className="font-bold text-brand-navy text-xs uppercase tracking-wider">Tuition Fee Refund Window</h4>
                    <p className="mt-1 text-xs text-gray-600">
                      If a student officially applies for course withdrawal before the commencement of the first Day School, 80% of tuition fees may be refunded subject to administrative deduction. Once classes commence, no fees are refundable.
                    </p>
                  </div>
                </div>
                <p>
                  <strong>Installment Obligations:</strong> For programmes where installment payment facilities are approved, failure to settle subsequent installments prior to the designated deadline may lead to temporary suspension of LMS access and examination entry.
                </p>
              </div>
            </section>

            {/* 4. Intellectual Property & Course Materials */}
            <section className="rounded-3xl border border-gray-200 bg-white p-6 md:p-8 shadow-sm">
              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-purple-100 p-2.5 text-purple-700">
                  <RiShieldStarFill size={26} />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-brand-navy md:text-2xl">4. Intellectual Property & Copyright</h2>
                  <p className="text-xs text-gray-500 font-medium">Protection of OUSL Printed Packs, Videos & Syllabi</p>
                </div>
              </div>

              <div className="mt-6 space-y-3 text-sm text-gray-600">
                <p>
                  All printed course packages, workbooks, video recordings, laboratory manuals, presentation slides, examination question papers, and Moodle online modules are the exclusive intellectual property of <strong>The Open University of Sri Lanka</strong>.
                </p>
                <ul className="space-y-2 text-xs md:text-sm">
                  <li className="flex items-start gap-2">
                    <RiCheckDoubleFill className="mt-1 shrink-0 text-brand-orange" size={16} />
                    <span>Course materials are provided solely for your personal, non-commercial educational study as an enrolled learner.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <RiCheckDoubleFill className="mt-1 shrink-0 text-brand-orange" size={16} />
                    <span>Unauthorized photocopying, electronic scanning, commercial redistribution, video re-uploading on YouTube/social media, or public file-sharing is an offence under the <em>Intellectual Property Act No. 36 of 2003</em>.</span>
                  </li>
                </ul>
              </div>
            </section>

            {/* 5. Student Code of Conduct & Academic Integrity */}
            <section className="rounded-3xl border border-gray-200 bg-white p-6 md:p-8 shadow-sm">
              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-red-100 p-2.5 text-brand-red">
                  <RiGraduationCapFill size={26} />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-brand-navy md:text-2xl">5. Academic Integrity & Student Conduct</h2>
                  <p className="text-xs text-gray-500 font-medium">Disciplinary By-Laws & Examination Regulations</p>
                </div>
              </div>

              <div className="mt-6 space-y-3 text-sm text-gray-600">
                <p>
                  Students of OUSL short courses are expected to uphold highest standards of academic honesty and mutual respect across both physical classrooms and online channels.
                </p>
                <div className="space-y-2 text-xs md:text-sm">
                  <p>
                    <strong>Plagiarism & Cheating:</strong> Submitting work authored by others, using unapproved generative tools without citation, or possessing unauthorized notes in examination halls results in zero marks and disciplinary inquiry.
                  </p>
                  <p>
                    <strong>Disciplinary Actions:</strong> Violation of university conduct by-laws may result in reprimand, suspension from regional centres, or permanent debarment from state university examinations.
                  </p>
                </div>
              </div>
            </section>

            {/* 6. Governing Law */}
            <section className="rounded-3xl border border-gray-200 bg-white p-6 md:p-8 shadow-sm">
              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-blue-100 p-2.5 text-brand-navy">
                  <RiScales3Fill size={26} />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-brand-navy md:text-2xl">6. Governing Law & Jurisdiction</h2>
                  <p className="text-xs text-gray-500 font-medium">Courts of the Democratic Socialist Republic of Sri Lanka</p>
                </div>
              </div>
              <p className="mt-5 text-sm md:text-base text-gray-600">
                These terms and any dispute arising from course enrollment, fee payments, or university operations shall be governed by and construed in accordance with the laws of Sri Lanka. Any legal proceedings shall be subject to the exclusive jurisdiction of the competent courts in Colombo, Sri Lanka.
              </p>
            </section>
          </main>

          {/* Sidebar (4 cols) */}
          <aside className="space-y-6 lg:col-span-4">
            <div className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm">
              <h3 className="text-lg font-bold text-brand-navy">University Registrar</h3>
              <p className="mt-1 text-xs text-gray-500">Legal and statutory custodian of University regulations.</p>

              <div className="mt-5 space-y-3 text-xs text-gray-700">
                <div className="flex items-start gap-2.5">
                  <RiMapPinFill className="mt-0.5 shrink-0 text-brand-orange" size={16} />
                  <span>Office of the Registrar, Central Administration Building, Nawala, Nugegoda</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <RiPhoneFill className="shrink-0 text-brand-orange" size={16} />
                  <span>+94 11 2881256 / +94 11 2881000</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <RiMailFill className="shrink-0 text-brand-orange" size={16} />
                  <span>registrar@ou.ac.lk / pio@ou.ac.lk</span>
                </div>
              </div>

              <div className="mt-6 border-t border-gray-100 pt-4">
                <Link
                  to="/privacy"
                  className="inline-flex w-full items-center justify-center rounded-xl bg-brand-navy py-2.5 text-xs font-bold text-white transition hover:bg-brand-navy/90"
                >
                  View Privacy Statement
                </Link>
              </div>
            </div>

            <div className="rounded-3xl border border-gray-200 bg-brand-mist/50 p-6">
              <h4 className="font-bold text-brand-navy text-sm uppercase tracking-wider">Quick Policies Navigation</h4>
              <ul className="mt-4 space-y-2 text-xs">
                <li>
                  <Link to="/privacy" className="flex items-center justify-between rounded-xl bg-white p-3 font-semibold text-brand-navy hover:text-brand-orange transition">
                    <span>Privacy & Cookie Statement</span>
                    <span>→</span>
                  </Link>
                </li>
                <li>
                  <Link to="/rti" className="flex items-center justify-between rounded-xl bg-white p-3 font-semibold text-brand-navy hover:text-brand-orange transition">
                    <span>Right to Information (RTI)</span>
                    <span>→</span>
                  </Link>
                </li>
                <li>
                  <Link to="/fees" className="flex items-center justify-between rounded-xl bg-white p-3 font-semibold text-brand-navy hover:text-brand-orange transition">
                    <span>BOC Account & Fee Verification</span>
                    <span>→</span>
                  </Link>
                </li>
                <li>
                  <Link to="/contact" className="flex items-center justify-between rounded-xl bg-white p-3 font-semibold text-brand-navy hover:text-brand-orange transition">
                    <span>Contact University Admissions</span>
                    <span>→</span>
                  </Link>
                </li>
              </ul>
            </div>
          </aside>
        </div>
      </div>

      <CtaBlock />
    </>
  )
}
