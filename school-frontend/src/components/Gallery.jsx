import { useState, useEffect, useCallback } from 'react'
import {
  MdSportsScore,
  MdPalette,
  MdMusicNote,
  MdDirectionsRun,
  MdDirectionsBus,
  MdMenuBook,
  MdCelebration,
  MdPublic,
  MdSchool,
  MdPhotoCamera,
  MdClose,
  MdChevronLeft,
  MdChevronRight,
  MdGridView,
  MdBrokenImage,
  MdZoomIn,
} from 'react-icons/md'
import api from '@/lib/api'
import { optimizeImage, buildSrcSet } from '@/lib/cloudinary'

// ─── Theme (same palette as Hero / Navbar / About) ───────────────
const NAVY   = '#1F2A44'
const INK    = '#2B2A4C'
const GREEN  = '#3DBE6B'
const ORANGE = '#E8571F'
const DESK   = '#FFD84A'
const FONT   = "'Fredoka', 'Baloo 2', 'Comic Sans MS', system-ui, sans-serif"

// Card colours, like the Edukids cards (orange / green / blue / yellow)
const CARD_COLORS = [
  { bg: '#F28C28', fg: '#fff' },
  { bg: '#3DBE6B', fg: '#fff' },
  { bg: '#3F8EFC', fg: '#fff' },
  { bg: '#FFD84A', fg: INK },
]
// Photo frame shapes (arch, soft, leaf, leaf mirrored)
const SHAPES = [
  '999px 999px 0 0',
  '30px 30px 0 0',
  '130px 30px 0 0',
  '30px 130px 0 0',
]
// Category tile colours
const TILE_COLORS = [
  { bg: '#F28C28', fg: '#fff' },
  { bg: '#3DBE6B', fg: '#fff' },
  { bg: '#3F8EFC', fg: '#fff' },
  { bg: '#FFD84A', fg: INK },
  { bg: '#FF7F9C', fg: '#fff' },
  { bg: '#9B5DE5', fg: '#fff' },
]

// ─── Category config ────────────────────────────────────────────
const CATEGORIES = [
  { key: 'all',        label: 'All Photos',   Icon: MdGridView },
  { key: 'sports',     label: 'Sports',       Icon: MdSportsScore },
  { key: 'arts',       label: 'Arts',         Icon: MdPalette },
  { key: 'music',      label: 'Music',        Icon: MdMusicNote },
  { key: 'dance',      label: 'Dance',        Icon: MdDirectionsRun },
  { key: 'field-trip', label: 'Field Trips',  Icon: MdDirectionsBus },
  { key: 'classroom',  label: 'Classroom',    Icon: MdMenuBook },
  { key: 'events',     label: 'Events',       Icon: MdCelebration },
  { key: 'cultural',   label: 'Cultural',     Icon: MdPublic },
  { key: 'graduation', label: 'Graduation',   Icon: MdSchool },
  { key: 'general',    label: 'General',      Icon: MdPhotoCamera },
]

// ─── Skeleton card ───────────────────────────────────────────────
function SkeletonCard() {
  return (
    <div className="g-skel">
      <div className="skeleton-shimmer" />
    </div>
  )
}

