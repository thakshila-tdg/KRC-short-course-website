import { v2 as cloudinary } from 'cloudinary'
import multer from 'multer'
import crypto from 'crypto'
import fs from 'fs'
import path from 'path'
import { contentMatches } from './fileContent.js'

export const usingCloudinary = Boolean(
  process.env.CLOUDINARY_CLOUD_NAME &&
  process.env.CLOUDINARY_API_KEY &&
  process.env.CLOUDINARY_API_SECRET
)

// Learning materials are kept in uploads/ and have a public link (see routes/uploads.js).
// Deposit slips are kept in uploads/private/ and are only sent to staff, through the API.
export const uploadDir = path.resolve('uploads')
const slipDir = path.join(uploadDir, 'private')

if (usingCloudinary) {
  cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
    secure: true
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

const extensionOf = (file) => path.extname(file.originalname).toLowerCase()
// A random name: the original name is never used, so files cannot be guessed or overwritten
const randomName = (ext) => `${Date.now()}-${crypto.randomBytes(16).toString('hex')}${ext}`

const sendToCloudinary = (buffer, options) =>
  new Promise((resolve, reject) => {
    cloudinary.uploader
      .upload_stream(options, (err, result) => (err ? reject(new Error(`Cloudinary: ${err.message}`)) : resolve(result)))
      .end(buffer)
  })

// Both functions return { ref, publicId }: the value to save in the database and the Cloudinary id
async function saveMaterial(file) {
  if (usingCloudinary) {
    const result = await sendToCloudinary(file.buffer, { folder: 'krc_ousl_portal', resource_type: 'auto' })
    return { ref: result.secure_url, publicId: result.public_id }
  }
  const name = randomName(extensionOf(file))
  await fs.promises.mkdir(uploadDir, { recursive: true })
  await fs.promises.writeFile(path.join(uploadDir, name), file.buffer, { flag: 'wx' })
  return { ref: `/uploads/${name}`, publicId: '' }
}

async function saveSlip(file) {
  const name = randomName(extensionOf(file))
  if (usingCloudinary) {
    // "authenticated" files have no public link: they need an address signed with the API secret
    const result = await sendToCloudinary(file.buffer, {
      public_id: `krc_ousl_slips/${name}`,
      resource_type: 'raw',
      type: 'authenticated'
    })
    return { ref: `slip-cloud:${result.public_id}`, publicId: result.public_id }
  }
  await fs.promises.mkdir(slipDir, { recursive: true })
  await fs.promises.writeFile(path.join(slipDir, name), file.buffer, { flag: 'wx' })
  return { ref: `slip-local:${name}`, publicId: '' }
}

// Receives one file in memory, checks its name, size and real content, and only then stores it.
// A refused file is therefore never written to the disk or sent to Cloudinary.
function makeUpload({ types, maxMb, label, save }) {
  const refusal = (message) => Object.assign(new Error(message), { status: 400 })
  const receive = multer({
    storage: multer.memoryStorage(),
    limits: { fileSize: maxMb * 1024 * 1024, files: 1 },
    fileFilter: (_req, file, cb) => {
      const allowed = types[extensionOf(file)]
      if (!allowed || !allowed.includes(file.mimetype)) {
        return cb(refusal(`This file type is not allowed. Upload a ${label} file up to ${maxMb} MB.`))
      }
      cb(null, true)
    },
  })

  const store = async (req, _res, next) => {
    try {
      if (req.file) {
        if (!contentMatches(extensionOf(req.file), req.file.buffer)) {
          throw refusal(`This file is damaged or is not a real ${extensionOf(req.file).slice(1).toUpperCase()} file. Please choose another file.`)
        }
        const { ref, publicId } = await save(req.file)
        req.file.storedRef = ref
        req.file.filename = publicId // read by routes/admin.js for Cloudinary files
        req.file.buffer = null
      }
      next()
    } catch (err) {
      next(err)
    }
  }

  return { single: (field) => [receive.single(field), store] }
}

// Deposit slips sent with an application (public form): photo, scan or PDF, up to 5 MB
export const upload = makeUpload({ types: IMAGE_AND_PDF, maxMb: 5, label: 'JPG, PNG or PDF', save: saveSlip })
// Learning materials uploaded by staff: documents, slides, sheets, images or ZIP, up to 15 MB
export const uploadMaterial = makeUpload({
  types: { ...IMAGE_AND_PDF, ...OFFICE },
  maxMb: 15,
  label: 'PDF, Word, PowerPoint, Excel, image, text or ZIP',
  save: saveMaterial,
})

// The value to save for an uploaded file: a link for a material, a private reference for a slip
export const storedFileUrl = (file) => (file && file.storedRef) || ''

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

// Delete a learning material file (best effort: the database record is removed even if the file is already gone)
export async function removeStoredFile({ file_path: filePath, cloudinary_id: publicId } = {}) {
  try {
    if (publicId && usingCloudinary) {
      for (const resource_type of ['image', 'raw', 'video']) {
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

// Used when a request is refused after its file was stored
export async function discardUpload(file) {
  const ref = storedFileUrl(file)
  if (!ref) return
  try {
    if (ref.startsWith('slip-local:')) {
      await fs.promises.unlink(path.join(slipDir, path.basename(ref.slice('slip-local:'.length))))
    } else if (ref.startsWith('slip-cloud:')) {
      await cloudinary.uploader.destroy(file.filename, { resource_type: 'raw', type: 'authenticated' })
    } else {
      await removeStoredFile({ file_path: ref, cloudinary_id: file.filename })
    }
  } catch {
    // nothing to clean up
  }
}

// A slip saved by an older version can be a link to another website (for example Cloudinary)
export const isSlipLink = (ref) => /^https?:\/\//i.test(ref || '')

// Reads a stored slip and returns its bytes, or null when this server does not have the file
export async function readSlip(ref) {
  const value = ref || ''
  if (value.startsWith('slip-cloud:')) {
    if (!usingCloudinary) return null
    const url = cloudinary.utils.private_download_url(value.slice('slip-cloud:'.length), '', {
      resource_type: 'raw',
      type: 'authenticated',
      expires_at: Math.floor(Date.now() / 1000) + 60
    })
    const response = await fetch(url, { signal: AbortSignal.timeout(20000) })
    return response.ok ? Buffer.from(await response.arrayBuffer()) : null
  }

  // Slips uploaded before private storage existed are still in uploads/
  const local = /^slip-local:([\w-]+\.\w+)$/.exec(value)
  const older = /^\/uploads\/([^./\\][^/\\]*)$/.exec(value)
  if (!local && !older) return null
  try {
    return await fs.promises.readFile(local ? path.join(slipDir, local[1]) : path.join(uploadDir, older[1]))
  } catch (err) {
    if (err.code === 'ENOENT') return null
    throw err
  }
}

export default cloudinary
