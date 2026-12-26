import { useEffect, useState } from 'react'
import { api } from '../lib/api'

/**
 * Course data hooks. The DATABASE (through GET /api/courses) is the source of truth.
 * If the API cannot be reached, the old static file is loaded as a fallback so the site still works.
 *
 *   const { courses, loading } = useCourses()              // summary list (cards, lists)
 *   const { courses } = useCourses({ full: true })         // every field (compare page)
 *   const { course, loading, notFound } = useCourse(slug)  // one course, every field
 *   const { meta } = useCourseMeta()                       // categories / faculties / modes
 */

const TTL = 30 * 1000 // keep results for 30 s so moving between pages is instant but edits appear quickly
const cache = new Map() // key -> { data, source, at }
const inflight = new Map() // key -> Promise

// The static file is only loaded when the API fails (dynamic import = separate chunk when possible).
const loadStatic = () => import('../data/coursesData')

const fresh = (key) => {
  const hit = cache.get(key)
  return hit && Date.now() - hit.at < TTL ? hit : null
}

// Fetch once per key; share one request between components asking at the same time.
function load(key, path, pick, fallback) {
  const hit = fresh(key)
  if (hit) return Promise.resolve(hit)
  if (inflight.has(key)) return inflight.get(key)

  const p = api(path)
    .then((payload) => {
      const result = { data: pick(payload), source: 'api', at: Date.now() }
      cache.set(key, result)
      return result
    })
    .catch(async (err) => {
      if (err.status === 404) throw err // a real "not found" answer from the server
      // Server unreachable or failing: use static data (not cached, so the next visit retries the API)
      return { data: await fallback(), source: 'static', error: err, at: 0 }
    })
    .finally(() => inflight.delete(key))

  inflight.set(key, p)
  return p
}

// Forget everything that was loaded, so the next page asks the server again.
// The admin course screen calls this after a course is created, edited, deleted or assigned.
export function invalidateCourses() {
  cache.clear()
}

// ------------------------------------------------------------------ list of courses
export function useCourses({ full = false } = {}) {
  const key = full ? 'list:full' : 'list'
  const path = full ? '/courses?view=full' : '/courses'
  const start = fresh(key)
  const [state, set] = useState(
    start
      ? { courses: start.data, loading: false, source: start.source, error: null }
      : { courses: [], loading: true, source: null, error: null }
  )

  useEffect(() => {
    let off = false
    load(key, path, (p) => p.courses, async () => (await loadStatic()).allShortCourses)
      .then((r) => !off && set({ courses: r.data, loading: false, source: r.source, error: r.error || null }))
      .catch((error) => !off && set({ courses: [], loading: false, source: null, error }))
    return () => { off = true }
  }, [key, path])

  return state
}

// ------------------------------------------------------------------ one course
export function useCourse(slug) {
  const [state, set] = useState({ course: null, loading: true, notFound: false, source: null, error: null })

  useEffect(() => {
    let off = false
    set({ course: null, loading: true, notFound: false, source: null, error: null })

    const staticLookup = async () => {
      const { allShortCourses } = await loadStatic()
      return allShortCourses.find((c) => c.slug === slug) || null
    }

    load(`course:${slug}`, `/courses/${encodeURIComponent(slug)}`, (p) => p.course, staticLookup)
      .then((r) => {
        if (off) return
        set({ course: r.data, loading: false, notFound: !r.data, source: r.source, error: r.error || null })
      })
      .catch((error) => {
        if (off) return
        set({ course: null, loading: false, notFound: error.status === 404, source: null, error })
      })
    return () => { off = true }
  }, [slug])

  return state
}

// ------------------------------------------------------------------ filter values (categories, modes)
export function useCourseMeta() {
  const [state, set] = useState({ meta: null, loading: true })

  useEffect(() => {
    let off = false
    const fromStatic = async () => {
      const m = await loadStatic()
      return {
        categories: (m.categoriesList || []).filter((c) => c !== 'All Courses'),
        faculties: [...new Set(m.allShortCourses.map((c) => c.faculty).filter(Boolean))].sort(),
        modes: (m.deliveryModes || []).filter((x) => x !== 'All Modes')
      }
    }
    load('meta', '/courses/meta', (p) => ({ categories: p.categories, faculties: p.faculties, modes: p.modes }), fromStatic)
      .then((r) => !off && set({ meta: r.data, loading: false }))
      .catch(() => !off && set({ meta: null, loading: false }))
    return () => { off = true }
  }, [])

  return state
}
