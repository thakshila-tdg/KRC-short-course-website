import { useParams, Link } from 'react-router-dom'
import { RiCalendarEventFill, RiArrowLeftLine, RiShareLine, RiCheckLine } from 'react-icons/ri'
import { Hero, Breadcrumb, CtaBlock } from '../components/ui'
import { newsArticles } from '../data/site'
import { useState } from 'react'

export default function NewsArticle() {
  const { slug } = useParams()
  const [copied, setCopied] = useState(false)

  const article = newsArticles.find((n) => n.slug === slug) || newsArticles[0]
  const otherNews = newsArticles.filter((n) => n.slug !== article.slug).slice(0, 2)

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <>
      <Hero image={article.image} overlay="bg-brand-navy/90" className="py-16 md:py-20">
        <div className="flex items-center gap-3 text-xs font-bold text-brand-orange mb-3">
          <span className="rounded bg-brand-orange/20 px-3 py-1">{article.category}</span>
          <span>•</span>
          <span className="flex items-center gap-1 text-gray-200">
            <RiCalendarEventFill size={14} /> {article.date}
          </span>
        </div>
        <h1 className="max-w-4xl text-3xl font-extrabold tracking-tight md:text-5xl text-white leading-tight">
          {article.title}
        </h1>
        <p className="mt-4 text-xs text-gray-300">
          Published by Public Information Office • The Open University of Sri Lanka
        </p>
      </Hero>

      <Breadcrumb
        trail={[
          { label: 'News & Announcements', to: '/news' },
          { label: article.title }
        ]}
      />

      <article className="mx-auto max-w-[900px] px-5 py-12">
        <div className="overflow-hidden rounded-3xl shadow-xl mb-10">
          <img src={article.image} alt={article.title} className="w-full object-cover max-h-[480px]" />
        </div>

        <div className="flex items-center justify-between border-b border-gray-200 pb-4 mb-8 text-xs text-gray-500">
          <span>Colombo Regional Centre, Nawala</span>
          <button
            onClick={handleShare}
            className="flex items-center gap-1.5 rounded-lg border border-gray-300 px-3 py-1.5 text-xs font-semibold text-brand-navy hover:bg-gray-100 transition"
          >
            {copied ? <RiCheckLine className="text-emerald-500" size={14} /> : <RiShareLine size={14} />}
            {copied ? 'Copied' : 'Share Article'}
          </button>
        </div>

        <div className="prose prose-sm max-w-none text-gray-700 space-y-5 text-sm leading-relaxed">
          <p className="text-base font-semibold text-brand-navy leading-relaxed">
            {article.summary}
          </p>
          <p>{article.content}</p>
          <p>
            The Open University of Sri Lanka continues to serve as the nation&rsquo;s foremost hub for flexible and democratic higher learning, delivering undergraduate degrees, postgraduate qualifications, and short-term professional certifications across all nine provinces.
          </p>
          <p>
            For further press inquiries or official academic notices, contact the Public Information Office via <a href="mailto:pio@ou.ac.lk" className="text-brand-orange underline">pio@ou.ac.lk</a> or telephone <strong>(+94) 11 2881000</strong>.
          </p>
        </div>

        {/* Back and Other News */}
        <div className="mt-14 border-t border-gray-200 pt-8">
          <Link to="/news" className="inline-flex items-center gap-2 text-xs font-bold text-brand-navy hover:text-brand-orange">
            <RiArrowLeftLine size={16} /> Back to all News & Updates
          </Link>

          <div className="mt-10">
            <h4 className="text-base font-bold text-brand-navy mb-4">Related Announcements</h4>
            <div className="grid gap-6 sm:grid-cols-2">
              {otherNews.map((on) => (
                <Link
                  key={on.slug}
                  to={`/news/${on.slug}`}
                  className="rounded-2xl border border-gray-200 bg-white p-4 shadow-sm hover:border-brand-navy transition block"
                >
                  <span className="text-[10px] font-bold text-brand-red uppercase">{on.date}</span>
                  <h5 className="font-bold text-xs text-brand-navy mt-1 line-clamp-2">{on.title}</h5>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </article>

      <CtaBlock />
    </>
  )
}

