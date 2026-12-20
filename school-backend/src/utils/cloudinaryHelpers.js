import cloudinary from "../config/cloudinary.js";

/** Delete an image from Cloudinary without ever failing the request (logs instead). */
export const safeDestroy = async (publicId) => {
  if (!publicId) return;
  try {
    await cloudinary.uploader.destroy(publicId);
  } catch (err) {
    console.error("⚠️ Cloudinary destroy failed for", publicId, "-", err.message);
  }
};

/** If a DB write fails AFTER the upload succeeded, remove the orphan image. */
export const cleanupUpload = async (file) => {
  if (file?.filename) await safeDestroy(file.filename);
};
