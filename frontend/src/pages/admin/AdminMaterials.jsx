import { useState, useEffect } from 'react'
import { api } from '../../lib/api'
import { MATERIAL_RULES, checkUpload, formatSize, fileHref, isDownloadable } from '../../lib/files'
import {
  RiFileTextLine, RiAddLine, RiPencilLine, RiDeleteBinLine,
  RiCloseLine, RiCheckLine, RiDownload2Line
} from 'react-icons/ri'

export default function AdminMaterials() {
  const [materials, setMaterials] = useState([])
  const [courses, setCourses] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [modal, setModal] = useState(null) // null | 'add' | 'edit' | 'delete'
  const [selected, setSelected] = useState(null)
  const [form, setForm] = useState({ courseTitleOrSlug: '', name: '', size: '2.5 MB', filePath: '' })
  const [saving, setSaving] = useState(false)
  const [msg, setMsg] = useState('')
  const [file, setFile] = useState(null) // the file chosen in the form (optional)
  const [fileError, setFileError] = useState('')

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
      size: '2.5 MB',
      filePath: ''
    })
    setModal('add')
    setMsg('')
    setFile(null)
    setFileError('')
  }

  const openEdit = (m) => {
    setSelected(m)
    setForm({
      courseTitleOrSlug: m.course_title,
      name: m.name,
      size: m.size || '2.5 MB',
      filePath: m.file_path || ''
    })
    setModal('edit')
    setMsg('')
    setFile(null)
    setFileError('')
  }

  const openDelete = (m) => {
    setSelected(m)
    setModal('delete')
    setMsg('')
  }

  const closeModal = () => {
    setModal(null)
    setSelected(null)
  }

  const handleFileChange = (e) => {
    const chosen = e.target.files && e.target.files[0]
    setFileError('')
    if (!chosen) {
      setFile(null)
      return
    }
    const problem = checkUpload(chosen, MATERIAL_RULES)
    if (problem) {
      setFile(null)
      setFileError(problem)
      e.target.value = ''
      return
    }
    setFile(chosen)
    setForm((f) => ({ ...f, size: formatSize(chosen.size) }))
  }

  const handleSave = async (e) => {
    e.preventDefault()
    setSaving(true)
    setMsg('')
    try {
      // A chosen file is sent as a form; without a file the fields go as plain JSON (link only)
      let body = form
      if (file) {
        body = new FormData()
        Object.entries(form).forEach(([key, value]) => body.append(key, value ?? ''))
        body.append('file', file)
      }
      if (modal === 'add') {
        await api('/admin/materials', { method: 'POST', body })
      } else {
        await api(`/admin/materials/${selected.id}`, { method: 'PUT', body })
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
          <p className="text-xs text-gray-500 mt-1">Upload and manage lecture notes, handouts, and laboratory guides.</p>
        </div>
        <button
          onClick={openAdd}
          className="flex items-center gap-2 rounded-xl bg-brand-orange px-4 py-2.5 text-xs font-bold text-white hover:brightness-95 transition shadow"
        >
          <RiAddLine size={16} /> Add Material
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
                    {isDownloadable(m.file_path) ? (
                      <a
                        href={fileHref(m.file_path)}
                        target="_blank"
                        rel="noreferrer"
                        className="text-[10px] font-semibold text-blue-600 hover:underline"
                      >
                        Open file
                      </a>
                    ) : (
                      <p className="text-[10px] text-gray-400 font-mono">{m.file_path || 'Direct link/file'}</p>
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

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">Document / Material Name</label>
              <input
                type="text"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="e.g. Unit 3: Neural Networks Lecture Slides.pdf"
                className="w-full rounded-xl border border-gray-300 py-2.5 px-3 text-xs outline-none focus:border-brand-navy"
              />
            </div>

            <div>
              <label htmlFor="materialFile" className="block text-xs font-semibold text-gray-700 mb-1">
                Upload a file (PDF, Word, PowerPoint, Excel, image, text or ZIP, up to 15 MB)
              </label>
              <input
                id="materialFile"
                type="file"
                accept={MATERIAL_RULES.exts.join(',')}
                onChange={handleFileChange}
                className="block w-full text-xs text-gray-600 file:mr-3 file:rounded-lg file:border-0 file:bg-brand-navy file:px-3 file:py-2 file:text-xs file:font-bold file:text-white"
              />
              {fileError && <p className="mt-1 text-xs font-semibold text-red-600">{fileError}</p>}
              {file && !fileError && (
                <p className="mt-1 text-xs text-gray-500">Selected: {file.name} ({formatSize(file.size)})</p>
              )}
              {modal === 'edit' && selected && isDownloadable(selected.file_path) && !file && (
                <p className="mt-1 text-xs text-gray-500">
                  Current file:{' '}
                  <a href={fileHref(selected.file_path)} target="_blank" rel="noreferrer" className="font-semibold text-blue-600 hover:underline">
                    open it
                  </a>
                  . Choose a new file to replace it.
                </p>
              )}
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">File Size (filled in automatically for uploads)</label>
              <input
                type="text"
                value={form.size}
                onChange={(e) => setForm({ ...form, size: e.target.value })}
                placeholder="e.g. 3.4 MB"
                className="w-full rounded-xl border border-gray-300 py-2.5 px-3 text-xs outline-none focus:border-brand-navy"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">Or a download link (used only when no file is uploaded)</label>
              <input
                type="text"
                value={form.filePath}
                onChange={(e) => setForm({ ...form, filePath: e.target.value })}
                placeholder="e.g. /docs/materials/slides-03.pdf or https://..."
                className="w-full rounded-xl border border-gray-300 py-2.5 px-3 text-xs outline-none focus:border-brand-navy"
              />
            </div>

            {msg && <p className="text-xs font-bold text-red-600">{msg}</p>}

            <div className="flex justify-end gap-2 pt-2">
              <button type="button" onClick={closeModal} className="rounded-xl border border-gray-300 px-4 py-2 text-xs font-bold text-gray-600">
                Cancel
              </button>
              <button disabled={saving} className="rounded-xl bg-brand-orange px-5 py-2 text-xs font-bold text-white hover:brightness-95">
                {saving ? 'Saving...' : 'Save Material'}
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
