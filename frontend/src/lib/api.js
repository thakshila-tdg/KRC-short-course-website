const BASE = import.meta.env.VITE_API_URL || '/api'

function savedToken() {
  try {
    return JSON.parse(localStorage.getItem('auth'))?.token || null
  } catch {
    return null
  }
}

// Gets a private file (for example a deposit slip). Returns { blob }, or { link } for a file on another website.
export async function apiFile(path) {
  const token = savedToken()
  const res = await fetch(BASE + path, {
    headers: { ...(token && { Authorization: `Bearer ${token}` }) },
    credentials: 'include',
  })
  const isJson = (res.headers.get('content-type') || '').includes('application/json')
  const data = isJson ? await res.json().catch(() => null) : null
  if (!res.ok) throw new Error(data?.message || `The file could not be opened (${res.status})`)
  return isJson ? { link: data?.link || '' } : { blob: await res.blob() }
}

export async function api(path, { method = 'GET', body, token } = {}) {
  const authToken = token || savedToken()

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

