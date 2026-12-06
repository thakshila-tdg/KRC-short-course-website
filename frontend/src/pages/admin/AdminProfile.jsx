import { useState, useEffect } from 'react'
import { api } from '../../lib/api'
import { useAuth } from '../../context/AuthContext'
import { RiUserSettingsLine, RiLockPasswordLine, RiCheckLine } from 'react-icons/ri'
import { roleLabel } from '../../lib/permissions'

export default function AdminProfile() {
  const { user } = useAuth()
  const [profile, setProfile] = useState({
    fullName: '',
    email: '',
    phone: '',
    nic: '',
    preferredLanguage: 'English',
    title: '',
    department: '',
    qualifications: '',
    bio: '',
    photoUrl: '',
    publicProfile: false
  })
  const [passwords, setPasswords] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  })
  const [profileMsg, setProfileMsg] = useState({ text: '', isError: false })
  const [passwordMsg, setPasswordMsg] = useState({ text: '', isError: false })
  const [busyProfile, setBusyProfile] = useState(false)
  const [busyPassword, setBusyPassword] = useState(false)

  useEffect(() => {
    api('/admin/profile')
      .then((d) => {
        if (d?.user) {
          setProfile({
            fullName: d.user.full_name || '',
            email: d.user.email || '',
            phone: d.user.phone || '',
            nic: d.user.nic || '',
            preferredLanguage: d.user.preferred_language || 'English',
            title: d.user.title || '',
            department: d.user.department || '',
            qualifications: d.user.qualifications || '',
            bio: d.user.bio || '',
            photoUrl: d.user.photo_url || '',
            publicProfile: Boolean(d.user.public_profile)
          })
        }
      })
      .catch((err) => console.error(err))
  }, [])

  const handleUpdateProfile = async (e) => {
    e.preventDefault()
    setBusyProfile(true)
    setProfileMsg({ text: '', isError: false })
    try {
      await api('/admin/profile', {
        method: 'PUT',
        body: {
          fullName: profile.fullName,
          phone: profile.phone,
          nic: profile.nic,
          preferredLanguage: profile.preferredLanguage,
          title: profile.title,
          department: profile.department,
          qualifications: profile.qualifications,
          bio: profile.bio,
          photoUrl: profile.photoUrl,
          publicProfile: profile.publicProfile
        }
      })
      setProfileMsg({ text: 'Profile details updated successfully.', isError: false })
    } catch (e) {
      setProfileMsg({ text: e.message, isError: true })
    } finally {
      setBusyProfile(false)
    }
  }

  const handleChangePassword = async (e) => {
    e.preventDefault()
    if (passwords.newPassword !== passwords.confirmPassword) {
      setPasswordMsg({ text: 'New passwords do not match.', isError: true })
      return
    }
    setBusyPassword(true)
    setPasswordMsg({ text: '', isError: false })
    try {
      await api('/admin/profile/change-password', {
        method: 'POST',
        body: {
          currentPassword: passwords.currentPassword,
          newPassword: passwords.newPassword
        }
      })
      setPasswordMsg({ text: 'Password changed successfully.', isError: false })
      setPasswords({ currentPassword: '', newPassword: '', confirmPassword: '' })
    } catch (e) {
      setPasswordMsg({ text: e.message, isError: true })
    } finally {
      setBusyPassword(false)
    }
  }

  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h1 className="text-2xl font-black text-brand-navy flex items-center gap-2">
          <RiUserSettingsLine className="text-brand-orange" size={24} /> My Profile & Settings
        </h1>
        <p className="text-xs text-gray-500 mt-1">Manage your profile and account security. Signed in as {roleLabel(user?.role)}.</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {/* Profile Card */}
        <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
          <h2 className="text-sm font-black text-brand-navy flex items-center gap-2 mb-4">
            <RiUserSettingsLine className="text-brand-orange" size={18} /> Personal Details
          </h2>
          <form onSubmit={handleUpdateProfile} className="space-y-3.5">
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">Full Name</label>
              <input
                type="text"
                required
                value={profile.fullName}
                onChange={(e) => setProfile({ ...profile, fullName: e.target.value })}
                className="w-full rounded-xl border border-gray-300 py-2.5 px-3 text-xs outline-none focus:border-brand-navy"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">Official Email (Read-Only)</label>
              <input
                type="email"
                disabled
                value={profile.email}
                className="w-full rounded-xl border border-gray-200 bg-gray-50 py-2.5 px-3 text-xs text-gray-500 font-mono"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">Contact Phone</label>
              <input
                type="text"
                value={profile.phone}
                onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
                className="w-full rounded-xl border border-gray-300 py-2.5 px-3 text-xs outline-none focus:border-brand-navy"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">NIC Number</label>
              <input
                type="text"
                value={profile.nic}
                onChange={(e) => setProfile({ ...profile, nic: e.target.value })}
                className="w-full rounded-xl border border-gray-300 py-2.5 px-3 text-xs outline-none focus:border-brand-navy font-mono"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">Title / Position</label>
              <input
                type="text"
                value={profile.title}
                onChange={(e) => setProfile({ ...profile, title: e.target.value })}
                placeholder="e.g. Senior Lecturer"
                className="w-full rounded-xl border border-gray-300 py-2.5 px-3 text-xs outline-none focus:border-brand-navy"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">Department</label>
              <input
                type="text"
                value={profile.department}
                onChange={(e) => setProfile({ ...profile, department: e.target.value })}
                className="w-full rounded-xl border border-gray-300 py-2.5 px-3 text-xs outline-none focus:border-brand-navy"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">Qualifications</label>
              <input
                type="text"
                value={profile.qualifications}
                onChange={(e) => setProfile({ ...profile, qualifications: e.target.value })}
                placeholder="e.g. PhD in Computer Science, MSc"
                className="w-full rounded-xl border border-gray-300 py-2.5 px-3 text-xs outline-none focus:border-brand-navy"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">Short Biography</label>
              <textarea
                rows={3}
                value={profile.bio}
                onChange={(e) => setProfile({ ...profile, bio: e.target.value })}
                className="w-full rounded-xl border border-gray-300 py-2.5 px-3 text-xs outline-none focus:border-brand-navy resize-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">Photo URL</label>
              <input
                type="text"
                value={profile.photoUrl}
                onChange={(e) => setProfile({ ...profile, photoUrl: e.target.value })}
                placeholder="/images/my-photo.jpg"
                className="w-full rounded-xl border border-gray-300 py-2.5 px-3 text-xs outline-none focus:border-brand-navy"
              />
            </div>

            <label className="flex cursor-pointer items-center gap-2 text-xs font-semibold text-gray-700">
              <input
                type="checkbox"
                checked={profile.publicProfile}
                onChange={(e) => setProfile({ ...profile, publicProfile: e.target.checked })}
                className="h-4 w-4 accent-orange-500"
              />
              Show my name, title and biography on the public staff page
            </label>

            {profileMsg.text && (
              <p className={`text-xs font-semibold ${profileMsg.isError ? 'text-red-600' : 'text-emerald-600'}`}>
                {profileMsg.text}
              </p>
            )}

            <button
              disabled={busyProfile}
              className="flex items-center gap-1.5 rounded-xl bg-brand-navy px-5 py-2.5 text-xs font-bold text-white hover:bg-brand-navy/90 transition shadow"
            >
              <RiCheckLine size={16} /> {busyProfile ? 'Saving...' : 'Save Profile Details'}
            </button>
          </form>
        </div>

        {/* Change Password Card */}
        <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
          <h2 className="text-sm font-black text-brand-navy flex items-center gap-2 mb-4">
            <RiLockPasswordLine className="text-brand-orange" size={18} /> Change Password
          </h2>
          <form onSubmit={handleChangePassword} className="space-y-3.5">
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">Current Password</label>
              <input
                type="password"
                required
                value={passwords.currentPassword}
                onChange={(e) => setPasswords({ ...passwords, currentPassword: e.target.value })}
                className="w-full rounded-xl border border-gray-300 py-2.5 px-3 text-xs outline-none focus:border-brand-navy"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">New Password (min 6 characters)</label>
              <input
                type="password"
                required
                minLength={6}
                value={passwords.newPassword}
                onChange={(e) => setPasswords({ ...passwords, newPassword: e.target.value })}
                className="w-full rounded-xl border border-gray-300 py-2.5 px-3 text-xs outline-none focus:border-brand-navy"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">Confirm New Password</label>
              <input
                type="password"
                required
                value={passwords.confirmPassword}
                onChange={(e) => setPasswords({ ...passwords, confirmPassword: e.target.value })}
                className="w-full rounded-xl border border-gray-300 py-2.5 px-3 text-xs outline-none focus:border-brand-navy"
              />
            </div>

            {passwordMsg.text && (
              <p className={`text-xs font-semibold ${passwordMsg.isError ? 'text-red-600' : 'text-emerald-600'}`}>
                {passwordMsg.text}
              </p>
            )}

            <button
              disabled={busyPassword}
              className="flex items-center gap-1.5 rounded-xl bg-brand-orange px-5 py-2.5 text-xs font-bold text-white hover:brightness-95 transition shadow"
            >
              <RiCheckLine size={16} /> {busyPassword ? 'Updating...' : 'Update Password'}
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}
