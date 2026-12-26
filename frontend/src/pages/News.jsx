import { Link } from 'react-router-dom'
import { RiCalendarEventFill, RiArrowRightLine, RiNewspaperFill } from 'react-icons/ri'
import { Hero, Breadcrumb, SectionHeader, CtaBlock } from '../components/ui'
import { newsArticles } from '../data/site'

export default function News() {
  return (
    <>
      <Hero image="/images/news-art.jpg" overlay="bg-brand-navy/90" className="py-20">
        <span className="rounded-full bg-brand-orange px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-white">
          Media & Communications
        </span>
        <h1 className="mt-4 max-w-3xl text-4xl font-extrabold tracking-tight md:text-6xl text-white">
          News & Announcements
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-gray-200">
          The latest official press releases, convocation updates, research symposiums, and student achievements from The Open University of Sri Lanka.
        </p>
      </Hero>

      <Breadcrumb trail={[{ label: 'News & Announcements' }]} />

      <section className="mx-auto max-w-[1280px] px-5 py-12">
        <div className="grid gap-10 md:grid-cols-2">
          {newsArticles.map((article) => (
            <article
              key={article.slug}
              className="flex flex-col justify-between overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-sm transition duration-300 hover:shadow-xl"
            >
              <div>
                <div className="aspect-[16/9] overflow-hidden bg-gray-100">
                  <img
                    src={article.image}
                    alt={article.title}
                    className="h-full w-full object-cover transition duration-500 hover:scale-105"
                  />
                </div>

                <div className="p-8">
                  <div className="flex items-center gap-2 text-xs font-bold text-brand-red">
                    <span className="rounded bg-brand-red/10 px-2.5 py-0.5">{article.category}</span>
                    <span>•</span>
                    <span className="flex items-center gap-1 text-gray-500">
                      <RiCalendarEventFill size={14} /> {article.date}
                    </span>
                  </div>

                  <Link to={`/news/${article.slug}`}>
                    <h2 className="mt-3 text-xl font-bold leading-snug text-brand-navy hover:text-brand-orange transition">
                      {article.title}
                    </h2>
                  </Link>

                  <p className="mt-3 text-xs leading-relaxed text-gray-600 line-clamp-3">
                    {article.summary}
                  </p>
                </div>
              </div>

              <div className="border-t border-gray-100 bg-gray-50/50 p-6">
                <Link
                  to={`/news/${article.slug}`}
                  className="flex items-center gap-2 text-xs font-bold text-brand-navy hover:text-brand-orange transition"
                >
                  Read Full Press Release <RiArrowRightLine size={16} />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <CtaBlock />
    </>
  )
}