// ─── Image card ──────────────────────────────────────────────────
function GalleryCard({ image, index, onClick }) {
  const [loaded, setLoaded] = useState(false)
  const [error, setError]   = useState(false)
  const color = CARD_COLORS[index % CARD_COLORS.length]
  const shape = SHAPES[index % SHAPES.length]
  const cat   = CATEGORIES.find(c => c.key === image.category)

  return (
    <div
      className="g-card"
      style={{
        '--bg': color.bg,
        '--fg': color.fg,
        '--shape': shape,
        animationDelay: `${(index % 12) * 50}ms`,
      }}
      onClick={() => onClick(image)}
    >
      {/* doodle squiggle like the Edukids cards */}
      <svg className="g-squiggle" viewBox="0 0 120 60" aria-hidden="true">
        <path d="M4 40 C20 4 40 4 44 30 C48 56 70 56 76 24 C80 6 100 10 116 30"
          fill="none" stroke={color.fg} strokeOpacity="0.55" strokeWidth="3" strokeLinecap="round" />
      </svg>

      <div className="g-text">
        <span className="g-chip">
          {cat ? <cat.Icon size={13} /> : <MdPhotoCamera size={13} />}
          {cat?.label || image.category}
        </span>
        <h3 className="g-title">{image.title}</h3>
      </div>

      <div className="g-photo">
        {!loaded && !error && <div className="card-placeholder"><div className="skeleton-shimmer" /></div>}
        {error ? (
          <div className="card-error">
            <MdBrokenImage size={28} />
            <span>Image unavailable</span>
          </div>
        ) : (
          <img
            src={optimizeImage(image.imageUrl, { width: 400, height: 300 })}
            srcSet={buildSrcSet(image.imageUrl, [240, 400, 600])}
            sizes="(max-width: 640px) 45vw, (max-width: 1024px) 45vw, 30vw"
            alt={image.title}
            width={400}
            height={300}
            loading={index < 6 ? 'eager' : 'lazy'}
            decoding="async"
            className={`card-img ${loaded ? 'visible' : ''}`}
            onLoad={() => setLoaded(true)}
            onError={() => { setError(true); setLoaded(true) }}
          />
        )}
        {image.takenAt && (
          <span className="g-date">
            {new Date(image.takenAt).toLocaleDateString('en-IN', {
              day: '2-digit', month: 'short', year: 'numeric',
            })}
          </span>
        )}
      </div>

      <span className="g-zoom" aria-hidden="true"><MdZoomIn size={22} /></span>
    </div>
  )
}

