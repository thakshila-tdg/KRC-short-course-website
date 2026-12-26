import { useState, useEffect } from 'react'
import { api } from '../../lib/api'
import { useAuth } from '../../context/AuthContext'
import {
  RiNotification3Line, RiAddLine, RiPencilLine, RiDeleteBinLine,
  RiCloseLine, RiCheckLine
} from 'react-icons/ri'

export default function AdminAnnouncements() {
  const { user } = useAuth()
  const isInstructor = user?.role === 'instructor'
  // Instructors post only to their own courses and change only their own announcements
  const canChange = (a) => !isInstructor || String(a.author_id) === String(user?.id)
  const blankForm = () => ({ title: '', body: '', audience: isInstructor ? 'course' : 'all', courseSlug: '' })
  const [announcements, setAnnouncements] = useState([])
  const [courses, setCourses] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [modal, setModal] = useState(null)
  const [selected, setSelected] = useState(null)
  const [form, setForm] = useState(blankForm)
  const [saving, setSaving] = useState(false)
  const [msg, setMsg] = useState('')

  const loadData = () => {
    setLoading(true)
    Promise.all([api('/admin/announcements'), api('/admin/courses')])
      .then(([aRes, cRes]) => {
        setAnnouncements(aRes.announcements || [])
        setCourses(cRes.courses || [])
      })
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false))
  }

  useEffect(loadData, [])

  const openAdd = () => {
    setForm(blankForm())
    setModal('add')
    setMsg('')
  }

  const openEdit = (a) => {
    setSelected(a)
    setForm({
      title: a.title,
      body: a.body,
      audience: a.audience || 'all',
      courseSlug: a.course_slug || ''
    })
    setModal('edit')
    setMsg('')
  }

  const openDelete = (a) => {
    setSelected(a)
    setModal('delete')
    setMsg('')
  }

  const closeModal = () => {
    setModal(null)
    setSelected(null)
  }

  const handleSave = async (e) => {
    e.preventDefault()
    setSaving(true)
    setMsg('')
    try {
      if (modal === 'add') {
        await api('/admin/announcements', { method: 'POST', body: form })
      } else {
        await api(`/admin/announcements/${selected.id}`, { method: 'PUT', body: form })
      }
      loadData()
      closeModal()
    } catch (e) {
      setMsg(e.message)
    } finally {
      setSaving(false)
    }
  }

  const handleDelete = async () => {
    setSaving(true)
    try {
      await api(`/admin/announcements/${selected.id}`, { method: 'DELETE' })
      loadData()
      closeModal()
    } catch (e) {
      setMsg(e.message)
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-black text-brand-navy flex items-center gap-2">
            <RiNotification3Line className="text-brand-orange" size={24} /> Announcements
          </h1>
          <p className="text-xs text-gray-500 mt-1">Post official notices, examination schedules, and timetable updates.</p>
        </div>
        <button
          onClick={openAdd}
          className="flex items-center gap-2 rounded-xl bg-brand-orange px-4 py-2.5 text-xs font-bold text-white hover:brightness-95 transition shadow"
        >
          <RiAddLine size={16} /> Post Announcement
        </button>
      </div>

      {loading && <div className="flex justify-center py-16"><div className="h-10 w-10 animate-spin rounded-full border-4 border-brand-orange border-t-transparent" /></div>}
      {error && <div className="rounded-xl bg-red-50 border border-red-200 p-4 text-xs text-red-700 font-semibold">{error}</div>}

      {!loading && (
        <div className="grid gap-4 md:grid-cols-2">
          {announcements.map((a) => (
            <div key={a.id} className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full bg-brand-orange/10 border border-brand-orange/30 px-2.5 py-0.5 text-[10px] font-bold text-brand-orange uppercase">
                    {a.audience === 'all' ? 'All Students' : `Course: ${a.course_slug || 'Specific'}`}
                  </span>
                  <span className="text-[11px] text-gray-400">{new Date(a.created_at).toLocaleDateString()}</span>
                </div>
                <h3 className="mt-2.5 text-sm font-bold text-brand-navy">{a.title}</h3>
                <p className="mt-2 text-xs text-gray-600 leading-relaxed whitespace-pre-wrap">{a.body}</p>
              </div>

              <div className="mt-4 pt-3 border-t border-gray-100 flex items-center justify-between">
                <span className="text-[10px] text-gray-400 font-medium">By: {a.author_name || 'Academic Staff'}</span>
                <div className="flex items-center gap-2">
                  {canChange(a) && (
                    <>
                      <button onClick={() => openEdit(a)} className="rounded-lg bg-blue-50 border border-blue-200 p-1.5 text-blue-600 hover:bg-blue-100" title="Edit">
                        <RiPencilLine size={14} />
                      </button>
                      <button onClick={() => openDelete(a)} className="rounded-lg bg-red-50 border border-red-200 p-1.5 text-red-600 hover:bg-red-100" title="Delete">
                        <RiDeleteBinLine size={14} />
                      </button>
                    </>
                  )}
                </div>
              </div>
            </div>
          ))}
          {announcements.length === 0 && (
            <div className="col-span-2 py-16 text-center text-gray-400 font-semibold">
              No announcements published yet.
            </div>
          )}
        </div>
      )}

      {/* Add/Edit Modal */}
      {(modal === 'add' || modal === 'edit') && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <form onSubmit={handleSave} className="relative w-full max-w-md rounded-3xl bg-white p-6 shadow-2xl space-y-4">
            <button type="button" onClick={closeModal} className="absolute right-5 top-5 text-gray-400 hover:text-gray-700">
              <RiCloseLine size={22} />
            </button>
            <h2 className="text-lg font-black text-brand-navy">{modal === 'add' ? 'Post Announcement' : 'Edit Announcement'}</h2>

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">Headline / Subject</label>
              <input
                type="text"
                required
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                placeholder="e.g. Day School Schedule for Semester 2"
                className="w-full rounded-xl border border-gray-300 py-2.5 px-3 text-xs outline-none focus:border-brand-navy"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">Target Audience</label>
              <select
                value={form.audience}
                onChange={(e) => setForm({ ...form, audience: e.target.value })}
                className="w-full rounded-xl border border-gray-300 py-2.5 px-3 text-xs outline-none focus:border-brand-navy"
              >
                {!isInstructor && <option value="all">All Registered Students</option>}
                <option value="course">Specific Course Only</option>
              </select>
            </div>

            {form.audience === 'course' && (
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">Select Course</label>
                <select
                  value={form.courseSlug}
                  onChange={(e) => setForm({ ...form, courseSlug: e.target.value })}
                  className="w-full rounded-xl border border-gray-300 py-2.5 px-3 text-xs outline-none focus:border-brand-navy"
                >
                  <option value="">-- Choose Course --</option>
                  {courses.map((c) => (
                    <option key={c.slug} value={c.slug}>{c.title}</option>
                  ))}
                </select>
              </div>
            )}

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">Announcement Body</label>
              <textarea
                required
                rows={5}
                value={form.body}
                onChange={(e) => setForm({ ...form, body: e.target.value })}
                placeholder="Write announcement details here..."
                className="w-full rounded-xl border border-gray-300 py-2.5 px-3 text-xs outline-none focus:border-brand-navy resize-none"
              />
            </div>

            {msg && <p className="text-xs font-bold text-red-600">{msg}</p>}

            <div className="flex justify-end gap-2 pt-2">
              <button type="button" onClick={closeModal} className="rounded-xl border border-gray-300 px-4 py-2 text-xs font-bold text-gray-600">
                Cancel
              </button>
              <button disabled={saving} className="rounded-xl bg-brand-orange px-5 py-2 text-xs font-bold text-white hover:brightness-95">
                {saving ? 'Publishing...' : 'Publish'}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Delete Modal */}
      {modal === 'delete' && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-sm rounded-3xl bg-white p-6 shadow-2xl">
            <h2 className="text-base font-black text-brand-navy">Delete Announcement?</h2>
            <p className="mt-2 text-xs text-gray-600">
              Are you sure you want to remove <strong>{selected?.title}</strong>?
            </p>
            <div className="mt-5 flex justify-end gap-3">
              <button onClick={closeModal} className="rounded-xl border border-gray-300 px-4 py-2 text-xs font-bold text-gray-600">
                Cancel
              </button>
              <button onClick={handleDelete} disabled={saving} className="rounded-xl bg-red-600 px-4 py-2 text-xs font-bold text-white">
                {saving ? 'Deleting...' : 'Delete'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
