import { useState, useEffect } from 'react'
import { api } from '../../lib/api'
import { useAuth } from '../../context/AuthContext'
import { canManageStaff, roleLabel } from '../../lib/permissions'
import {
  RiTeamLine, RiUserAddLine, RiPencilLine, RiKeyLine, RiDeleteBinLine,
  RiCloseLine, RiCheckLine, RiFileCopyLine, RiSearchLine, RiShieldUserFill
} from 'react-icons/ri'

const EMPTY_FORM = {
  fullName: '', email: '', phone: '', role: 'instructor',
  title: '', department: '', qualifications: '', bio: '', photoUrl: '',
  publicProfile: false, courseSlugs: []
}

const ROLE_STYLES = {
  superadmin: 'bg-purple-100 text-purple-800',
  admin: 'bg-blue-100 text-blue-800',
  instructor: 'bg-emerald-100 text-emerald-800'
}

export default function AdminStaff() {
  const { user, can } = useAuth()
  const canAssign = can('course:assign_instructors')
  const canChangeRole = can('staff:change_role')
  const creatableRoles = [
    can('staff:create_instructor') && 'instructor',
    can('staff:create_admin') && 'admin'
  ].filter(Boolean)

  const [staff, setStaff] = useState([])
  const [courses, setCourses] = useState([])
  const [filter, setFilter] = useState('all') // all | admin | instructor
  const [query, setQuery] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [modal, setModal] = useState(null) // null | 'add' | 'edit' | 'reset' | 'delete'
  const [selected, setSelected] = useState(null)
  const [form, setForm] = useState(EMPTY_FORM)
  const [courseSearch, setCourseSearch] = useState('')
  const [saving, setSaving] = useState(false)
  const [msg, setMsg] = useState('')
  const [secret, setSecret] = useState(null) // temporary password, shown once
  const [copied, setCopied] = useState(false)

  const load = () => {
    setLoading(true)
    Promise.all([
      api('/admin/staff'),
      canAssign ? api('/admin/courses') : Promise.resolve({ courses: [] })
    ])
      .then(([s, c]) => {
        setStaff(s.staff || [])
        setCourses(c.courses || [])
      })
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false))
  }

  useEffect(load, [])

  // Can the signed-in person do this action to this staff member?
  const rowCan = (row, action) =>
    row.id !== user?.id && row.role !== 'superadmin' && canManageStaff(user, action, row.role)

  const openAdd = () => {
    setForm({ ...EMPTY_FORM, role: creatableRoles[0] || 'instructor' })
    setCourseSearch('')
    setModal('add'); setMsg('')
  }

  const openEdit = (row) => {
    setSelected(row)
    setForm({
      fullName: row.full_name || '', email: row.email || '', phone: row.phone || '',
      role: row.role, title: row.title || '', department: row.department || '',
      qualifications: row.qualifications || '', bio: row.bio || '', photoUrl: row.photo_url || '',
      publicProfile: Boolean(row.public_profile),
      courseSlugs: (row.courses || []).map((c) => c.slug)
    })
    setCourseSearch('')
    setModal('edit'); setMsg('')
  }

  const closeModal = () => { setModal(null); setSelected(null); setMsg('') }

  const closeSecret = () => { setSecret(null); setCopied(false) }

  const set = (key) => (e) => setForm({ ...form, [key]: e.target.value })

  const toggleCourse = (slug) =>
    setForm((f) => ({
      ...f,
      courseSlugs: f.courseSlugs.includes(slug) ? f.courseSlugs.filter((s) => s !== slug) : [...f.courseSlugs, slug]
    }))

  const handleSave = async (e) => {
    e.preventDefault()
    setSaving(true); setMsg('')
    try {
      const body = {
        fullName: form.fullName,
        phone: form.phone,
        title: form.title,
        department: form.department,
        qualifications: form.qualifications,
        bio: form.bio,
        photoUrl: form.photoUrl,
        publicProfile: form.publicProfile
      }
      const effectiveRole = modal === 'edit' && !canChangeRole ? selected.role : form.role
      if (effectiveRole === 'instructor' && canAssign) body.courseSlugs = form.courseSlugs

      if (modal === 'add') {
        const res = await api('/admin/staff', { method: 'POST', body: { ...body, email: form.email, role: form.role } })
        setSecret({ name: res.staff.full_name, email: res.staff.email, password: res.temporaryPassword, kind: 'created' })
      } else {
        if (canChangeRole && form.role !== selected.role) body.role = form.role
        await api(`/admin/staff/${selected.id}`, { method: 'PUT', body })
      }
      closeModal()
      load()
    } catch (err) {
      setMsg(err.message)
    } finally {
      setSaving(false)
    }
  }

  const handleReset = async () => {
    setSaving(true); setMsg('')
    try {
      const res = await api(`/admin/staff/${selected.id}/reset-password`, { method: 'POST' })
      setSecret({ name: selected.full_name, email: selected.email, password: res.temporaryPassword, kind: 'reset' })
      closeModal()
      load()
    } catch (err) {
      setMsg(err.message)
    } finally {
      setSaving(false)
    }
  }

  const handleDelete = async () => {
    setSaving(true); setMsg('')
    try {
      await api(`/admin/staff/${selected.id}`, { method: 'DELETE' })
      closeModal()
      load()
    } catch (err) {
      setMsg(err.message)
    } finally {
      setSaving(false)
    }
  }

  const copyPassword = async () => {
    try {
      await navigator.clipboard.writeText(secret.password)
      setCopied(true)
    } catch {
      setCopied(false)
    }
  }

  const visible = staff.filter((s) => {
    if (filter !== 'all' && s.role !== filter) return false
    const q = query.trim().toLowerCase()
    return !q || (s.full_name || '').toLowerCase().includes(q) || (s.email || '').toLowerCase().includes(q)
  })

  const visibleCourses = courses.filter((c) => c.title.toLowerCase().includes(courseSearch.trim().toLowerCase()))
  const shownRole = modal === 'edit' && !canChangeRole ? selected?.role : form.role

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-black text-brand-navy flex items-center gap-2">
            <RiTeamLine className="text-brand-orange" size={24} /> Manage Staff
          </h1>
          <p className="text-xs text-gray-500 mt-1">
            {staff.length} staff accounts. New accounts get a temporary password that must be changed at the first sign-in.
          </p>
        </div>
        {creatableRoles.length > 0 && (
          <button onClick={openAdd} className="flex items-center gap-2 rounded-xl bg-brand-orange px-4 py-2.5 text-xs font-bold text-white hover:brightness-95 transition shadow">
            <RiUserAddLine size={16} /> Add Staff
          </button>
        )}
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="inline-flex rounded-xl bg-gray-100 p-1 text-xs font-bold">
          {[['all', 'All'], ['admin', 'Admins'], ['instructor', 'Instructors']].map(([key, label]) => (
            <button
              key={key}
              type="button"
              onClick={() => setFilter(key)}
              className={`rounded-lg px-4 py-1.5 transition ${filter === key ? 'bg-white text-brand-navy shadow-sm' : 'text-gray-500 hover:text-brand-navy'}`}
            >
              {label}
            </button>
          ))}
        </div>
        <div className="relative sm:ml-auto sm:w-64">
          <RiSearchLine className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={15} />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search name or email"
            className="w-full rounded-xl border border-gray-300 py-2 pl-9 pr-3 text-xs outline-none focus:border-brand-navy"
          />
        </div>
      </div>

      {loading && <div className="flex justify-center py-16"><div className="h-10 w-10 animate-spin rounded-full border-4 border-brand-orange border-t-transparent" /></div>}
      {error && <div className="rounded-xl bg-red-50 border border-red-200 p-4 text-xs text-red-700 font-semibold">{error}</div>}

      {!loading && !error && (
        <div className="overflow-x-auto rounded-2xl border border-gray-200 bg-white shadow-sm">
          <table className="w-full text-left text-xs">
            <thead className="border-b border-gray-200 bg-gray-50">
              <tr>
                <th className="py-3 px-4 font-bold text-gray-500 uppercase">Name</th>
                <th className="py-3 px-4 font-bold text-gray-500 uppercase">Email</th>
                <th className="py-3 px-4 font-bold text-gray-500 uppercase">Role</th>
                <th className="py-3 px-4 font-bold text-gray-500 uppercase">Courses</th>
                <th className="py-3 px-4 font-bold text-gray-500 uppercase">Status</th>
                <th className="py-3 px-4 font-bold text-gray-500 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {visible.map((s) => (
                <tr key={s.id} className="hover:bg-gray-50 transition">
                  <td className="py-3 px-4">
                    <p className="font-bold text-brand-navy">{s.full_name}</p>
                    {s.title && <p className="text-[10px] text-gray-400">{s.title}</p>}
                  </td>
                  <td className="py-3 px-4 text-gray-600">{s.email}</td>
                  <td className="py-3 px-4">
                    <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 font-bold ${ROLE_STYLES[s.role] || 'bg-gray-100 text-gray-700'}`}>
                      {s.role === 'superadmin' && <RiShieldUserFill size={11} />} {roleLabel(s.role)}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-gray-600">
                    {s.role === 'instructor'
                      ? ((s.courses || []).length > 0
                        ? <span title={s.courses.map((c) => c.title).join(', ')}>{s.courses.length} course{s.courses.length === 1 ? '' : 's'}</span>
                        : <span className="text-gray-400">None assigned</span>)
                      : <span className="text-gray-300">All</span>}
                  </td>
                  <td className="py-3 px-4">
                    {s.must_change_password
                      ? <span className="rounded-full bg-amber-100 px-2.5 py-0.5 font-bold text-amber-800">Awaiting first sign-in</span>
                      : <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 font-bold text-emerald-800">Active</span>}
                  </td>
                  <td className="py-3 px-4">
                    {s.role === 'superadmin' || s.id === user?.id ? (
                      <span className="text-[11px] font-semibold text-gray-400">{s.id === user?.id ? 'This is you' : 'Protected'}</span>
                    ) : (
                      <div className="flex items-center gap-2">
                        {rowCan(s, 'update') && (
                          <button onClick={() => openEdit(s)} className="rounded-lg bg-blue-50 border border-blue-200 p-1.5 text-blue-600 hover:bg-blue-100 transition" title="Edit">
                            <RiPencilLine size={15} />
                          </button>
                        )}
                        {rowCan(s, 'reset') && (
                          <button onClick={() => { setSelected(s); setModal('reset'); setMsg('') }} className="rounded-lg bg-amber-50 border border-amber-200 p-1.5 text-amber-600 hover:bg-amber-100 transition" title="Reset password">
                            <RiKeyLine size={15} />
                          </button>
                        )}
                        {rowCan(s, 'delete') && (
                          <button onClick={() => { setSelected(s); setModal('delete'); setMsg('') }} className="rounded-lg bg-red-50 border border-red-200 p-1.5 text-red-600 hover:bg-red-100 transition" title="Remove">
                            <RiDeleteBinLine size={15} />
                          </button>
                        )}
                        {!rowCan(s, 'update') && !rowCan(s, 'reset') && !rowCan(s, 'delete') && (
                          <span className="text-[11px] font-semibold text-gray-400">View only</span>
                        )}
                      </div>
                    )}
                  </td>
                </tr>
              ))}
              {visible.length === 0 && (
                <tr><td colSpan={6} className="py-12 text-center text-gray-400 font-semibold">No staff accounts match.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      )}

      {/* Add / Edit */}
      {(modal === 'add' || modal === 'edit') && (
        <div className="fixed inset-0 z-50 flex items-start justify-center bg-black/50 p-4 overflow-y-auto">
          <form onSubmit={handleSave} className="relative mt-8 w-full max-w-2xl rounded-3xl bg-white p-6 shadow-2xl">
            <button type="button" onClick={closeModal} className="absolute right-5 top-5 text-gray-400 hover:text-gray-700"><RiCloseLine size={22} /></button>
            <h2 className="text-lg font-black text-brand-navy mb-5">{modal === 'add' ? 'Add Staff Member' : 'Edit Staff Member'}</h2>

            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Full name *" value={form.fullName} onChange={set('fullName')} required />
              <Field label="Email (used to sign in) *" type="email" value={form.email} onChange={set('email')} required disabled={modal === 'edit'} />
              <Field label="Phone" value={form.phone} onChange={set('phone')} />

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">Role</label>
                {modal === 'add' || canChangeRole ? (
                  <select
                    value={form.role}
                    onChange={set('role')}
                    className="w-full rounded-xl border border-gray-300 py-2.5 px-3 text-xs outline-none focus:border-brand-navy"
                  >
                    {(modal === 'add' ? creatableRoles : ['instructor', 'admin']).map((r) => (
                      <option key={r} value={r}>{roleLabel(r)}</option>
                    ))}
                  </select>
                ) : (
                  <p className="rounded-xl border border-gray-200 bg-gray-50 py-2.5 px-3 text-xs font-bold text-gray-600">{roleLabel(selected?.role)}</p>
                )}
              </div>

              <Field label="Title / Position" value={form.title} onChange={set('title')} placeholder="e.g. Senior Lecturer" />
              <Field label="Department" value={form.department} onChange={set('department')} />
              <div className="sm:col-span-2">
                <Field label="Qualifications" value={form.qualifications} onChange={set('qualifications')} placeholder="e.g. PhD in Computer Science, MSc" />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-gray-700 mb-1">Short biography</label>
                <textarea
                  rows={3}
                  value={form.bio}
                  onChange={set('bio')}
                  className="w-full rounded-xl border border-gray-300 py-2.5 px-3 text-xs text-gray-800 outline-none focus:border-brand-navy resize-none"
                />
              </div>
              <Field label="Photo URL" value={form.photoUrl} onChange={set('photoUrl')} placeholder="/images/photo.jpg" />
              <label className="flex cursor-pointer items-center gap-2 self-end pb-2.5 text-xs font-semibold text-gray-700">
                <input
                  type="checkbox"
                  checked={form.publicProfile}
                  onChange={(e) => setForm({ ...form, publicProfile: e.target.checked })}
                  className="h-4 w-4 accent-orange-500"
                />
                Show on the public staff page
              </label>

              {shownRole === 'instructor' && canAssign && (
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-gray-700 mb-1">
                    Courses taught ({form.courseSlugs.length} selected)
                  </label>
                  <input
                    type="text"
                    value={courseSearch}
                    onChange={(e) => setCourseSearch(e.target.value)}
                    placeholder="Search courses"
                    className="mb-2 w-full rounded-xl border border-gray-300 py-2 px-3 text-xs outline-none focus:border-brand-navy"
                  />
                  <div className="max-h-44 space-y-1 overflow-y-auto rounded-xl border border-gray-200 p-2">
                    {visibleCourses.map((c) => (
                      <label key={c.slug} className="flex cursor-pointer items-start gap-2 rounded-lg p-1.5 hover:bg-gray-50">
                        <input
                          type="checkbox"
                          checked={form.courseSlugs.includes(c.slug)}
                          onChange={() => toggleCourse(c.slug)}
                          className="mt-0.5 h-4 w-4 accent-orange-500"
                        />
                        <span className="text-xs text-gray-700">{c.title}</span>
                      </label>
                    ))}
                    {visibleCourses.length === 0 && <p className="py-3 text-center text-xs text-gray-400">No courses match.</p>}
                  </div>
                </div>
              )}
            </div>

            {modal === 'add' && (
              <p className="mt-4 rounded-xl border border-blue-200 bg-blue-50 p-3 text-xs font-semibold text-blue-800">
                A temporary password is generated when you save. You will see it once, so pass it to the person privately.
              </p>
            )}
            {msg && <p className="mt-3 text-xs font-bold text-red-600">{msg}</p>}

            <div className="mt-5 flex justify-end gap-3">
              <button type="button" onClick={closeModal} className="rounded-xl border border-gray-300 px-5 py-2.5 text-xs font-bold text-gray-600 hover:bg-gray-50">Cancel</button>
              <button disabled={saving} className="flex items-center gap-1.5 rounded-xl bg-brand-orange px-5 py-2.5 text-xs font-bold text-white hover:brightness-95 disabled:opacity-60">
                <RiCheckLine size={15} /> {saving ? 'Saving...' : modal === 'add' ? 'Create Account' : 'Save Changes'}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Reset password confirmation */}
      {modal === 'reset' && (
        <ConfirmModal
          title="Reset password?"
          confirmLabel="Reset password"
          busy={saving}
          message={msg}
          onCancel={closeModal}
          onConfirm={handleReset}
          tone="amber"
        >
          A new temporary password will be created for <strong>{selected?.full_name}</strong>. The old password stops working,
          and they must choose a new one at the next sign-in.
        </ConfirmModal>
      )}

      {/* Delete confirmation */}
      {modal === 'delete' && (
        <ConfirmModal
          title="Remove staff member?"
          confirmLabel="Yes, remove"
          busy={saving}
          message={msg}
          onCancel={closeModal}
          onConfirm={handleDelete}
          tone="red"
        >
          <strong>{selected?.full_name}</strong> will lose access immediately and be removed from their courses. This cannot be undone.
        </ConfirmModal>
      )}

      {/* Temporary password: shown once */}
      {secret && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/60 p-4">
          <div className="w-full max-w-md rounded-3xl bg-white p-6 shadow-2xl">
            <h2 className="text-base font-black text-brand-navy">
              {secret.kind === 'created' ? 'Account created' : 'Password reset'}
            </h2>
            <p className="mt-2 text-xs text-gray-600">
              Give these sign-in details to <strong>{secret.name}</strong> privately. The password is shown <strong>only once</strong>
              and cannot be looked up later.
            </p>
            <div className="mt-4 space-y-3 rounded-xl border border-gray-200 bg-gray-50 p-4 text-xs">
              <div>
                <p className="font-semibold text-gray-500">Email (username)</p>
                <p className="font-mono font-bold text-brand-navy break-all">{secret.email}</p>
              </div>
              <div>
                <p className="font-semibold text-gray-500">Temporary password</p>
                <p className="select-all font-mono text-base font-black tracking-wider text-brand-red">{secret.password}</p>
              </div>
            </div>
            <p className="mt-3 text-[11px] font-semibold text-amber-700">
              They will be asked to choose their own password the first time they sign in.
            </p>
            <div className="mt-5 flex justify-end gap-3">
              <button onClick={copyPassword} className="flex items-center gap-1.5 rounded-xl border border-gray-300 px-4 py-2 text-xs font-bold text-gray-700 hover:bg-gray-50">
                <RiFileCopyLine size={14} /> {copied ? 'Copied' : 'Copy password'}
              </button>
              <button onClick={closeSecret} className="rounded-xl bg-brand-navy px-5 py-2 text-xs font-bold text-white hover:bg-brand-navy/90">
                I have saved it
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

function ConfirmModal({ title, children, confirmLabel, busy, message, onCancel, onConfirm, tone }) {
  const button = tone === 'red' ? 'bg-red-600 hover:bg-red-700' : 'bg-amber-500 hover:bg-amber-600'
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="w-full max-w-sm rounded-3xl bg-white p-6 shadow-2xl">
        <h2 className="text-base font-black text-brand-navy">{title}</h2>
        <p className="mt-2 text-xs text-gray-600 leading-relaxed">{children}</p>
        {message && <p className="mt-2 text-xs font-bold text-red-600">{message}</p>}
        <div className="mt-5 flex justify-end gap-3">
          <button onClick={onCancel} className="rounded-xl border border-gray-300 px-4 py-2 text-xs font-bold text-gray-600 hover:bg-gray-50">Cancel</button>
          <button onClick={onConfirm} disabled={busy} className={`rounded-xl px-4 py-2 text-xs font-bold text-white disabled:opacity-60 ${button}`}>
            {busy ? 'Please wait...' : confirmLabel}
          </button>
        </div>
      </div>
    </div>
  )
}

function Field({ label, value, onChange, placeholder, type = 'text', disabled = false, required = false }) {
  return (
    <div>
      <label className="block text-xs font-semibold text-gray-700 mb-1">{label}</label>
      <input
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        disabled={disabled}
        required={required}
        className="w-full rounded-xl border border-gray-300 py-2.5 px-3 text-xs text-gray-800 outline-none focus:border-brand-navy disabled:bg-gray-100 disabled:text-gray-500"
      />
    </div>
  )
}
