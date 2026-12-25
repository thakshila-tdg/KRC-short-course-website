const BASE = import.meta.env.VITE_API_URL || '/api'

export async function api(path, { method = 'GET', body, token } = {}) {
  let authToken = token
  if (!authToken) {
    try {
      const auth = JSON.parse(localStorage.getItem('auth'))
      authToken = auth?.token
    } catch {
      authToken = null
    }
  }

  // A FormData body (file upload) must be sent as is: the browser adds its own Content-Type
  const isForm = typeof FormData !== 'undefined' && body instanceof FormData

  const res = await fetch(BASE + path, {
    method,
    headers: {
      ...(!isForm && { 'Content-Type': 'application/json' }),
      ...(authToken && { Authorization: `Bearer ${authToken}` }),
    },
    credentials: 'include',
    body: body ? (isForm ? body : JSON.stringify(body)) : undefined,
  })
  const data = await res.json().catch(() => null)
  if (!res.ok) {
    const err = new Error(data?.message || `Request failed (${res.status})`)
    err.status = res.status // lets pages tell "not found" (404) apart from "server unreachable"
    throw err
  }
  return data
}

