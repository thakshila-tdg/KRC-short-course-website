import { useEffect, useState } from 'react'
import { api } from '../lib/api'

// Instructors who have a public profile in the database (GET /api/staff).
// If the request fails the list is simply empty, so the page still shows its fixed content.
export function useStaff() {
  const [state, set] = useState({ staff: [], loading: true })

  useEffect(() => {
    let off = false
    api('/staff')
      .then((d) => !off && set({ staff: d.staff || [], loading: false }))
      .catch(() => !off && set({ staff: [], loading: false }))
    return () => { off = true }
  }, [])

  return state
}
