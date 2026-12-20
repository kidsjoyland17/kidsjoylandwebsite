import Gallery from '../models/Gallery.model.js'
import { safeDestroy, cleanupUpload } from '../utils/cloudinaryHelpers.js'
import { HttpError } from '../utils/helpers.js'

// ── GET /api/gallery — Public: fetch all active images ────────────
const CATEGORIES = ['sports','arts','music','dance','field-trip','classroom','events','cultural','graduation','general']

export const getActiveGallery = async (req, res, next) => {
  try {
    const category = typeof req.query.category === 'string' ? req.query.category : ''

    const filter = { isActive: true }
    if (category && category !== 'all') filter.category = category

    const images = await Gallery.find(filter)
      .sort({ order: 1, createdAt: -1 })
      .lean()
      .select('title description imageUrl category order takenAt')

    res.status(200).json({ success: true, images })
  } catch (error) {
    next(error)
  }
}

// ── GET /api/admin/gallery/all — Admin: fetch all images ──────────
export const getAllGallery = async (req, res, next) => {
  try {
    const category = typeof req.query.category === 'string' ? req.query.category : ''

    const filter = {}
    if (category && category !== 'all') filter.category = category

    const images = await Gallery.find(filter).sort({ order: 1, createdAt: -1 })

    res.status(200).json({ success: true, images })
  } catch (error) {
    next(error)
  }
}

// ── POST /api/admin/gallery — Admin: add gallery image ────────────
export const addGalleryImage = async (req, res, next) => {
  try {
    if (!req.file) {
      throw new HttpError(400, 'Gallery image is required')
    }

    const { title, description, category, order, isActive, takenAt } = req.body

    if (!title || !title.trim()) {
      await cleanupUpload(req.file)
      throw new HttpError(400, 'Title is required')
    }
    if (category && !CATEGORIES.includes(category)) {
      await cleanupUpload(req.file)
      throw new HttpError(400, 'Invalid category')
    }

    let image
    try {
      image = await Gallery.create({
      title: title.trim(),
      description: description ? description.trim() : '',
      imageUrl: req.file.path,
      cloudinaryPublicId: req.file.filename,
      category: category || 'general',
      order: order !== undefined ? Number(order) : 0,
      isActive: isActive !== undefined ? isActive === 'true' : true,
      takenAt: takenAt ? new Date(takenAt) : null,
      })
    } catch (err) {
      await cleanupUpload(req.file)
      throw err
    }

    res.status(201).json({
      success: true,
      message: 'Image added to gallery successfully',
      image,
    })
  } catch (error) {
    next(error)
  }
}

// ── PUT /api/admin/gallery/:id — Admin: update gallery image ──────
export const updateGalleryImage = async (req, res, next) => {
  try {
    const image = await Gallery.findById(req.params.id)
    if (!image) {
      throw new HttpError(404, 'Gallery image not found')
    }

    const { title, description, category, order, isActive, takenAt } = req.body

    // If a new image was uploaded, delete the old one from Cloudinary
    const oldPublicId = image.cloudinaryPublicId
    if (req.file) {
      image.imageUrl = req.file.path
      image.cloudinaryPublicId = req.file.filename
    }
    if (category !== undefined && !CATEGORIES.includes(category)) {
      await cleanupUpload(req.file)
      throw new HttpError(400, 'Invalid category')
    }

    if (title !== undefined)       image.title       = String(title).trim()
    if (description !== undefined) image.description = String(description).trim()
    if (category !== undefined)    image.category    = category
    if (order !== undefined)       image.order       = Number(order)
    if (isActive !== undefined)    image.isActive    = isActive === 'true'
    if (takenAt !== undefined)     image.takenAt     = takenAt ? new Date(takenAt) : null

    try {
      await image.save()
    } catch (err) {
      await cleanupUpload(req.file)
      throw err
    }
    if (req.file) await safeDestroy(oldPublicId)

    res.status(200).json({
      success: true,
      message: 'Gallery image updated successfully',
      image,
    })
  } catch (error) {
    next(error)
  }
}

// ── PUT /api/admin/gallery/:id/toggle — Toggle visibility ─────────
export const toggleGalleryActive = async (req, res, next) => {
  try {
    const image = await Gallery.findById(req.params.id)
    if (!image) {
      throw new HttpError(404, 'Gallery image not found')
    }

    image.isActive = !image.isActive
    await image.save()

    res.status(200).json({
      success: true,
      message: `Image ${image.isActive ? 'shown' : 'hidden'} in gallery`,
      isActive: image.isActive,
    })
  } catch (error) {
    next(error)
  }
}

// ── DELETE /api/admin/gallery/:id — Admin: delete image ───────────
export const deleteGalleryImage = async (req, res, next) => {
  try {
    const image = await Gallery.findById(req.params.id)
    if (!image) {
      throw new HttpError(404, 'Gallery image not found')
    }

    // Remove from Cloudinary first
    await safeDestroy(image.cloudinaryPublicId)
    await Gallery.findByIdAndDelete(req.params.id)

    res.status(200).json({
      success: true,
      message: 'Gallery image deleted successfully',
    })
  } catch (error) {
    next(error)
  }
}