import { useState, useEffect } from 'react'
import { api } from '../../lib/api'
import {
  RiBarChartLine, RiAddLine, RiPencilLine, RiDeleteBinLine,
  RiCloseLine, RiCheckLine
} from 'react-icons/ri'

export default function AdminGrades() {
  const [grades, setGrades] = useState([])
  const [students, setStudents] = useState([])
  const [courses, setCourses] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [modal, setModal] = useState(null)
  const [selected, setSelected] = useState(null)
  const [form, setForm] = useState({
    studentId: '',
    enrollmentId: '',
    assignment: 'Assignment 1',
    marks: '85',
    maxMarks: '100',
    grade: 'A',
    remarks: 'Well done'
  })
  const [saving, setSaving] = useState(false)
  const [msg, setMsg] = useState('')

  const loadData = () => {
    setLoading(true)
    Promise.all([api('/admin/grades'), api('/admin/students'), api('/admin/courses')])
      .then(([gRes, sRes, cRes]) => {
        setGrades(gRes.grades || [])
        setStudents(sRes.students || [])
        setCourses(cRes.courses || [])
      })
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false))
  }

  useEffect(loadData, [])

  const openAdd = () => {
    setForm({
      studentId: students[0]?.id || 1,
      enrollmentId: 1,
      assignment: 'Assignment 1 (Continuous Assessment)',
      marks: '85',
      maxMarks: '100',
      grade: 'A',
      remarks: 'Comprehensive analysis'
    })
    setModal('add')
    setMsg('')
  }

  const openEdit = (g) => {
    setSelected(g)
    setForm({
      studentId: g.student_id,
      enrollmentId: g.enrollment_id,
      assignment: g.assignment,
      marks: g.marks,
      maxMarks: g.max_marks || 100,
      grade: g.grade,
      remarks: g.remarks || ''
    })
    setModal('edit')
    setMsg('')
  }

  const openDelete = (g) => {
    setSelected(g)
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
      const payload = {
        ...form,
        marks: parseFloat(form.marks) || 0,
        maxMarks: parseFloat(form.maxMarks) || 100,
      }
      if (modal === 'add') {
        await api('/admin/grades', { method: 'POST', body: payload })
      } else {
        await api(`/admin/grades/${selected.id}`, { method: 'PUT', body: payload })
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
      await api(`/admin/grades/${selected.id}`, { method: 'DELETE' })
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
            <RiBarChartLine className="text-brand-orange" size={24} /> Student Marks & Grades
          </h1>
          <p className="text-xs text-gray-500 mt-1">Record continuous assessments, final examination marks, and grading feedback.</p>
        </div>
        <button
          onClick={openAdd}
          className="flex items-center gap-2 rounded-xl bg-brand-orange px-4 py-2.5 text-xs font-bold text-white hover:brightness-95 transition shadow"
        >
          <RiAddLine size={16} /> Record Grade
        </button>
      </div>

      {loading && <div className="flex justify-center py-16"><div className="h-10 w-10 animate-spin rounded-full border-4 border-brand-orange border-t-transparent" /></div>}
      {error && <div className="rounded-xl bg-red-50 border border-red-200 p-4 text-xs text-red-700 font-semibold">{error}</div>}

      {!loading && (
        <div className="overflow-x-auto rounded-2xl border border-gray-200 bg-white shadow-sm">
          <table className="w-full text-left text-xs">
            <thead className="border-b border-gray-200 bg-gray-50">
              <tr>
                <th className="py-3 px-4 font-bold text-gray-500 uppercase">Student</th>
                <th className="py-3 px-4 font-bold text-gray-500 uppercase">Course</th>
                <th className="py-3 px-4 font-bold text-gray-500 uppercase">Assessment</th>
                <th className="py-3 px-4 font-bold text-gray-500 uppercase">Marks</th>
                <th className="py-3 px-4 font-bold text-gray-500 uppercase">Grade</th>
                <th className="py-3 px-4 font-bold text-gray-500 uppercase">Remarks</th>
                <th className="py-3 px-4 font-bold text-gray-500 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {grades.map((g) => (
                <tr key={g.id} className="hover:bg-gray-50 transition">
                  <td className="py-3 px-4">
                    <p className="font-bold text-brand-navy">{g.full_name}</p>
                    <p className="text-[10px] text-gray-400">{g.email}</p>
                  </td>
                  <td className="py-3 px-4 text-gray-700 font-semibold">{g.course_title}</td>
                  <td className="py-3 px-4 text-gray-600">{g.assignment}</td>
                  <td className="py-3 px-4 font-bold text-brand-navy">{g.marks} / {g.max_marks}</td>
                  <td className="py-3 px-4">
                    <span className="rounded-md bg-emerald-100 text-emerald-800 px-2 py-0.5 font-black text-xs">
                      {g.grade}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-gray-500 max-w-xs truncate">{g.remarks || '—'}</td>
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-2">
                      <button onClick={() => openEdit(g)} className="rounded-lg bg-blue-50 border border-blue-200 p-1.5 text-blue-600 hover:bg-blue-100" title="Edit">
                        <RiPencilLine size={14} />
                      </button>
                      <button onClick={() => openDelete(g)} className="rounded-lg bg-red-50 border border-red-200 p-1.5 text-red-600 hover:bg-red-100" title="Delete">
                        <RiDeleteBinLine size={14} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {grades.length === 0 && (
                <tr>
                  <td colSpan={7} className="py-12 text-center text-gray-400 font-semibold">
                    No grade entries recorded yet. Click &quot;Record Grade&quot; to assign grades.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}

      {/* Add/Edit Modal */}
      {(modal === 'add' || modal === 'edit') && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <form onSubmit={handleSave} className="relative w-full max-w-md rounded-3xl bg-white p-6 shadow-2xl space-y-4">
            <button type="button" onClick={closeModal} className="absolute right-5 top-5 text-gray-400 hover:text-gray-700">
              <RiCloseLine size={22} />
            </button>
            <h2 className="text-lg font-black text-brand-navy">{modal === 'add' ? 'Record Marks & Grade' : 'Edit Grade Entry'}</h2>

            {modal === 'add' && (
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">Student</label>
                <select
                  value={form.studentId}
                  onChange={(e) => setForm({ ...form, studentId: e.target.value })}
                  className="w-full rounded-xl border border-gray-300 py-2.5 px-3 text-xs outline-none focus:border-brand-navy"
                  required
                >
                  {students.map((s) => (
                    <option key={s.id} value={s.id}>{s.full_name} ({s.email})</option>
                  ))}
                </select>
              </div>
            )}

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">Assessment Name</label>
              <input
                type="text"
                required
                value={form.assignment}
                onChange={(e) => setForm({ ...form, assignment: e.target.value })}
                placeholder="e.g. Continuous Assessment 01"
                className="w-full rounded-xl border border-gray-300 py-2.5 px-3 text-xs outline-none focus:border-brand-navy"
              />
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">Marks</label>
                <input
                  type="number"
                  step="any"
                  required
                  value={form.marks}
                  onChange={(e) => setForm({ ...form, marks: e.target.value })}
                  className="w-full rounded-xl border border-gray-300 py-2.5 px-3 text-xs outline-none focus:border-brand-navy"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">Max Marks</label>
                <input
                  type="number"
                  step="any"
                  required
                  value={form.maxMarks}
                  onChange={(e) => setForm({ ...form, maxMarks: e.target.value })}
                  className="w-full rounded-xl border border-gray-300 py-2.5 px-3 text-xs outline-none focus:border-brand-navy"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">Letter Grade</label>
                <select
                  value={form.grade}
                  onChange={(e) => setForm({ ...form, grade: e.target.value })}
                  className="w-full rounded-xl border border-gray-300 py-2.5 px-3 text-xs outline-none focus:border-brand-navy font-bold"
                >
                  {['A+', 'A', 'A-', 'B+', 'B', 'B-', 'C+', 'C', 'C-', 'D', 'E', 'F'].map((g) => (
                    <option key={g} value={g}>{g}</option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">Remarks & Feedback</label>
              <textarea
                rows={3}
                value={form.remarks}
                onChange={(e) => setForm({ ...form, remarks: e.target.value })}
                placeholder="Feedback for the student..."
                className="w-full rounded-xl border border-gray-300 py-2.5 px-3 text-xs outline-none focus:border-brand-navy resize-none"
              />
            </div>

            {msg && <p className="text-xs font-bold text-red-600">{msg}</p>}

            <div className="flex justify-end gap-2 pt-2">
              <button type="button" onClick={closeModal} className="rounded-xl border border-gray-300 px-4 py-2 text-xs font-bold text-gray-600">
                Cancel
              </button>
              <button disabled={saving} className="rounded-xl bg-brand-orange px-5 py-2 text-xs font-bold text-white hover:brightness-95">
                {saving ? 'Saving...' : 'Save Grade'}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Delete Modal */}
      {modal === 'delete' && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-sm rounded-3xl bg-white p-6 shadow-2xl">
            <h2 className="text-base font-black text-brand-navy">Delete Grade Entry?</h2>
            <p className="mt-2 text-xs text-gray-600">
              Are you sure you want to delete the record for <strong>{selected?.assignment}</strong>?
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
