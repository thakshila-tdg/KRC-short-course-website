import { useState, useMemo } from 'react'
import { useSearchParams, Link } from 'react-router-dom'
import {
  RiSearchLine,
  RiFilter3Line,
  RiTimeLine,
  RiMoneyDollarCircleLine,
  RiCheckDoubleLine,
  RiSparklingFill,
  RiCloseLine,
  RiArrowRightLine
} from 'react-icons/ri'
import { Hero, CourseCard, Breadcrumb, CtaBlock } from '../components/ui'
import { useCourses, useCourseMeta } from '../hooks/useCourses'

export default function ShortCourses() {
  const [searchParams, setSearchParams] = useSearchParams()
  const initialCategory = searchParams.get('category') || 'All Courses'
  const initialQuery = searchParams.get('q') || ''

  const [search, setSearch] = useState(initialQuery)
  const [selectedCategory, setSelectedCategory] = useState(initialCategory)
  const [selectedMode, setSelectedMode] = useState('All Modes')
  const [sortBy, setSortBy] = useState('default')

  // Courses, categories and delivery modes all come from the database
  const { courses, loading } = useCourses()
  const { meta } = useCourseMeta()
  const categoriesList = ['All Courses', ...(meta ? meta.categories : [])]
  const deliveryModes = ['All Modes', ...(meta ? meta.modes : [])]

  // Filter and sort courses
  const filteredCourses = useMemo(() => {
    return courses.filter((course) => {
      // Category filter
      const matchesCategory =
        selectedCategory === 'All Courses' ||
        course.category.toLowerCase().includes(selectedCategory.toLowerCase()) ||
        course.faculty.toLowerCase().includes(selectedCategory.toLowerCase())

      // Mode filter
      const matchesMode =
        selectedMode === 'All Modes' ||
        (course.mode && course.mode.toLowerCase() === selectedMode.toLowerCase())

      // Search query
      const matchesSearch =
        !search ||
        course.title.toLowerCase().includes(search.toLowerCase()) ||
        course.category.toLowerCase().includes(search.toLowerCase()) ||
        course.shortDescription.toLowerCase().includes(search.toLowerCase())

      return matchesCategory && matchesMode && matchesSearch
    }).sort((a, b) => {
      if (sortBy === 'fee-low') return (a.feeNum || 0) - (b.feeNum || 0)
      if (sortBy === 'fee-high') return (b.feeNum || 0) - (a.feeNum || 0)
      if (sortBy === 'title') return a.title.localeCompare(b.title)
      return (a.order ?? a.id) - (b.order ?? b.id)
    })
  }, [courses, search, selectedCategory, selectedMode, sortBy])

  const handleCategoryClick = (cat) => {
    setSelectedCategory(cat)
    const newParams = new URLSearchParams(searchParams)
    if (cat === 'All Courses') newParams.delete('category')
    else newParams.set('category', cat)
    setSearchParams(newParams)
  }

  const clearFilters = () => {
    setSearch('')
    setSelectedCategory('All Courses')
    setSelectedMode('All Modes')
    setSortBy('default')
    setSearchParams({})
  }

  return (
    <>
      {/* Hero Banner */}
      <Hero image="/images/hero-home.jpg" overlay="bg-brand-navy/85" className="py-16 md:py-20">
        <span className="rounded-full bg-brand-orange/90 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-white">
          Accredited Short Programmes
        </span>
        <h1 className="mt-4 max-w-3xl text-4xl font-extrabold tracking-tight md:text-5xl text-white">
          Short Courses at OUSL
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-gray-200">
          Explore all 60+ university-certified short courses offered across 6 faculties. Designed for working professionals, school leavers, and lifelong learners with flexible delivery modes.
        </p>
      </Hero>

      <Breadcrumb trail={[{ label: 'Short Courses' }]} />

      <section className="mx-auto max-w-[1280px] px-5 py-8">
        {/* Search & Filter Bar */}
        <div className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm">
          <div className="grid gap-4 md:grid-cols-12">
            {/* Search Input */}
            <div className="relative md:col-span-5">
              <RiSearchLine className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search by course name, topic, or keyword..."
                className="w-full rounded-xl border border-gray-300 py-3 pl-11 pr-4 text-sm text-gray-800 outline-none focus:border-brand-navy"
              />
              {search && (
                <button
                  onClick={() => setSearch('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  <RiCloseLine size={18} />
                </button>
              )}
            </div>

            {/* Delivery Mode Filter */}
            <div className="md:col-span-3">
              <select
                value={selectedMode}
                onChange={(e) => setSelectedMode(e.target.value)}
                className="w-full rounded-xl border border-gray-300 py-3 px-4 text-sm font-medium text-gray-700 outline-none focus:border-brand-navy"
              >
                {deliveryModes.map((mode) => (
                  <option key={mode} value={mode}>{mode}</option>
                ))}
              </select>
            </div>

            {/* Sort Filter */}
            <div className="md:col-span-4">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="w-full rounded-xl border border-gray-300 py-3 px-4 text-sm font-medium text-gray-700 outline-none focus:border-brand-navy"
              >
                <option value="default">Sort: Default Order</option>
                <option value="fee-low">Fee: Low to High</option>
                <option value="fee-high">Fee: High to Low</option>
                <option value="title">Course Name: A to Z</option>
              </select>
            </div>
          </div>

          {/* Category Tabs */}
          <div className="mt-6 flex flex-wrap gap-2 border-t border-gray-100 pt-5">
            {categoriesList.map((cat) => {
              const active = selectedCategory === cat
              return (
                <button
                  key={cat}
                  onClick={() => handleCategoryClick(cat)}
                  className={`rounded-full px-4 py-2 text-xs font-bold transition duration-150 ${
                    active
                      ? 'bg-brand-navy text-white shadow-sm'
                      : 'bg-brand-mist text-brand-navy hover:bg-gray-200'
                  }`}
                >
                  {cat}
                </button>
              )
            })}
          </div>
        </div>

        {/* Results Bar */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-b border-gray-200 pb-4">
          <div className="text-sm font-medium text-gray-600">
            Showing <strong className="text-brand-navy font-bold">{filteredCourses.length}</strong> of{' '}
            <strong className="text-brand-navy font-bold">{courses.length}</strong> short courses
            {selectedCategory !== 'All Courses' && (
              <span> in <span className="font-bold text-brand-red">{selectedCategory}</span></span>
            )}
          </div>

          {(selectedCategory !== 'All Courses' || selectedMode !== 'All Modes' || search) && (
            <button
              onClick={clearFilters}
              className="flex items-center gap-1 text-xs font-bold text-brand-red hover:underline"
            >
              <RiCloseLine size={16} /> Reset All Filters
            </button>
          )}
        </div>

        {/* Course Cards Grid */}
        {loading ? (
          <div className="my-16 text-center" role="status" aria-live="polite">
            <p className="text-sm font-semibold text-gray-600">Loading courses&hellip;</p>
          </div>
        ) : filteredCourses.length > 0 ? (
          <div className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {filteredCourses.map((c) => (
              <CourseCard key={c.slug} course={c} />
            ))}
          </div>
        ) : (
          <div className="my-16 rounded-3xl border border-dashed border-gray-300 p-12 text-center">
            <h3 className="text-xl font-bold text-brand-navy">No courses match your criteria</h3>
            <p className="mt-2 text-sm text-gray-500">
              Try adjusting your search terms or selecting a different category.
            </p>
            <button
              onClick={clearFilters}
              className="mt-6 inline-flex rounded-xl bg-brand-orange px-6 py-3 text-sm font-semibold text-white shadow hover:brightness-95"
            >
              Reset Filters
            </button>
          </div>
        )}

        {/* Quick Compare Callout */}
        <div className="mt-16 rounded-3xl bg-brand-navy p-8 text-white flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <span className="rounded-full bg-brand-orange/20 border border-brand-orange px-3 py-1 text-xs font-bold uppercase tracking-wider text-brand-orange">
              Compare Before You Enrol
            </span>
            <h3 className="mt-2 text-2xl font-bold">Unsure Which Short Course Fits Your Goals?</h3>
            <p className="mt-1 text-sm text-gray-300">
              Compare syllabus, fees, duration, and admission requirements side-by-side using our comparison tool.
            </p>
          </div>
          <Link
            to="/compare"
            className="shrink-0 rounded-xl bg-brand-orange px-6 py-3.5 font-bold text-white transition hover:brightness-95 shadow-md flex items-center gap-2"
          >
            Open Course Comparator <RiArrowRightLine size={18} />
          </Link>
        </div>
      </section>

      <CtaBlock />
    </>
  )
}

