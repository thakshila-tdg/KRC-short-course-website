// Helpers for files uploaded to the server (deposit slips and learning materials)

const API_BASE = (import.meta.env.VITE_API_URL || '/api').replace(/\/api\/?$/, '')

// Files saved on the server (/uploads/...) are opened through the API address;
// links to other websites are used as they are.
export const fileHref = (url) => (url && url.startsWith('/uploads/') ? `${API_BASE}${url}` : url || '')

// True for a real file or web link (not an empty value or a demo placeholder path)
export const isDownloadable = (url) =>
  /^https?:\/\//i.test(url || '') || /^\/uploads\/[\w.-]+$/.test(url || '')

// The same limits the server enforces, so mistakes are caught before uploading
export const SLIP_RULES = { exts: ['.jpg', '.jpeg', '.png', '.pdf'], maxMb: 5, label: 'JPG, PNG or PDF' }
export const MATERIAL_RULES = {
  exts: ['.pdf', '.doc', '.docx', '.ppt', '.pptx', '.xls', '.xlsx', '.jpg', '.jpeg', '.png', '.txt', '.zip'],
  maxMb: 15,
  label: 'PDF, Word, PowerPoint, Excel, image, text or ZIP'
}

export function formatSize(bytes) {
  if (!Number.isFinite(bytes) || bytes <= 0) return 'N/A'
  if (bytes < 1024 * 1024) return `${Math.max(1, Math.round(bytes / 1024))} KB`
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
}

// Returns an error message, or '' when the file is acceptable
export function checkUpload(file, { exts, maxMb, label }) {
  const name = file.name.toLowerCase()
  if (!exts.some((e) => name.endsWith(e))) return `This file type is not allowed. Upload a ${label} file.`
  if (file.size > maxMb * 1024 * 1024) return `The file is too large. The limit is ${maxMb} MB.`
  return ''
}
