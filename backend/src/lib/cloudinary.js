import { v2 as cloudinary } from 'cloudinary'
import { CloudinaryStorage } from 'multer-storage-cloudinary'
import multer from 'multer'
import crypto from 'crypto'
import fs from 'fs'
import path from 'path'

export const usingCloudinary = Boolean(
  process.env.CLOUDINARY_CLOUD_NAME &&
  process.env.CLOUDINARY_API_KEY &&
  process.env.CLOUDINARY_API_SECRET
)

const uploadDir = path.resolve('uploads')
let storage

if (usingCloudinary) {
  cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
  })

  storage = new CloudinaryStorage({
    cloudinary,
    params: {
      folder: 'krc_ousl_portal',
      resource_type: 'auto',
    },
  })
} else {
  if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir, { recursive: true })
  }

  storage = multer.diskStorage({
    destination: (_req, _file, cb) => cb(null, uploadDir),
    // A random name: the original name is never used, so files cannot be guessed or overwritten
    filename: (_req, file, cb) => {
      const ext = path.extname(file.originalname).toLowerCase().replace(/[^.a-z0-9]/g, '')
      cb(null, `${Date.now()}-${crypto.randomBytes(6).toString('hex')}${ext}`)
    },
  })
}

// Allowed files: extension -> the MIME types a browser sends for it. Both must match.
const IMAGE_AND_PDF = {
  '.jpg': ['image/jpeg'],
  '.jpeg': ['image/jpeg'],
  '.png': ['image/png'],
  '.pdf': ['application/pdf'],
}
const OFFICE = {
  '.doc': ['application/msword'],
  '.docx': ['application/vnd.openxmlformats-officedocument.wordprocessingml.document'],
  '.ppt': ['application/vnd.ms-powerpoint'],
  '.pptx': ['application/vnd.openxmlformats-officedocument.presentationml.presentation'],
  '.xls': ['application/vnd.ms-excel'],
  '.xlsx': ['application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'],
  '.txt': ['text/plain'],
  '.zip': ['application/zip', 'application/x-zip-compressed'],
}

function makeUpload({ types, maxMb, label }) {
  return multer({
    storage,
    limits: { fileSize: maxMb * 1024 * 1024, files: 1 },
    fileFilter: (_req, file, cb) => {
      const ext = path.extname(file.originalname).toLowerCase()
      if (!types[ext] || !types[ext].includes(file.mimetype)) {
        const err = new Error(`This file type is not allowed. Upload a ${label} file up to ${maxMb} MB.`)
        err.status = 400
        return cb(err)
      }
      cb(null, true)
    },
  })
}

// Deposit slips sent with an application (public form): photo, scan or PDF, up to 5 MB
export const upload = makeUpload({ types: IMAGE_AND_PDF, maxMb: 5, label: 'JPG, PNG or PDF' })
// Learning materials uploaded by staff: documents, slides, sheets, images or ZIP, up to 15 MB
export const uploadMaterial = makeUpload({
  types: { ...IMAGE_AND_PDF, ...OFFICE },
  maxMb: 15,
  label: 'PDF, Word, PowerPoint, Excel, image, text or ZIP',
})

// The address to save for an uploaded file: a Cloudinary link, or /uploads/<name> when stored on disk
export const storedFileUrl = (file) => {
  if (!file) return ''
  return file.path && /^https?:\/\//i.test(file.path) ? file.path : `/uploads/${file.filename}`
}

// Only web links or files on this server may be saved from a text field (blocks "javascript:" links)
export const safeFileUrl = (value) => {
  const v = typeof value === 'string' ? value.trim() : ''
  if (/^https?:\/\/\S+$/i.test(v)) return v
  if (/^\/(?!\/)[\w./-]+$/.test(v) && !v.includes('..')) return v
  return ''
}

export function formatFileSize(bytes) {
  if (!Number.isFinite(bytes) || bytes <= 0) return 'N/A'
  if (bytes < 1024 * 1024) return `${Math.max(1, Math.round(bytes / 1024))} KB`
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
}

// Delete an uploaded file (best effort: the database record is removed even if the file is already gone)
export async function removeStoredFile({ file_path: filePath, cloudinary_id: publicId } = {}) {
  try {
    if (publicId && usingCloudinary) {
      for (const resource_type of ['image', 'raw']) {
        const result = await cloudinary.uploader.destroy(publicId, { resource_type })
        if (result && result.result === 'ok') break
      }
    } else if (/^\/uploads\/[\w.-]+$/.test(filePath || '')) {
      await fs.promises.unlink(path.join(uploadDir, path.basename(filePath)))
    }
  } catch {
    // nothing to clean up
  }
}

// Used when a request is refused after multer already saved its file
export const discardUpload = (file) =>
  file
    ? removeStoredFile({ file_path: storedFileUrl(file), cloudinary_id: usingCloudinary ? file.filename : '' })
    : Promise.resolve()

export default cloudinary
