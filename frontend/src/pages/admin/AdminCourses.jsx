import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { api } from '../../lib/api'
import { invalidateCourses } from '../../hooks/useCourses'
import { useAuth } from '../../context/AuthContext'
import {
  RiAddLine, RiPencilLine, RiDeleteBinLine, RiCloseLine, RiCheckLine,
  RiBookOpenLine, RiGroupLine, RiUserStarLine
} from 'react-icons/ri'

const EMPTY_FORM = {
  slug: '', title: '', category: '', faculty: '', fee: '', feeNum: '',
  duration: '', mode: 'Blended', intake: '', shortDescription: '',
  overview: '', objectives: '', curriculum: '', eligibility: '',
  image: '', fallbackImage: ''
}

export default function AdminCourses() {
  const { user, can } = useAuth()
  const isInstructor = user?.role === 'instructor'
  const canCreate = can('course:create')
  const canDelete = can('course:delete')
  const canEditDetails = can('course:edit_details')
  const canAssign = can('course:assign_instructors')

  const [courses, setCourses] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [modal, setModal] = useState(null) // null | 'add' | 'edit' | 'delete' | 'assign'
  const [selected, setSelected] = useState(null)
  const [form, setForm] = useState(EMPTY_FORM)
  const [saving, setSaving] = useState(false)
  const [msg, setMsg] = useState('')

  // Instructor picker
  const [instructors, setInstructors] = useState([])
  const [pickedIds, setPickedIds] = useState([])

  const loadCourses = () => {
    setLoading(true)
    api('/admin/courses')
      .then((d) => setCourses(d.courses || []))
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false))
  }

  useEffect(loadCourses, [])

  const openAdd = () => { setForm(EMPTY_FORM); setModal('add'); setMsg('') }
  const openEdit = (c) => {
    setSelected(c)
    setForm({
      slug: c.slug, title: c.title, category: c.category, faculty: c.faculty,
      fee: c.fee, feeNum: c.fee_num || '', duration: c.duration || '',
      mode: c.mode || 'Blended', intake: c.intake || '',
      shortDescription: c.short_description || '',
      overview: c.overview || '',
      objectives: (c.objectives || []).join('\n'),
      curriculum: (c.curriculum || []).join('\n'),
      eligibility: (c.eligibility || []).join('\n'),
      image: c.image || '', fallbackImage: c.fallback_image || ''
    })
    setModal('edit'); setMsg('')
  }
  const openDelete = (c) => { setSelected(c); setModal('delete'); setMsg('') }
  const openAssign = (c) => {
    setSelected(c)
    setPickedIds((c.instructors || []).map((i) => i.id))
    setModal('assign'); setMsg('')
    api('/admin/staff?role=instructor')
      .then((d) => setInstructors(d.staff || []))
      .catch((e) => setMsg(e.message))
  }
  const closeModal = () => { setModal(null); setSelected(null) }

  const toArray = (str) => str.split('\n').map(s => s.trim()).filter(Boolean)

  const handleSave = async () => {
    setSaving(true); setMsg('')
    try {
      // Instructors send only the content and information fields; the server enforces this too.
      const content = {
        shortDescription: form.shortDescription,
        overview: form.overview,
        objectives: toArray(form.objectives),
        curriculum: toArray(form.curriculum),
        eligibility: toArray(form.eligibility),
        duration: form.duration,
        intake: form.intake,
        image: form.image,
        fallbackImage: form.fallbackImage
      }
      const payload = canEditDetails
        ? { ...form, ...content, feeNum: parseFloat(form.feeNum) || 0 }
        : content

      if (modal === 'add') {
        await api('/admin/courses', { method: 'POST', body: payload })
        setMsg('Course created successfully.')
      } else {
        await api(`/admin/courses/${selected.slug}`, { method: 'PUT', body: payload })
        setMsg('Course updated successfully.')
      }
      loadCourses()
      invalidateCourses() // public pages must load the new data
      setTimeout(closeModal, 1200)
    } catch (e) {
      setMsg(e.message)
    } finally {
      setSaving(false)
    }
  }

  const handleDelete = async () => {
    setSaving(true); setMsg('')
    try {
      await api(`/admin/courses/${selected.slug}`, { method: 'DELETE' })
      loadCourses()
      invalidateCourses()
      closeModal()
    } catch (e) {
      setMsg(e.message)
    } finally {
      setSaving(false)
    }
  }

  const handleAssign = async () => {
    setSaving(true); setMsg('')
    try {
      await api(`/admin/courses/${selected.slug}/instructors`, { method: 'PUT', body: { instructorIds: pickedIds } })
      loadCourses()
      invalidateCourses()
      closeModal()
    } catch (e) {
      setMsg(e.message)
    } finally {
      setSaving(false)
    }
  }

  const togglePicked = (id) =>
    setPickedIds((ids) => (ids.includes(id) ? ids.filter((x) => x !== id) : [...ids, id]))

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value })
  const lockDetails = !canEditDetails

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-black text-brand-navy flex items-center gap-2">
            <RiBookOpenLine className="text-brand-orange" size={24} /> {isInstructor ? 'My Courses' : 'Manage Courses'}
          </h1>
          <p className="text-xs text-gray-500 mt-1">
            {isInstructor
              ? `${courses.length} course${courses.length === 1 ? '' : 's'} assigned to you`
              : `${courses.length} courses in database`}
          </p>
        </div>
        {canCreate && (
          <button onClick={openAdd} className="flex items-center gap-2 rounded-xl bg-brand-orange px-4 py-2.5 text-xs font-bold text-white hover:brightness-95 transition shadow">
            <RiAddLine size={16} /> Add New Course
          </button>
        )}
      </div>

      {isInstructor && (
        <p className="rounded-xl border border-blue-200 bg-blue-50 p-3 text-xs font-semibold text-blue-800">
          You can edit the content of the courses assigned to you. Title, category, faculty, fee and mode are managed by an administrator.
        </p>
      )}

      {loading && <div className="flex justify-center py-16"><div className="h-10 w-10 animate-spin rounded-full border-4 border-brand-orange border-t-transparent" /></div>}
      {error && <div className="rounded-xl bg-red-50 border border-red-200 p-4 text-xs text-red-700 font-semibold">{error}</div>}

      {!loading && (
        <div className="overflow-x-auto rounded-2xl border border-gray-200 bg-white shadow-sm">
          <table className="w-full text-left text-xs">
            <thead className="border-b border-gray-200 bg-gray-50">
              <tr>
                <th className="py-3 px-4 font-bold text-gray-500 uppercase">Title</th>
                <th className="py-3 px-4 font-bold text-gray-500 uppercase">Category</th>
                <th className="py-3 px-4 font-bold text-gray-500 uppercase">Fee</th>
                <th className="py-3 px-4 font-bold text-gray-500 uppercase">Mode</th>
                <th className="py-3 px-4 font-bold text-gray-500 uppercase">Instructors</th>
                <th className="py-3 px-4 font-bold text-gray-500 uppercase">Enrolled</th>
                <th className="py-3 px-4 font-bold text-gray-500 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {courses.map((c) => (
                <tr key={c.slug} className="hover:bg-gray-50 transition">
                  <td className="py-3 px-4">
                    <p className="font-bold text-brand-navy">{c.title}</p>
                    <p className="text-[10px] text-gray-400 font-mono">{c.slug}</p>
                  </td>
                  <td className="py-3 px-4 text-gray-600">{c.category}</td>
                  <td className="py-3 px-4 font-bold text-brand-red">{c.fee}</td>
                  <td className="py-3 px-4">
                    <span className="rounded-full bg-blue-100 text-blue-800 px-2.5 py-0.5 font-bold">{c.mode || 'Blended'}</span>
                  </td>
                  <td className="py-3 px-4 text-gray-600">
                    {(c.instructors || []).length > 0
                      ? c.instructors.map((i) => i.full_name).join(', ')
                      : <span className="text-gray-400">Not assigned</span>}
                  </td>
                  <td className="py-3 px-4">
                    <Link
                      to={`/admin/courses/${c.slug}/students`}
                      className="flex items-center gap-1 text-brand-navy font-bold hover:text-brand-orange transition"
                      title="View enrolled students"
                    >
                      <RiGroupLine size={14} className="text-brand-orange" /> {c.enrolledCount ?? 0} students
                    </Link>
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-2">
                      <button onClick={() => openEdit(c)} className="rounded-lg bg-blue-50 border border-blue-200 p-1.5 text-blue-600 hover:bg-blue-100 transition" title={canEditDetails ? 'Edit' : 'Edit content'}>
                        <RiPencilLine size={15} />
                      </button>
                      {canAssign && (
                        <button onClick={() => openAssign(c)} className="rounded-lg bg-purple-50 border border-purple-200 p-1.5 text-purple-600 hover:bg-purple-100 transition" title="Assign instructors">
                          <RiUserStarLine size={15} />
                        </button>
                      )}
                      {canDelete && (
                        <button onClick={() => openDelete(c)} className="rounded-lg bg-red-50 border border-red-200 p-1.5 text-red-600 hover:bg-red-100 transition" title="Delete">
                          <RiDeleteBinLine size={15} />
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
              {courses.length === 0 && (
                <tr>
                  <td colSpan={7} className="py-12 text-center text-gray-400 font-semibold">
                    {isInstructor ? 'No courses are assigned to you yet. Ask an administrator to assign your courses.' : 'No courses found. Add your first course!'}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}

      {/* Add / Edit Modal */}
      {(modal === 'add' || modal === 'edit') && (
        <div className="fixed inset-0 z-50 flex items-start justify-center bg-black/50 p-4 overflow-y-auto">
          <div className="relative mt-8 w-full max-w-2xl rounded-3xl bg-white p-6 shadow-2xl">
            <button onClick={closeModal} className="absolute right-5 top-5 text-gray-400 hover:text-gray-700"><RiCloseLine size={22} /></button>
            <h2 className="text-lg font-black text-brand-navy mb-5">{modal === 'add' ? 'Add New Course' : lockDetails ? 'Edit Course Content' : 'Edit Course'}</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Slug *" value={form.slug} onChange={set('slug')} placeholder="e.g., python-beginners" disabled={modal === 'edit'} />
              <Field label="Title *" value={form.title} onChange={set('title')} placeholder="Course title" disabled={lockDetails} />
              <Field label="Category *" value={form.category} onChange={set('category')} placeholder="e.g., IT & Computing" disabled={lockDetails} />
              <Field label="Faculty *" value={form.faculty} onChange={set('faculty')} placeholder="e.g., Faculty of Engineering" disabled={lockDetails} />
              <Field label="Fee *" value={form.fee} onChange={set('fee')} placeholder="e.g., Rs. 20,000" disabled={lockDetails} />
              <Field label="Fee (number)" value={form.feeNum} onChange={set('feeNum')} placeholder="e.g., 20000" type="number" disabled={lockDetails} />
              <Field label="Duration" value={form.duration} onChange={set('duration')} placeholder="e.g., 4 Months" />
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">Mode</label>
                <select value={form.mode} onChange={set('mode')} disabled={lockDetails} className="w-full rounded-xl border border-gray-300 py-2.5 px-3 text-xs outline-none focus:border-brand-navy disabled:bg-gray-100 disabled:text-gray-500">
                  {['Online', 'On-site', 'Blended'].map((m) => <option key={m}>{m}</option>)}
                </select>
              </div>
              <Field label="Intake" value={form.intake} onChange={set('intake')} placeholder="e.g., March 2026" />
              <div className="sm:col-span-2">
                <Field label="Short Description" value={form.shortDescription} onChange={set('shortDescription')} placeholder="One-line description" />
              </div>
              <div className="sm:col-span-2">
                <Textarea label="Overview" value={form.overview} onChange={set('overview')} rows={3} />
              </div>
              <Textarea label="Objectives (one per line)" value={form.objectives} onChange={set('objectives')} rows={3} />
              <Textarea label="Curriculum (one per line)" value={form.curriculum} onChange={set('curriculum')} rows={3} />
              <div className="sm:col-span-2">
                <Textarea label="Eligibility (one per line)" value={form.eligibility} onChange={set('eligibility')} rows={2} />
              </div>
              <Field label="Image URL" value={form.image} onChange={set('image')} placeholder="/images/course.jpg" />
              <Field label="Fallback Image URL" value={form.fallbackImage} onChange={set('fallbackImage')} placeholder="/images/fallback.jpg" />
            </div>
            {msg && <p className="mt-3 text-xs font-bold text-emerald-600">{msg}</p>}
            <div className="mt-5 flex justify-end gap-3">
              <button onClick={closeModal} className="rounded-xl border border-gray-300 px-5 py-2.5 text-xs font-bold text-gray-600 hover:bg-gray-50">Cancel</button>
              <button onClick={handleSave} disabled={saving} className="flex items-center gap-1.5 rounded-xl bg-brand-orange px-5 py-2.5 text-xs font-bold text-white hover:brightness-95 disabled:opacity-60">
                <RiCheckLine size={15} /> {saving ? 'Saving...' : 'Save Course'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Assign instructors */}
      {modal === 'assign' && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="relative w-full max-w-md rounded-3xl bg-white p-6 shadow-2xl">
            <button onClick={closeModal} className="absolute right-5 top-5 text-gray-400 hover:text-gray-700"><RiCloseLine size={22} /></button>
            <h2 className="text-lg font-black text-brand-navy">Assign Instructors</h2>
            <p className="mt-1 text-xs text-gray-500">{selected?.title}</p>

            <div className="mt-4 max-h-64 space-y-2 overflow-y-auto rounded-xl border border-gray-200 p-3">
              {instructors.length === 0 && (
                <p className="py-4 text-center text-xs font-semibold text-gray-400">No instructor accounts yet. Add instructors in Manage Staff first.</p>
              )}
              {instructors.map((i) => (
                <label key={i.id} className="flex cursor-pointer items-start gap-2.5 rounded-lg p-1.5 hover:bg-gray-50">
                  <input
                    type="checkbox"
                    checked={pickedIds.includes(i.id)}
                    onChange={() => togglePicked(i.id)}
                    className="mt-0.5 h-4 w-4 accent-orange-500"
                  />
                  <span className="text-xs">
                    <span className="block font-bold text-brand-navy">{i.full_name}</span>
                    <span className="text-[11px] text-gray-500">{i.title || i.email}</span>
                  </span>
                </label>
              ))}
            </div>

            {msg && <p className="mt-3 text-xs font-bold text-red-600">{msg}</p>}
            <div className="mt-5 flex justify-end gap-3">
              <button onClick={closeModal} className="rounded-xl border border-gray-300 px-4 py-2 text-xs font-bold text-gray-600 hover:bg-gray-50">Cancel</button>
              <button onClick={handleAssign} disabled={saving} className="rounded-xl bg-brand-orange px-4 py-2 text-xs font-bold text-white hover:brightness-95 disabled:opacity-60">
                {saving ? 'Saving...' : 'Save Assignment'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Delete confirmation */}
      {modal === 'delete' && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-sm rounded-3xl bg-white p-6 shadow-2xl">
            <h2 className="text-base font-black text-brand-navy">Delete Course?</h2>
            <p className="mt-2 text-xs text-gray-600">
              Are you sure you want to delete <strong>{selected?.title}</strong>? This cannot be undone.
            </p>
            {msg && <p className="mt-2 text-xs font-bold text-red-600">{msg}</p>}
            <div className="mt-5 flex justify-end gap-3">
              <button onClick={closeModal} className="rounded-xl border border-gray-300 px-4 py-2 text-xs font-bold text-gray-600 hover:bg-gray-50">Cancel</button>
              <button onClick={handleDelete} disabled={saving} className="rounded-xl bg-red-600 px-4 py-2 text-xs font-bold text-white hover:bg-red-700 disabled:opacity-60">
                {saving ? 'Deleting...' : 'Yes, Delete'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

function Field({ label, value, onChange, placeholder, type = 'text', disabled = false }) {
  return (
    <div>
      <label className="block text-xs font-semibold text-gray-700 mb-1">{label}</label>
      <input
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        disabled={disabled}
        className="w-full rounded-xl border border-gray-300 py-2.5 px-3 text-xs text-gray-800 outline-none focus:border-brand-navy disabled:bg-gray-100 disabled:text-gray-500"
      />
    </div>
  )
}

function Textarea({ label, value, onChange, rows = 3 }) {
  return (
    <div>
      <label className="block text-xs font-semibold text-gray-700 mb-1">{label}</label>
      <textarea
        rows={rows}
        value={value}
        onChange={onChange}
        className="w-full rounded-xl border border-gray-300 py-2.5 px-3 text-xs text-gray-800 outline-none focus:border-brand-navy resize-none"
      />
    </div>
  )
}
