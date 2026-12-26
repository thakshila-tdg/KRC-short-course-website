import {
  RiBookOpenFill,
  RiTimeLine,
  RiSearchLine,
  RiGlobalLine,
  RiPhoneFill,
  RiMailFill,
  RiExternalLinkLine
} from 'react-icons/ri'
import { Hero, Breadcrumb, SectionHeader, CtaBlock } from '../components/ui'

const libBranches = [
  { name: 'Central Library (Nawala, Colombo)', hours: 'Mon – Sat: 8:30 AM – 6:00 PM', phone: '+94 11 2881261', items: '250,000+ volumes, 120 computer terminals, study cubicles' },
  { name: 'Kandy Regional Library (Polgolla)', hours: 'Tue – Sat: 8:30 AM – 4:30 PM', phone: '+94 81 2494444', items: '45,000+ volumes, E-learning unit' },
  { name: 'Matara Regional Library (Nupe)', hours: 'Tue – Sat: 8:30 AM – 4:30 PM', phone: '+94 41 2222932', items: '32,000+ volumes, reference and lending' },
  { name: 'Jaffna Regional Library (Kokuvil)', hours: 'Tue – Sat: 8:30 AM – 4:30 PM', phone: '+94 21 2223380', items: '35,000+ volumes, digital access terminals' },
  { name: 'Anuradhapura Regional Library', hours: 'Tue – Sat: 8:30 AM – 4:30 PM', phone: '+94 25 2222871', items: '22,000+ volumes, agriculture collection' },
  { name: 'Batticaloa Regional Library', hours: 'Tue – Sat: 8:30 AM – 4:30 PM', phone: '+94 65 2222264', items: '20,000+ volumes, student reading halls' },
]

export default function Library() {
  return (
    <>
      <Hero image="/images/hero-home.jpg" overlay="bg-brand-navy/85" className="py-20">
        <span className="rounded-full bg-brand-orange px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-white">
          Information & Research Network
        </span>
        <h1 className="mt-4 max-w-3xl text-4xl font-extrabold tracking-tight md:text-6xl text-white">
          The Open University Library System
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-gray-200">
          A nationwide network offering physical lending facilities, online electronic journals, past examination repositories, and digital research databases.
        </p>
      </Hero>

      <Breadcrumb trail={[{ label: 'Library Network' }]} />

      <section className="mx-auto max-w-[1280px] px-5 py-12">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Services - 7 Cols */}
          <div className="space-y-8 lg:col-span-7">
            <SectionHeader
              title="Online Catalogs & Electronic Resources"
              sub="Enrolled short course students enjoy access to our e-repository and lending services across all regional libraries."
            />

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
                <RiSearchLine className="text-brand-orange mb-3" size={24} />
                <h4 className="text-base font-bold text-brand-navy">KOHA Online Catalog (OPAC)</h4>
                <p className="mt-1 text-xs text-gray-600">
                  Search across 350,000+ titles, reserve textbooks, and renew loans online.
                </p>
              </div>

              <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
                <RiGlobalLine className="text-brand-orange mb-3" size={24} />
                <h4 className="text-base font-bold text-brand-navy">Past Papers Repository</h4>
                <p className="mt-1 text-xs text-gray-600">
                  Download previous examination papers and model answers for short courses and diplomas.
                </p>
              </div>

              <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
                <RiBookOpenFill className="text-brand-orange mb-3" size={24} />
                <h4 className="text-base font-bold text-brand-navy">E-Databases & Journals</h4>
                <p className="mt-1 text-xs text-gray-600">
                  Access IEEE Xplore, Emerald, JSTOR, and Wiley Online Library through institutional login.
                </p>
              </div>

              <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
                <RiTimeLine className="text-brand-orange mb-3" size={24} />
                <h4 className="text-base font-bold text-brand-navy">Study Carrels & E-Lab</h4>
                <p className="mt-1 text-xs text-gray-600">
                  Quiet study spaces, Wi-Fi connectivity, and dedicated desktop terminals at regional centres.
                </p>
              </div>
            </div>

            <div className="rounded-3xl bg-brand-navy p-6 text-white text-xs">
              <h5 className="font-bold text-sm text-brand-orange">Library Inquiries & Support</h5>
              <p className="mt-2 text-gray-300">
                Email: <strong>library@ou.ac.lk</strong> • Central Desk: <strong>+94 11 2881261</strong> (Ext 1261)
              </p>
            </div>
          </div>

          {/* Library Branches - 5 Cols */}
          <div className="lg:col-span-5">
            <h3 className="text-xl font-bold text-brand-navy mb-6">Regional Library Branches</h3>
            <div className="space-y-4">
              {libBranches.map((b) => (
                <div key={b.name} className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
                  <h4 className="font-bold text-xs text-brand-navy">{b.name}</h4>
                  <p className="text-[11px] text-gray-500 mt-1">{b.items}</p>
                  <div className="mt-3 flex justify-between items-center text-[11px] border-t border-gray-100 pt-2 text-gray-600">
                    <span>⏰ {b.hours}</span>
                    <span className="font-mono text-brand-orange font-bold">📞 {b.phone}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CtaBlock />
    </>
  )
}

