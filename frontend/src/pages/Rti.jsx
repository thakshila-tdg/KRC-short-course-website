import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  RiGovernmentFill,
  RiFileList3Fill,
  RiUserVoiceFill,
  RiMailFill,
  RiPhoneFill,
  RiMapPinFill,
  RiDownload2Fill,
  RiQuestionFill,
  RiCheckFill,
  RiTimeLine,
  RiMoneyDollarCircleFill
} from 'react-icons/ri'
import { Hero, Breadcrumb, SectionHeader, CtaBlock } from '../components/ui'

export default function Rti() {
  const [activeTab, setActiveTab] = useState('procedure')

  return (
    <>
      {/* Hero Banner */}
      <Hero image="/images/hero-home.jpg" overlay="bg-brand-navy/90" className="py-16 md:py-20">
        <span className="rounded-full bg-brand-orange px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-white">
          Transparency & Good Governance • RTI Act No. 12 of 2016
        </span>
        <h1 className="mt-4 max-w-3xl text-3xl font-extrabold tracking-tight md:text-5xl text-white">
          Right to Information (RTI)
        </h1>
        <p className="mt-4 max-w-2xl text-base md:text-lg text-gray-200 leading-relaxed">
          The Open University of Sri Lanka is committed to upholding democratic accountability, institutional transparency, and citizen access to public academic and administrative information.
        </p>
        <p className="mt-2 text-xs text-gray-300">
          Inquiries, information requests, and appeals administered under statutory provisions of the RTI Commission of Sri Lanka.
        </p>
      </Hero>

      <Breadcrumb trail={[{ label: 'Right to Information (RTI)' }]} />

      <div className="mx-auto max-w-[1280px] px-5 py-12">
        {/* Designated Officers Overview */}
        <section className="mb-12">
          <SectionHeader
            title="Designated Officers Under the RTI Act"
            sub="Official contact points for submitting public information requests and administrative appeals at OUSL."
          />

          <div className="grid gap-8 md:grid-cols-2">
            {/* Information Officer */}
            <div className="flex flex-col justify-between rounded-3xl border border-gray-200 bg-white p-6 md:p-8 shadow-sm">
              <div>
                <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-bold text-brand-navy uppercase tracking-wider">
                  Public Information Officer (PIO)
                </span>
                <h3 className="mt-4 text-xl font-bold text-brand-navy">Senior Assistant Registrar (General Administration)</h3>
                <p className="mt-1 text-xs text-gray-500 font-medium">Designated Information Officer • RTI Division</p>
                <p className="mt-4 text-sm text-gray-600 leading-relaxed">
                  Responsible for receiving citizen RTI 01 applications, coordinating with university faculties and regional centres, and issuing formal determination notices within statutory timelines.
                </p>

                <div className="mt-6 space-y-2.5 border-t border-gray-100 pt-4 text-xs text-gray-700">
                  <div className="flex items-start gap-2.5">
                    <RiMapPinFill className="mt-0.5 shrink-0 text-brand-orange" size={16} />
                    <span>Public Information Unit, Central Administration Building, The Open University of Sri Lanka, Nawala, Nugegoda</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <RiPhoneFill className="shrink-0 text-brand-orange" size={16} />
                    <span>+94 11 2881000 / +94 11 2881256 (Ext. 256)</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <RiMailFill className="shrink-0 text-brand-orange" size={16} />
                    <span>pio@ou.ac.lk / registrar@ou.ac.lk</span>
                  </div>
                </div>
              </div>

              <div className="mt-6">
                <a
                  href="mailto:pio@ou.ac.lk?subject=RTI%20Information%20Request%20-%20OUSL"
                  className="inline-flex w-full items-center justify-center rounded-xl bg-brand-navy py-2.5 text-xs font-bold text-white transition hover:bg-brand-navy/90"
                >
                  Email Information Officer
                </a>
              </div>
            </div>

            {/* Designated Appellate Authority */}
            <div className="flex flex-col justify-between rounded-3xl border border-gray-200 bg-white p-6 md:p-8 shadow-sm">
              <div>
                <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-bold text-brand-orange uppercase tracking-wider">
                  Designated Appellate Authority
                </span>
                <h3 className="mt-4 text-xl font-bold text-brand-navy">The Vice-Chancellor</h3>
                <p className="mt-1 text-xs text-gray-500 font-medium">Chief Executive Officer • Open University of Sri Lanka</p>
                <p className="mt-4 text-sm text-gray-600 leading-relaxed">
                  Designated authority to adjudicate appeals submitted on Form RTI 10 in cases where an information request is refused, delayed, or subject to dispute.
                </p>

                <div className="mt-6 space-y-2.5 border-t border-gray-100 pt-4 text-xs text-gray-700">
                  <div className="flex items-start gap-2.5">
                    <RiMapPinFill className="mt-0.5 shrink-0 text-brand-orange" size={16} />
                    <span>Office of the Vice-Chancellor, Nawala Campus, P.O. Box 21, Nawala, Nugegoda</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <RiPhoneFill className="shrink-0 text-brand-orange" size={16} />
                    <span>+94 11 2881221 / +94 11 2881000</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <RiMailFill className="shrink-0 text-brand-orange" size={16} />
                    <span>vc@ou.ac.lk</span>
                  </div>
                </div>
              </div>

              <div className="mt-6">
                <a
                  href="mailto:vc@ou.ac.lk?subject=RTI%20Appeal%20-%20Vice-Chancellor%20OUSL"
                  className="inline-flex w-full items-center justify-center rounded-xl border border-brand-navy py-2.5 text-xs font-bold text-brand-navy transition hover:bg-gray-50"
                >
                  Contact Appellate Authority
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Tabs for Procedure, Fees, and Forms */}
        <section className="rounded-3xl border border-gray-200 bg-white p-6 md:p-8 shadow-sm">
          <div className="flex flex-wrap gap-2 border-b border-gray-200 pb-4">
            <button
              onClick={() => setActiveTab('procedure')}
              className={`rounded-xl px-4 py-2 text-xs md:text-sm font-bold transition ${activeTab === 'procedure' ? 'bg-brand-orange text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
            >
              Step-by-Step Procedure
            </button>
            <button
              onClick={() => setActiveTab('fees')}
              className={`rounded-xl px-4 py-2 text-xs md:text-sm font-bold transition ${activeTab === 'fees' ? 'bg-brand-orange text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
            >
              Prescribed Fee Schedule
            </button>
            <button
              onClick={() => setActiveTab('forms')}
              className={`rounded-xl px-4 py-2 text-xs md:text-sm font-bold transition ${activeTab === 'forms' ? 'bg-brand-orange text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
            >
              RTI Application Forms
            </button>
          </div>

          <div className="mt-6">
            {activeTab === 'procedure' && (
              <div className="space-y-6">
                <h3 className="text-lg font-bold text-brand-navy">How to Request Information at OUSL</h3>
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  <div className="rounded-2xl border border-gray-100 bg-brand-mist/50 p-5">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-orange text-xs font-black text-white">1</span>
                    <h4 className="mt-3 font-bold text-brand-navy text-sm">Prepare Request</h4>
                    <p className="mt-1 text-xs text-gray-600">
                      Download <strong>Form RTI 01</strong> or draft a written letter specifying the exact documents, records, or university data needed.
                    </p>
                  </div>
                  <div className="rounded-2xl border border-gray-100 bg-brand-mist/50 p-5">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-orange text-xs font-black text-white">2</span>
                    <h4 className="mt-3 font-bold text-brand-navy text-sm">Submit to PIO</h4>
                    <p className="mt-1 text-xs text-gray-600">
                      Deliver by hand to the PIO at Nawala Campus, send via registered post, or email directly to <code>pio@ou.ac.lk</code>.
                    </p>
                  </div>
                  <div className="rounded-2xl border border-gray-100 bg-brand-mist/50 p-5">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-orange text-xs font-black text-white">3</span>
                    <h4 className="mt-3 font-bold text-brand-navy text-sm">14-Day Response</h4>
                    <p className="mt-1 text-xs text-gray-600">
                      The Information Officer will acknowledge receipt and decide whether to provide the requested information within 14 working days.
                    </p>
                  </div>
                  <div className="rounded-2xl border border-gray-100 bg-brand-mist/50 p-5">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-orange text-xs font-black text-white">4</span>
                    <h4 className="mt-3 font-bold text-brand-navy text-sm">Access Records</h4>
                    <p className="mt-1 text-xs text-gray-600">
                      Inspect documents in person or collect certified photocopies upon settlement of prescribed government printing charges.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'fees' && (
              <div className="space-y-4">
                <h3 className="text-lg font-bold text-brand-navy">Official Gazette Fee Schedule</h3>
                <p className="text-xs md:text-sm text-gray-600">
                  Fees prescribed under Extraordinary Gazette No. 2004/66 of the Right to Information Commission:
                </p>
                <div className="overflow-x-auto rounded-2xl border border-gray-200">
                  <table className="w-full text-left text-xs md:text-sm">
                    <thead className="bg-gray-50 text-gray-700 uppercase font-bold border-b border-gray-200">
                      <tr>
                        <th className="p-3">Service / Format</th>
                        <th className="p-3">Prescribed Fee</th>
                        <th className="p-3">Notes</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200 text-gray-600">
                      <tr>
                        <td className="p-3 font-semibold text-brand-navy">Photocopying / Printing (A4)</td>
                        <td className="p-3 font-bold text-brand-orange">Rs. 2.00 per page</td>
                        <td className="p-3">Single-sided or double-sided as per gazette</td>
                      </tr>
                      <tr>
                        <td className="p-3 font-semibold text-brand-navy">Photocopying / Printing (A3)</td>
                        <td className="p-3 font-bold text-brand-orange">Rs. 4.00 per page</td>
                        <td className="p-3">Engineering diagrams or large format charts</td>
                      </tr>
                      <tr>
                        <td className="p-3 font-semibold text-brand-navy">Inspection of Records / Files</td>
                        <td className="p-3 font-bold text-emerald-700">Free for first 1 Hour</td>
                        <td className="p-3">Rs. 50.00 for each subsequent 30 minutes</td>
                      </tr>
                      <tr>
                        <td className="p-3 font-semibold text-brand-navy">Electronic Records (CD / DVD)</td>
                        <td className="p-3 font-bold text-brand-orange">Rs. 20.00 – 50.00</td>
                        <td className="p-3">Actual replacement cost of storage media or USB</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {activeTab === 'forms' && (
              <div className="space-y-4">
                <h3 className="text-lg font-bold text-brand-navy">Download Statutory Application Forms</h3>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="flex items-center justify-between rounded-2xl border border-gray-200 p-4 hover:border-brand-orange transition">
                    <div>
                      <h4 className="font-bold text-brand-navy text-sm">Form RTI 01</h4>
                      <p className="text-xs text-gray-500">Application to Obtain Public Information</p>
                    </div>
                    <a
                      href="/docs/rti-01-form.pdf"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1.5 rounded-xl bg-brand-navy px-3.5 py-2 text-xs font-bold text-white transition hover:bg-brand-navy/90"
                    >
                      <RiDownload2Fill size={14} /> PDF
                    </a>
                  </div>

                  <div className="flex items-center justify-between rounded-2xl border border-gray-200 p-4 hover:border-brand-orange transition">
                    <div>
                      <h4 className="font-bold text-brand-navy text-sm">Form RTI 10</h4>
                      <p className="text-xs text-gray-500">Appeal to the Designated Appellate Authority</p>
                    </div>
                    <a
                      href="/docs/rti-10-form.pdf"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1.5 rounded-xl bg-brand-navy px-3.5 py-2 text-xs font-bold text-white transition hover:bg-brand-navy/90"
                    >
                      <RiDownload2Fill size={14} /> PDF
                    </a>
                  </div>
                </div>
              </div>
            )}
          </div>
        </section>
      </div>

      <CtaBlock />
    </>
  )
}
