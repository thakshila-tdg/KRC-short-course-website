import { Router } from 'express'
import Material from '../models/Material.js'
import { asyncHandler } from '../lib/asyncHandler.js'
import { uploadDir } from '../lib/cloudinary.js'

const router = Router()

// GET /uploads/:name - learning materials only.
// Every other file in the folder, including deposit slips uploaded by older versions, answers 404.
router.get('/:name', asyncHandler(async (req, res, next) => {
  const { name } = req.params
  if (!/^[^./\\][^/\\]*$/.test(name) || !(await Material.exists({ file_path: `/uploads/${name}` }))) return next()
  res.sendFile(name, { root: uploadDir }, (err) => {
    if (!err || res.headersSent) return
    next(err.statusCode === 404 ? undefined : err)
  })
}))

export default router