// ─── Lightbox ────────────────────────────────────────────────────
function Lightbox({ images, currentIndex, onClose, onPrev, onNext }) {
  const img = images[currentIndex]

  useEffect(() => {
    const handler = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowLeft')  onPrev()
      if (e.key === 'ArrowRight') onNext()
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [onClose, onPrev, onNext])

  if (!img) return null

  return (
    <div className="lightbox-backdrop" onClick={onClose}>
      {/* Nav — left */}
      <button
        className="lb-nav lb-prev"
        onClick={e => { e.stopPropagation(); onPrev() }}
        disabled={currentIndex === 0}
        aria-label="Previous photo"
      >
        <MdChevronLeft size={28} />
      </button>

      {/* Card */}
      <div className="lb-card" onClick={e => e.stopPropagation()}>
        <button className="lb-close" onClick={onClose} aria-label="Close"><MdClose size={20} /></button>
        <div className="lb-img-wrap">
          <img
            src={optimizeImage(img.imageUrl, { width: 1200 })}
            alt={img.title}
            className="lb-img"
            loading="eager"
            decoding="async"
          />
        </div>
        <div className="lb-info">
          <div className="lb-badge">
            {(() => {
              const cat = CATEGORIES.find(c => c.key === img.category)
              return cat ? <><cat.Icon size={14} /> {cat.label}</> : img.category
            })()}
          </div>
          <h2 className="lb-title">{img.title}</h2>
          {img.description && <p className="lb-desc">{img.description}</p>}
          {img.takenAt && (
            <p className="lb-date">
              {new Date(img.takenAt).toLocaleDateString('en-IN', {
                day: '2-digit', month: 'long', year: 'numeric',
              })}
            </p>
          )}
          <p className="lb-counter">{currentIndex + 1} / {images.length}</p>
        </div>
      </div>

      {/* Nav — right */}
      <button
        className="lb-nav lb-next"
        onClick={e => { e.stopPropagation(); onNext() }}
        disabled={currentIndex === images.length - 1}
        aria-label="Next photo"
      >
        <MdChevronRight size={28} />
      </button>
    </div>
  )
}

// ─── Main Gallery component ──────────────────────────────────────
export default function Gallery() {
  const [images,   setImages]   = useState([])
  const [loading,  setLoading]  = useState(true)
  const [activeCategory, setActiveCategory] = useState('all')
  const [lightboxIdx, setLightboxIdx] = useState(null)

  useEffect(() => {
    const fetchGallery = async () => {
      try {
        setLoading(true)
        const params = activeCategory !== 'all' ? { category: activeCategory } : {}
        const { data } = await api.get('/gallery', { params })
        setImages(data.images || [])
      } catch (err) {
        console.error('Failed to load gallery', err)
      } finally {
        setLoading(false)
      }
    }
    fetchGallery()
  }, [activeCategory])

  const openLightbox  = useCallback((img) => {
    const idx = images.findIndex(i => i._id === img._id)
    setLightboxIdx(idx)
  }, [images])

  const closeLightbox = useCallback(() => setLightboxIdx(null), [])
  const prevImage     = useCallback(() => setLightboxIdx(i => Math.max(0, i - 1)), [])
  const nextImage     = useCallback(() => setLightboxIdx(i => Math.min(images.length - 1, i + 1)), [images.length])

  return (
    <section id="gallery" className="gallery-section">

      {/* background doodles */}
      <svg className="g-doodle g-bob" aria-hidden="true" viewBox="-20 -20 40 40" style={{ left: '3%', top: '70px', width: 34 }}>
        <polygon points="0,-16 4,-5 16,-5 6,2 10,14 0,7 -10,14 -6,2 -16,-5 -4,-5" fill="none" stroke={ORANGE} strokeWidth="2.5" strokeLinejoin="round" />
      </svg>
      <svg className="g-doodle g-bob" aria-hidden="true" viewBox="-6 -26 72 58" style={{ right: '4%', top: '90px', width: 56, animationDelay: '-1.2s' }}>
        <path d="M0 0 L60 -20 L24 26 Z M24 26 L26 6 L60 -20" fill="#fff" stroke={INK} strokeWidth="3" strokeLinejoin="round" />
      </svg>

      <div className="g-inner">

        {/* ── Header ───────────────────────────────────────────── */}
        <div className="gallery-header">
          <div className="gallery-head-left">
            <div className="gallery-eyebrow">
              <MdPhotoCamera size={16} />
              <span>Our Gallery</span>
            </div>
            <h2 className="gallery-heading">
              Life at{' '}
              <span className="g-hl">
                Our School
                <svg viewBox="0 0 260 14" preserveAspectRatio="none" aria-hidden="true">
                  <path d="M2 8 Q40 2 70 8 T140 7 T200 8 T258 5" fill="none" stroke={ORANGE} strokeWidth="4" strokeLinecap="round" />
                </svg>
              </span>
            </h2>
          </div>
          <div className="gallery-head-right">
            <p className="gallery-subtext">
              Glimpses of vibrant campus life — celebrations, achievements,
              and everyday moments of learning and joy.
            </p>
            <a href="#contact" className="g-cta">Join Our Family</a>
          </div>
        </div>

        {/* ── Category tiles ───────────────────────────────────── */}
        <div className="filter-bar" role="tablist" aria-label="Gallery categories">
          {CATEGORIES.map(({ key, label, Icon }, i) => {
            const c = TILE_COLORS[i % TILE_COLORS.length]
            const active = activeCategory === key
            return (
              <button
                key={key}
                role="tab"
                aria-selected={active}
                onClick={() => setActiveCategory(key)}
                className={`filter-tile ${active ? 'active' : ''}`}
              >
                <span className="tile-circle" style={{ background: c.bg, color: c.fg }}>
                  <Icon size={28} />
                </span>
                <span className="tile-label">{label}</span>
              </button>
            )
          })}
        </div>

        {/* ── Grid ─────────────────────────────────────────────── */}
        <div className="gallery-container">
          {loading ? (
            <div className="gallery-grid">
              {Array.from({ length: 6 }).map((_, i) => <SkeletonCard key={i} />)}
            </div>
          ) : images.length === 0 ? (
            <div className="gallery-empty">
              <MdPhotoCamera size={44} />
              <p>No photos in this category yet.</p>
            </div>
          ) : (
            <div className="gallery-grid">
              {images.map((img, i) => (
                <GalleryCard
                  key={img._id}
                  image={img}
                  index={i}
                  onClick={openLightbox}
                />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* ── Lightbox ─────────────────────────────────────────── */}
      {lightboxIdx !== null && (
        <Lightbox
          images={images}
          currentIndex={lightboxIdx}
          onClose={closeLightbox}
          onPrev={prevImage}
          onNext={nextImage}
        />
      )}

      {/* ── Styles ───────────────────────────────────────────── */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fredoka:wght@400;500;600;700&display=swap');

        /* ── Section ─────────────────────────────────── */
        .gallery-section {
          position: relative; overflow: hidden;
          padding: clamp(64px, 8vw, 100px) clamp(16px, 4vw, 40px) clamp(56px, 7vw, 90px);
          background-color: #FFFBEF;
          background-image: radial-gradient(rgba(43,42,76,0.09) 1.5px, transparent 1.5px);
          background-size: 26px 26px;
          font-family: ${FONT};
        }
        .g-inner { position: relative; z-index: 2; max-width: 1200px; margin: 0 auto; }
        .g-doodle { position: absolute; pointer-events: none; z-index: 1; }
        .g-bob { animation: g-bob 3.4s ease-in-out infinite; }
        @keyframes g-bob { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-8px); } }

        /* ── Header ──────────────────────────────────── */
        .gallery-header {
          display: flex; align-items: flex-end; justify-content: space-between;
          gap: 32px; flex-wrap: wrap; margin-bottom: 44px;
        }
        .gallery-head-left { flex: 1 1 380px; }
        .gallery-head-right {
          flex: 1 1 300px; max-width: 420px;
          display: flex; flex-direction: column; align-items: flex-start; gap: 18px;
        }
        .gallery-eyebrow {
          display: inline-flex; align-items: center; gap: 7px;
          background: ${ORANGE}; color: #fff;
          border: 2.5px solid ${INK}; border-radius: 30px; padding: 5px 18px;
          font-size: 14px; font-weight: 600; letter-spacing: 0.5px;
          transform: rotate(-2deg); margin-bottom: 18px; box-shadow: 0 3px 0 ${INK};
        }
        .gallery-heading {
          font-family: ${FONT}; font-weight: 700; color: ${NAVY};
          font-size: clamp(32px, 5vw, 60px); line-height: 1.12; margin: 0;
        }
        .g-hl { position: relative; display: inline-block; color: ${ORANGE}; }
        .g-hl svg { position: absolute; left: 0; bottom: -8px; width: 100%; height: 12px; }
        .gallery-subtext {
          color: #4A4A68; font-size: clamp(15px, 1.4vw, 17px); font-weight: 500;
          line-height: 1.7; margin: 0;
        }
        .g-cta {
          display: inline-block; background: ${GREEN}; color: #fff; text-decoration: none;
          padding: 11px 28px; border-radius: 50px; font-weight: 600; font-size: 16px;
          border: 3px solid ${INK}; box-shadow: 0 5px 0 ${INK}; transition: transform 0.2s;
        }
        .g-cta:hover { transform: scale(1.05); }

        /* ── Category tiles ──────────────────────────── */
        .filter-bar {
          display: flex; flex-wrap: wrap; justify-content: center;
          gap: 18px 14px; margin: 0 auto 52px;
        }
        .filter-tile {
          display: flex; flex-direction: column; align-items: center; gap: 9px;
          width: 92px; background: none; border: none; padding: 0; cursor: pointer;
          font-family: ${FONT};
        }
        .tile-circle {
          width: 66px; height: 66px; border-radius: 50%;
          border: 3px solid ${INK}; box-shadow: 0 4px 0 ${INK};
          display: flex; align-items: center; justify-content: center;
          transition: transform 0.2s, box-shadow 0.2s;
        }
        .filter-tile:hover .tile-circle { transform: translateY(-4px) rotate(-6deg); box-shadow: 0 8px 0 ${INK}; }
        .filter-tile.active .tile-circle { transform: translateY(-5px); box-shadow: 0 9px 0 ${INK}; }
        .tile-label {
          position: relative; font-size: 14px; font-weight: 600; color: ${NAVY};
          line-height: 1.2; text-align: center;
        }
        .filter-tile.active .tile-label { color: ${ORANGE}; }
        .filter-tile.active .tile-label::after {
          content: ''; position: absolute; left: 10%; right: 10%; bottom: -5px; height: 4px;
          border-radius: 4px; background: ${ORANGE};
        }

        /* ── Grid ────────────────────────────────────── */
        .gallery-container { max-width: 1200px; margin: 0 auto; }
        .gallery-grid {
          display: grid; grid-template-columns: repeat(3, 1fr); gap: 28px;
        }

        /* ── Card ────────────────────────────────────── */
        .g-card {
          position: relative; aspect-ratio: 1 / 1.16;
          background: var(--bg); color: var(--fg);
          border: 3px solid ${INK}; border-radius: 30px; overflow: hidden;
          box-shadow: 0 7px 0 ${INK}; cursor: pointer;
          animation: fadeUp 0.45s both;
          transition: transform 0.25s, box-shadow 0.25s;
        }
        .g-card:hover { transform: translateY(-6px) rotate(-0.6deg); box-shadow: 0 13px 0 ${INK}; }
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(18px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .g-squiggle { position: absolute; right: 14px; top: 16px; width: 74px; pointer-events: none; }
        .g-text { position: absolute; top: 20px; left: 22px; right: 22px; z-index: 2; }
        .g-chip {
          display: inline-flex; align-items: center; gap: 5px;
          background: #fff; color: ${INK}; border: 2.5px solid ${INK};
          border-radius: 20px; padding: 3px 12px;
          font-size: 12px; font-weight: 600; letter-spacing: 0.3px;
        }
        .g-title {
          font-family: ${FONT}; font-weight: 600; color: var(--fg);
          font-size: clamp(20px, 2vw, 27px); line-height: 1.15; margin: 12px 0 0;
          display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden;
        }
        .g-photo {
          position: absolute; left: 16px; right: 16px; bottom: 0; height: 56%;
          border: 3px solid ${INK}; border-bottom: none;
          border-radius: var(--shape); overflow: hidden; background: #fff;
        }
        .card-placeholder { position: absolute; inset: 0; }
        .card-img {
          width: 100%; height: 100%; object-fit: cover; display: block;
          opacity: 0; transition: opacity 0.3s, transform 0.4s;
        }
        .card-img.visible { opacity: 1; }
        .g-card:hover .card-img { transform: scale(1.07); }
        .g-date {
          position: absolute; left: 50%; bottom: 12px; transform: translateX(-50%);
          background: #fff; color: ${INK}; border: 2.5px solid ${INK}; border-radius: 20px;
          padding: 2px 12px; font-size: 12px; font-weight: 600; white-space: nowrap;
        }
        .g-zoom {
          position: absolute; right: 14px; bottom: 14px; z-index: 3;
          width: 44px; height: 44px; border-radius: 50%;
          background: #fff; color: ${INK}; border: 3px solid ${INK}; box-shadow: 0 3px 0 ${INK};
          display: flex; align-items: center; justify-content: center;
          opacity: 0; transform: scale(0.7); transition: opacity 0.2s, transform 0.2s;
        }
        .g-card:hover .g-zoom { opacity: 1; transform: scale(1); }

        /* ── Card error / skeleton ───────────────────── */
        .card-error {
          width: 100%; height: 100%;
          display: flex; flex-direction: column; align-items: center; justify-content: center;
          gap: 8px; color: #aaa; font-size: 13px; font-weight: 500; background: #f5f5f5;
        }
        .g-skel {
          aspect-ratio: 1 / 1.16; border: 3px dashed rgba(43,42,76,0.35);
          border-radius: 30px; overflow: hidden; background: #f1ead2;
        }
        .skeleton-shimmer {
          width: 100%; height: 100%;
          background: linear-gradient(90deg, #ebebeb 25%, #f7f7f7 50%, #ebebeb 75%);
          background-size: 200% 100%; animation: shimmer 1.4s infinite;
        }
        @keyframes shimmer {
          0%   { background-position: 200% 0; }
          100% { background-position: -200% 0; }
        }

        /* ── Empty state ─────────────────────────────── */
        .gallery-empty {
          text-align: center; padding: 70px 20px; color: ${INK};
          display: flex; flex-direction: column; align-items: center; gap: 12px;
          font-size: 17px; font-weight: 500;
          background: #fff; border: 3px dashed ${INK}; border-radius: 30px;
        }

        /* ── Lightbox ────────────────────────────────── */
        .lightbox-backdrop {
          position: fixed; inset: 0; z-index: 9999;
          background: rgba(31, 42, 68, 0.9);
          display: flex; align-items: center; justify-content: center;
          padding: 20px; gap: 16px; backdrop-filter: blur(5px);
          font-family: ${FONT};
        }
        .lb-card {
          position: relative; background: #fff;
          border: 4px solid ${INK}; border-radius: 26px; overflow: hidden;
          width: min(560px, 90vw); max-height: 90vh;
          display: flex; flex-direction: column; box-shadow: 8px 8px 0 ${DESK};
        }
        .lb-close {
          position: absolute; top: 12px; right: 12px; z-index: 10;
          width: 36px; height: 36px; border-radius: 50%;
          background: ${DESK}; border: 3px solid ${INK}; box-shadow: 0 3px 0 ${INK};
          color: ${INK}; display: flex; align-items: center; justify-content: center; cursor: pointer;
        }
        .lb-img-wrap {
          flex-shrink: 0; max-height: 58vh; overflow: hidden; background: #111;
          border-bottom: 4px solid ${INK};
        }
        .lb-img { width: 100%; height: 100%; object-fit: contain; display: block; }
        .lb-info { padding: 16px 20px 20px; overflow-y: auto; }
        .lb-badge {
          display: inline-flex; align-items: center; gap: 5px;
          background: ${ORANGE}; color: #fff; border: 2.5px solid ${INK};
          border-radius: 20px; padding: 3px 14px;
          font-size: 12px; font-weight: 600; letter-spacing: 0.4px; margin-bottom: 10px;
        }
        .lb-title { font-family: ${FONT}; font-size: 24px; font-weight: 700; color: ${NAVY}; margin: 0 0 8px; line-height: 1.2; }
        .lb-desc { font-size: 15px; font-weight: 500; color: #4A4A68; line-height: 1.6; margin: 0 0 8px; }
        .lb-date { font-size: 13px; font-weight: 500; color: #7a7a95; margin: 0 0 6px; }
        .lb-counter { font-size: 13px; font-weight: 600; color: ${ORANGE}; margin: 4px 0 0; }
        .lb-nav {
          flex-shrink: 0; width: 48px; height: 48px; border-radius: 50%;
          background: #fff; border: 3px solid ${INK}; box-shadow: 0 4px 0 ${INK};
          color: ${INK}; display: flex; align-items: center; justify-content: center;
          cursor: pointer; transition: transform 0.2s;
        }
        .lb-nav:hover:not(:disabled) { transform: scale(1.1); }
        .lb-nav:disabled { opacity: 0.35; cursor: default; box-shadow: none; }

        /* ── Responsive ──────────────────────────────── */
        @media (max-width: 1024px) {
          .gallery-grid { grid-template-columns: repeat(2, 1fr); gap: 24px; }
        }
        @media (max-width: 768px) {
          .gallery-header { margin-bottom: 32px; }
          .gallery-head-right { max-width: none; }
          .filter-bar {
            flex-wrap: nowrap; justify-content: flex-start; overflow-x: auto;
            padding: 6px 4px 16px; margin-bottom: 32px; scroll-snap-type: x proximity;
          }
          .filter-tile { flex: none; scroll-snap-align: start; }
          .lb-title { font-size: 20px; }
        }
        @media (max-width: 640px) {
          .gallery-grid { gap: 14px; }
          .g-card, .g-skel { aspect-ratio: 1 / 1.3; border-radius: 22px; box-shadow: 0 5px 0 ${INK}; }
          .g-text { top: 14px; left: 14px; right: 14px; }
          .g-chip { font-size: 10.5px; padding: 2px 9px; }
          .g-title { font-size: 16px; margin-top: 8px; }
          .g-squiggle { display: none; }
          .g-photo { left: 10px; right: 10px; height: 54%; }
          .g-date { font-size: 10.5px; bottom: 8px; padding: 1px 9px; }
          .g-zoom { display: none; }
        }
        @media (max-width: 480px) {
          .lb-nav { display: none; }
          .lb-card { width: 96vw; }
          .lb-img-wrap { max-height: 45vh; }
          .lb-info { padding: 12px 14px 16px; }
          .lb-title { font-size: 17px; }
        }
        @media (prefers-reduced-motion: reduce) {
          .g-bob, .g-card, .skeleton-shimmer { animation: none !important; }
          .g-card, .tile-circle, .g-cta { transition: none; }
        }
      `}</style>
    </section>
  )
}