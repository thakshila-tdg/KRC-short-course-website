import { Router } from 'express'
import Course from '../models/Course.js'
import { asyncHandler } from '../lib/asyncHandler.js'
import { escapeRegex } from '../lib/text.js'
import { serializeCourse } from '../lib/serialize.js'

const router = Router()

// Fields needed by course cards, lists and filters.
// Long text (overview, curriculum, objectives...) is only sent for ?view=full or a single course.
export const SUMMARY_FIELDS =
  'order slug title category faculty department fee fee_num duration mode language intake featured image fallback_image source_url short_description'

// "no-cache" lets the browser keep a copy but always ask the server whether it changed (HTTP 304),
// so admin edits show up immediately and unchanged data is not downloaded again.
const noCache = (res) => res.set('Cache-Control', 'no-cache')

// 1. GET /api/courses
//    filters: category, mode, q, featured=true, sort, limit      view=full returns every field
router.get('/', asyncHandler(async (req, res) => {
  const { category, mode, q, sort, featured, view } = req.query
  const filter = {}

  if (typeof category === 'string' && category && category !== 'All Courses') {
    const rx = new RegExp(escapeRegex(category), 'i')
    filter.$or = [{ category: rx }, { faculty: rx }]
  }

  if (typeof mode === 'string' && mode && mode !== 'All Modes') {
    filter.mode = new RegExp(`^${escapeRegex(mode)}$`, 'i')
  }

  if (typeof q === 'string' && q) {
    const rx = new RegExp(escapeRegex(q), 'i')
    filter.$and = [{ $or: [{ title: rx }, { category: rx }, { short_description: rx }] }]
  }

  if (featured === 'true') filter.featured = true

  let sortBy = { order: 1 }
  if (sort === 'fee-low') sortBy = { fee_num: 1, order: 1 }
  else if (sort === 'fee-high') sortBy = { fee_num: -1, order: 1 }
  else if (sort === 'title') sortBy = { title: 1 }

  let query = Course.find(filter).sort(sortBy)
  if (view !== 'full') query = query.select(SUMMARY_FIELDS)

  const limit = Math.min(Math.max(parseInt(req.query.limit, 10) || 0, 0), 100)
  if (limit > 0) query = query.limit(limit)

  const rows = await query.lean()
  const courses = rows.map(serializeCourse)

  noCache(res)
  res.json({ success: true, total: courses.length, courses })
}))

// 2. GET /api/courses/meta  - values for the filter drop-downs, taken from the real data
//    (must be declared before /:slug, otherwise "meta" would be treated as a slug)
router.get('/meta', asyncHandler(async (req, res) => {
  const [categories, faculties, modes] = await Promise.all([
    Course.distinct('category'),
    Course.distinct('faculty'),
    Course.distinct('mode')
  ])
  const clean = (list) => list.filter(Boolean).sort((a, b) => String(a).localeCompare(String(b)))

  noCache(res)
  res.json({ success: true, categories: clean(categories), faculties: clean(faculties), modes: clean(modes) })
}))

// 3. GET /api/courses/:slug  - one course with all fields
router.get('/:slug', asyncHandler(async (req, res) => {
  const course = await Course.findOne({ slug: req.params.slug }).lean()
  if (!course) {
    return res.status(404).json({ success: false, message: 'Course not found.' })
  }
  noCache(res)
  res.json({ success: true, course: serializeCourse(course) })
}))

export default router
