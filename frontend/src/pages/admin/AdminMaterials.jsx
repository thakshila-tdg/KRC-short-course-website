import { useState, useEffect } from 'react'
import { api } from '../../lib/api'
import {
  RiFileTextLine, RiAddLine, RiPencilLine, RiDeleteBinLine,
  RiCloseLine, RiUploadCloud2Line, RiExternalLinkLine
} from 'react-icons/ri'

export default function AdminMaterials() {
  const [materials, setMaterials] = useState([])
  const [courses, setCourses] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [modal, setModal] = useState(null) // null | 'add' | 'edit' | 'delete'
  const [selected, setSelected] = useState(null)
  const [form, setForm] = useState({ courseTitleOrSlug: '', name: '', size: '', filePath: '' })
  const [file, setFile] = useState(null)
  const [saving, setSaving] = useState(false)
  const [msg, setMsg] = useState('')

  const loadData = () => {
    setLoading(true)
    Promise.all([api('/admin/materials'), api('/admin/courses')])
      .then(([mRes, cRes]) => {
        setMaterials(mRes.materials || [])
        setCourses(cRes.courses || [])
      })
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false))
  }

  useEffect(loadData, [])

  const openAdd = () => {
    setForm({
      courseTitleOrSlug: courses[0]?.title || 'Marketing Analytics',
      name: '',
      size: '',
      filePath: ''
    })
    setFile(null)
    setModal('add')
    setMsg('')
  }

  const openEdit = (m) => {
    setSelected(m)
    setForm({
      courseTitleOrSlug: m.course_title,
      name: m.name,
      size: m.size || '',
      filePath: m.file_path || ''
    })
    setFile(null)
    setModal('edit')
    setMsg('')
  }

  const openDelete = (m) => {
    setSelected(m)
    setModal('delete')
    setMsg('')
  }

  const closeModal = () => {
    setModal(null)
    setSelected(null)
    setFile(null)
  }

  const handleFileChange = (e) => {
    const picked = e.target.files?.[0]
    if (!picked) return
    setFile(picked)
    const sizeMb = (picked.size / (1024 * 1024)).toFixed(2)
    setForm((prev) => ({
      ...prev,
      name: prev.name || picked.name,
      size: `${sizeMb} MB`
    }))
  }

  const handleSave = async (e) => {
    e.preventDefault()
    setSaving(true)
    setMsg('')
    try {
      const baseUrl = import.meta.env.VITE_API_URL || '/api'
      const token = localStorage.getItem('token')

      if (modal === 'add') {
        const payload = new FormData()
        payload.append('courseTitleOrSlug', form.courseTitleOrSlug)
        payload.append('name', form.name)
        payload.append('size', form.size || '1.0 MB')
        if (form.filePath) payload.append('filePath', form.filePath)
        if (file) payload.append('file', file)

        const res = await fetch(`${baseUrl}/admin/materials`, {
          method: 'POST',
          headers: token ? { Authorization: `Bearer ${token}` } : {},
          credentials: 'include',
          body: payload
        })
        const data = await res.json()
        if (!res.ok || !data.success) throw new Error(data.message || 'Upload failed')
      } else {
        await api(`/admin/materials/${selected.id}`, { method: 'PUT', body: form })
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
      await api(`/admin/materials/${selected.id}`, { method: 'DELETE' })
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
            <RiFileTextLine className="text-brand-orange" size={24} /> Learning Materials
          </h1>
          <p className="text-xs text-gray-500 mt-1">Upload cloud-hosted lecture notes, handouts, and laboratory guides.</p>
        </div>
        <button
          onClick={openAdd}
          className="flex items-center gap-2 rounded-xl bg-brand-orange px-4 py-2.5 text-xs font-bold text-white hover:brightness-95 transition shadow"
        >
          <RiAddLine size={16} /> Upload Material
        </button>
      </div>

      {loading && <div className="flex justify-center py-16"><div className="h-10 w-10 animate-spin rounded-full border-4 border-brand-orange border-t-transparent" /></div>}
      {error && <div className="rounded-xl bg-red-50 border border-red-200 p-4 text-xs text-red-700 font-semibold">{error}</div>}

      {!loading && (
        <div className="overflow-x-auto rounded-2xl border border-gray-200 bg-white shadow-sm">
          <table className="w-full text-left text-xs">
            <thead className="border-b border-gray-200 bg-gray-50">
              <tr>
                <th className="py-3 px-4 font-bold text-gray-500 uppercase">Document Name</th>
                <th className="py-3 px-4 font-bold text-gray-500 uppercase">Course</th>
                <th className="py-3 px-4 font-bold text-gray-500 uppercase">Size</th>
                <th className="py-3 px-4 font-bold text-gray-500 uppercase">Uploaded</th>
                <th className="py-3 px-4 font-bold text-gray-500 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {materials.map((m) => (
                <tr key={m.id} className="hover:bg-gray-50 transition">
                  <td className="py-3 px-4">
                    <p className="font-bold text-brand-navy">{m.name}</p>
                    {m.file_path && (
                      <a
                        href={m.file_path}
                        target="_blank"
                        rel="noreferrer"
                        className="mt-0.5 inline-flex items-center gap-1 text-[11px] font-semibold text-blue-600 hover:underline"
                      >
                        Open Hosted File <RiExternalLinkLine size={12} />
                      </a>
                    )}
                  </td>
                  <td className="py-3 px-4 text-gray-600 font-semibold">{m.course_title}</td>
                  <td className="py-3 px-4 text-gray-500">{m.size}</td>
                  <td className="py-3 px-4 text-gray-400">{new Date(m.created_at).toLocaleDateString()}</td>
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-2">
                      <button onClick={() => openEdit(m)} className="rounded-lg bg-blue-50 border border-blue-200 p-1.5 text-blue-600 hover:bg-blue-100" title="Edit">
                        <RiPencilLine size={15} />
                      </button>
                      <button onClick={() => openDelete(m)} className="rounded-lg bg-red-50 border border-red-200 p-1.5 text-red-600 hover:bg-red-100" title="Delete">
                        <RiDeleteBinLine size={15} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {materials.length === 0 && (
                <tr>
                  <td colSpan={5} className="py-12 text-center text-gray-400 font-semibold">
                    No materials uploaded yet.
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
            <h2 className="text-lg font-black text-brand-navy">{modal === 'add' ? 'Upload Learning Material' : 'Edit Material'}</h2>

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">Target Course</label>
              <select
                value={form.courseTitleOrSlug}
                onChange={(e) => setForm({ ...form, courseTitleOrSlug: e.target.value })}
                className="w-full rounded-xl border border-gray-300 py-2.5 px-3 text-xs outline-none focus:border-brand-navy"
                required
              >
                {courses.map((c) => (
                  <option key={c.slug} value={c.title}>{c.title}</option>
                ))}
              </select>
            </div>

            {modal === 'add' && (
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">Select Study Material File (PDF, ZIP, MP4, DOCX)</label>
                <label className="flex items-center justify-center gap-2 rounded-xl border border-dashed border-brand-navy/40 bg-brand-mist/30 p-3 text-xs font-semibold text-brand-navy cursor-pointer hover:bg-brand-mist/60">
                  <RiUploadCloud2Line size={18} className="text-brand-orange" />
                  <span>{file ? file.name : 'Choose File to Upload to Cloud...'}</span>
                  <input type="file" onChange={handleFileChange} className="hidden" />
                </label>
              </div>
            )}

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">Document / Material Title</label>
              <input
                type="text"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="e.g. Unit 3: Neural Networks Lecture Slides.pdf"
                className="w-full rounded-xl border border-gray-300 py-2.5 px-3 text-xs outline-none focus:border-brand-navy"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">File Size</label>
                <input
                  type="text"
                  value={form.size}
                  onChange={(e) => setForm({ ...form, size: e.target.value })}
                  placeholder="e.g. 3.4 MB"
                  className="w-full rounded-xl border border-gray-300 py-2.5 px-3 text-xs outline-none focus:border-brand-navy"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">External URL (Optional)</label>
                <input
                  type="text"
                  value={form.filePath}
                  onChange={(e) => setForm({ ...form, filePath: e.target.value })}
                  placeholder="https://..."
                  className="w-full rounded-xl border border-gray-300 py-2.5 px-3 text-xs outline-none focus:border-brand-navy"
                />
              </div>
            </div>

            {msg && <p className="text-xs font-bold text-red-600">{msg}</p>}

            <div className="flex justify-end gap-2 pt-2">
              <button type="button" onClick={closeModal} className="rounded-xl border border-gray-300 px-4 py-2 text-xs font-bold text-gray-600">
                Cancel
              </button>
              <button disabled={saving} className="rounded-xl bg-brand-orange px-5 py-2 text-xs font-bold text-white hover:brightness-95">
                {saving ? 'Uploading...' : 'Save Material'}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Delete Modal */}
      {modal === 'delete' && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-sm rounded-3xl bg-white p-6 shadow-2xl">
            <h2 className="text-base font-black text-brand-navy">Delete Material?</h2>
            <p className="mt-2 text-xs text-gray-600">
              Are you sure you want to remove <strong>{selected?.name}</strong>?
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
