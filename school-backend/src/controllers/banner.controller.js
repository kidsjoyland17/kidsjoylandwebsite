import Banner from '../models/Banner.model.js'
import { safeDestroy, cleanupUpload } from '../utils/cloudinaryHelpers.js'
import { HttpError } from '../utils/helpers.js'

export const getActiveBanners = async (req, res, next) => {
  try {
    const banners = await Banner.find({ isActive: true })
      .sort({ order: 1, createdAt: 1 })
      .lean()
      .select('label title highlight imageUrl order isActive')

    res.status(200).json({ success: true, banners })
  } catch (error) {
    next(error)
  }
}

// ── GET /api/admin/banners — Admin: fetch all banners ──────────────
export const getAllBanners = async (req, res, next) => {
  try {
    const banners = await Banner.find().sort({ order: 1, createdAt: 1 })
    res.status(200).json({ success: true, banners })
  } catch (error) {
    next(error)
  }
}

// ── POST /api/admin/banners — Admin: add banner ────────────────────
export const addBanner = async (req, res, next) => {
  try {
    if (!req.file) {
      throw new HttpError(400, 'Banner image is required')
    }

    const { label, title, highlight, order, isActive } = req.body

    let banner
    try {
      banner = await Banner.create({
      label,
      title: title || '',
      highlight: highlight || '',
      imageUrl: req.file.path,
      cloudinaryPublicId: req.file.filename,
      order: order ? Number(order) : 0,
      isActive: isActive !== undefined ? isActive === 'true' : true
      })
    } catch (err) {
      await cleanupUpload(req.file)   // don't leave an orphan image on Cloudinary
      throw err
    }

    res.status(201).json({ success: true, message: 'Banner added successfully', banner })
  } catch (error) {
    next(error)
  }
}

// ── PUT /api/admin/banners/:id — Admin: update banner ─────────────
export const updateBanner = async (req, res, next) => {
  try {
    const banner = await Banner.findById(req.params.id)
    if (!banner) {
      throw new HttpError(404, 'Banner not found')
    }

    const { label, title, highlight, order, isActive } = req.body

    // If new image uploaded, swap it in; the OLD image is deleted only after the save succeeds
    const oldPublicId = banner.cloudinaryPublicId
    if (req.file) {
      banner.imageUrl = req.file.path
      banner.cloudinaryPublicId = req.file.filename
    }

    if (label !== undefined) banner.label = label
    if (title !== undefined) banner.title = title
    if (highlight !== undefined) banner.highlight = highlight
    if (order !== undefined) banner.order = Number(order)
    if (isActive !== undefined) banner.isActive = isActive === 'true'

    try {
      await banner.save()
    } catch (err) {
      await cleanupUpload(req.file)
      throw err
    }
    if (req.file) await safeDestroy(oldPublicId)

    res.status(200).json({ success: true, message: 'Banner updated successfully', banner })
  } catch (error) {
    next(error)
  }
}

// ── PUT /api/admin/banners/:id/toggle — Toggle active ─────────────
export const toggleBannerActive = async (req, res, next) => {
  try {
    const banner = await Banner.findById(req.params.id)
    if (!banner) {
      throw new HttpError(404, 'Banner not found')
    }

    banner.isActive = !banner.isActive
    await banner.save()

    res.status(200).json({
      success: true,
      message: `Banner ${banner.isActive ? 'activated' : 'deactivated'}`,
      isActive: banner.isActive
    })
  } catch (error) {
    next(error)
  }
}

// ── PUT /api/admin/banners/reorder — Bulk reorder ─────────────────
export const reorderBanners = async (req, res, next) => {
  try {
    const { orders } = req.body
    if (!Array.isArray(orders)) {
      throw new HttpError(400, 'orders must be an array')
    }

    const valid = orders.filter(
      (o) => o && /^[a-f\d]{24}$/i.test(String(o.id)) && Number.isFinite(Number(o.order))
    )
    if (valid.length === 0) throw new HttpError(400, 'No valid {id, order} pairs supplied')

    await Banner.bulkWrite(
      valid.map(({ id, order }) => ({
        updateOne: { filter: { _id: id }, update: { $set: { order: Number(order) } } },
      }))
    )

    res.status(200).json({ success: true, message: 'Banners reordered successfully' })
  } catch (error) {
    next(error)
  }
}

// ── DELETE /api/admin/banners/:id ─────────────────────────────────
export const deleteBanner = async (req, res, next) => {
  try {
    const banner = await Banner.findById(req.params.id)
    if (!banner) {
      throw new HttpError(404, 'Banner not found')
    }

    await safeDestroy(banner.cloudinaryPublicId)
    await Banner.findByIdAndDelete(req.params.id)

    res.status(200).json({ success: true, message: 'Banner deleted successfully' })
  } catch (error) {
    next(error)
  }
}