import { useState, useEffect, useCallback } from "react";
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
} from "react-icons/md";
import api from "@/lib/api";
import { optimizeImage, buildSrcSet } from "@/lib/cloudinary";
import { readPublicCache, writePublicCache } from "@/lib/publicCache";

const CATEGORIES = [
  { key: "all", label: "All Photos", Icon: MdGridView },
  { key: "sports", label: "Sports", Icon: MdSportsScore },
  { key: "arts", label: "Arts", Icon: MdPalette },
  { key: "music", label: "Music", Icon: MdMusicNote },
  { key: "dance", label: "Dance", Icon: MdDirectionsRun },
  { key: "field-trip", label: "Field Trips", Icon: MdDirectionsBus },
  { key: "classroom", label: "Classroom", Icon: MdMenuBook },
  { key: "events", label: "Events", Icon: MdCelebration },
  { key: "cultural", label: "Cultural", Icon: MdPublic },
  { key: "graduation", label: "Graduation", Icon: MdSchool },
  { key: "general", label: "General", Icon: MdPhotoCamera },
];

function SkeletonCard() {
  return (
    <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-slate-100 border border-slate-200/70">
      <div className="w-full h-full skeleton-shimmer" />
    </div>
  );
}

function GalleryCard({ image, index, onClick }) {
  const [loaded, setLoaded] = useState(false);
  const [error, setError] = useState(false);
  const cat = CATEGORIES.find((c) => c.key === image.category);

  return (
    <button
      type="button"
      onClick={() => onClick(image)}
      className="group relative text-left aspect-[4/3] w-full rounded-2xl overflow-hidden bg-slate-100 border border-slate-200/80 shadow-card hover:shadow-elevated transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-royal-500 focus:ring-offset-2 cv-auto"
    >
      {!loaded && !error && (
        <div className="absolute inset-0 skeleton-shimmer" />
      )}
      {error ? (
        <div className="w-full h-full flex flex-col items-center justify-center gap-2 text-slate-400 bg-slate-50">
          <MdBrokenImage size={32} />
          <span className="text-xs font-medium">Image unavailable</span>
        </div>
      ) : (
        <img
          src={optimizeImage(image.imageUrl, { width: 520, height: 390 })}
          srcSet={buildSrcSet(image.imageUrl, [320, 480, 640], 4 / 3)}
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          alt={image.title}
          width={520}
          height={390}
          loading={index < 3 ? "eager" : "lazy"}
          decoding="async"
          onLoad={() => setLoaded(true)}
          onError={() => {
            setError(true);
            setLoaded(true);
          }}
          className={`w-full h-full object-cover transition-all duration-500 group-hover:scale-105 ${
            loaded ? "opacity-100" : "opacity-0"
          }`}
        />
      )}

      {/* Clean gradient overlay */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-royal-950/80 via-royal-950/15 to-transparent opacity-80 group-hover:opacity-95 transition-opacity duration-300"
      />

      {/* Category Pill */}
      <div className="absolute top-3 left-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/90 backdrop-blur-sm text-[11px] font-semibold text-royal-900 shadow-sm">
        {cat ? (
          <cat.Icon size={13} className="text-royal-600" />
        ) : (
          <MdPhotoCamera size={13} className="text-royal-600" />
        )}
        <span>{cat?.label || image.category}</span>
      </div>

      {/* Zoom indicator */}
      <span
        aria-hidden="true"
        className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/90 text-royal-900 flex items-center justify-center shadow-sm opacity-0 scale-90 group-hover:opacity-100 group-hover:scale-100 transition-all duration-200"
      >
        <MdZoomIn size={18} />
      </span>

      {/* Title & Date */}
      <div className="absolute inset-x-0 bottom-0 p-4">
        <h3 className="font-display font-semibold text-base sm:text-lg text-white leading-snug line-clamp-2">
          {image.title}
        </h3>
        {image.takenAt && (
          <p className="text-[11px] text-blue-100/90 mt-1 font-medium">
            {new Date(image.takenAt).toLocaleDateString("en-IN", {
              day: "2-digit",
              month: "short",
              year: "numeric",
            })}
          </p>
        )}
      </div>
    </button>
  );
}

function Lightbox({ images, currentIndex, onClose, onPrev, onNext }) {
  const img = images[currentIndex];
  const [loadedId, setLoadedId] = useState(null);
  const loaded = img ? loadedId === img._id : false;

  useEffect(() => {
    // Preload adjacent images for instant arrowing
    [currentIndex - 1, currentIndex + 1].forEach((idx) => {
      if (images[idx]?.imageUrl) {
        const pre = new Image();
        pre.src = optimizeImage(images[idx].imageUrl, { width: 1200 });
      }
    });
  }, [currentIndex, images]);

  useEffect(() => {
    const handler = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") onPrev();
      if (e.key === "ArrowRight") onNext();
    };
    window.addEventListener("keydown", handler);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", handler);
      document.body.style.overflow = prevOverflow;
    };
  }, [onClose, onPrev, onNext]);

  if (!img) return null;
  const cat = CATEGORIES.find((c) => c.key === img.category);

  return (
    <div
      className="fixed inset-0 z-[9999] bg-royal-950/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={img.title}
    >
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onPrev();
        }}
        disabled={currentIndex === 0}
        aria-label="Previous photo"
        className="hidden sm:flex shrink-0 mr-4 w-11 h-11 rounded-full bg-white/15 hover:bg-white text-white hover:text-royal-900 disabled:opacity-30 disabled:cursor-not-allowed border border-white/20 items-center justify-center transition-all"
      >
        <MdChevronLeft size={26} />
      </button>

      <div
        className="relative w-full max-w-4xl max-h-[90vh] bg-white rounded-2xl overflow-hidden shadow-2xl flex flex-col animate-modal-enter"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close lightbox"
          className="absolute top-3 right-3 z-10 w-9 h-9 rounded-full bg-black/50 hover:bg-black/75 text-white flex items-center justify-center transition-colors"
        >
          <MdClose size={20} />
        </button>

        <div className="relative bg-royal-950 flex items-center justify-center max-h-[65vh] min-h-[260px] overflow-hidden">
          {!loaded && (
            <div className="w-9 h-9 rounded-full border-2 border-white/20 border-t-accent-light animate-spin absolute" />
          )}
          <img
            src={optimizeImage(img.imageUrl, { width: 1200 })}
            alt={img.title}
            onLoad={() => setLoadedId(img._id)}
            className={`max-h-[65vh] w-full object-contain transition-opacity duration-300 ${
              loaded ? "opacity-100" : "opacity-0"
            }`}
            loading="eager"
            decoding="async"
          />
        </div>

        <div className="p-5 sm:p-6 bg-white flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="min-w-0">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-royal-50 text-royal-700 text-[11px] font-semibold uppercase tracking-wider mb-1.5">
              {cat ? (
                <>
                  <cat.Icon size={13} />
                  <span>{cat.label}</span>
                </>
              ) : (
                <span>{img.category}</span>
              )}
            </div>
            <h2 className="font-display text-xl sm:text-2xl font-bold text-royal-950 leading-snug">
              {img.title}
            </h2>
            {img.description && (
              <p className="text-sm text-slate-600 mt-1 leading-relaxed">
                {img.description}
              </p>
            )}
          </div>

          <div className="flex sm:flex-col items-center sm:items-end justify-between gap-2 shrink-0">
            {img.takenAt && (
              <span className="text-xs text-slate-500 font-medium">
                {new Date(img.takenAt).toLocaleDateString("en-IN", {
                  day: "2-digit",
                  month: "long",
                  year: "numeric",
                })}
              </span>
            )}
            <span className="text-xs font-semibold text-royal-800 bg-royal-50 px-3 py-1 rounded-full">
              {currentIndex + 1} / {images.length}
            </span>
          </div>
        </div>

        <div className="flex sm:hidden items-center justify-between px-4 py-3 bg-slate-50 border-t border-slate-100">
          <button
            type="button"
            onClick={onPrev}
            disabled={currentIndex === 0}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold text-royal-900 bg-white border border-slate-200 disabled:opacity-40"
          >
            <MdChevronLeft size={18} /> Prev
          </button>
          <button
            type="button"
            onClick={onNext}
            disabled={currentIndex === images.length - 1}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold text-royal-900 bg-white border border-slate-200 disabled:opacity-40"
          >
            Next <MdChevronRight size={18} />
          </button>
        </div>
      </div>

      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onNext();
        }}
        disabled={currentIndex === images.length - 1}
        aria-label="Next photo"
        className="hidden sm:flex shrink-0 ml-4 w-11 h-11 rounded-full bg-white/15 hover:bg-white text-white hover:text-royal-900 disabled:opacity-30 disabled:cursor-not-allowed border border-white/20 items-center justify-center transition-all"
      >
        <MdChevronRight size={26} />
      </button>
    </div>
  );
}

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [images, setImages] = useState(
    () => readPublicCache("gallery_all") || []
  );
  const [loading, setLoading] = useState(
    () => !readPublicCache("gallery_all")
  );
  const [lightboxIdx, setLightboxIdx] = useState(null);

  const handleCategoryChange = useCallback((key) => {
    setActiveCategory(key);
    const cached = readPublicCache(`gallery_${key}`);
    if (cached) {
      setImages(cached);
      setLoading(false);
    } else {
      setLoading(true);
    }
  }, []);

  useEffect(() => {
    const cacheKey = `gallery_${activeCategory}`;
    let cancelled = false;
    const params = activeCategory !== "all" ? { category: activeCategory } : {};
    api
      .get("/gallery", { params })
      .then(({ data }) => {
        if (cancelled) return;
        const list = data.images || [];
        setImages(list);
        writePublicCache(cacheKey, list);
      })
      .catch((err) => {
        console.error("Failed to load gallery", err);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [activeCategory]);

  const openLightbox = useCallback(
    (img) => {
      const idx = images.findIndex((i) => i._id === img._id);
      setLightboxIdx(idx);
    },
    [images]
  );

  const closeLightbox = useCallback(() => setLightboxIdx(null), []);
  const prevImage = useCallback(
    () => setLightboxIdx((i) => Math.max(0, i - 1)),
    []
  );
  const nextImage = useCallback(
    () => setLightboxIdx((i) => Math.min(images.length - 1, i + 1)),
    [images.length]
  );

  return (
    <section
      id="gallery"
      className="bg-white py-16 sm:py-20 lg:py-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-royal-100/80 text-royal-700 text-xs font-semibold uppercase tracking-[0.12em] mb-3">
            Our Gallery
          </span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-[42px] leading-[1.15] text-royal-950">
            Life at <span className="text-royal-700">Our School</span>
          </h2>
          <p className="mt-3 text-[15px] text-slate-600 leading-relaxed">
            Glimpses of vibrant campus life — celebrations, achievements, sports,
            and everyday moments of joyful learning.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Gallery categories"
          className="flex items-center lg:justify-center lg:flex-wrap gap-2 overflow-x-auto no-scrollbar pb-2 mb-10"
        >
          {CATEGORIES.map(({ key, label, Icon }) => {
            const active = activeCategory === key;
            return (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => handleCategoryChange(key)}
                className={`shrink-0 inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs sm:text-[13px] font-semibold transition-all duration-200 border ${
                  active
                    ? "bg-royal-700 text-white border-royal-700 shadow-sm"
                    : "bg-white text-slate-600 border-slate-200 hover:border-royal-300 hover:text-royal-700"
                }`}
              >
                <Icon
                  size={15}
                  className={active ? "text-accent-light" : "text-slate-400"}
                />
                <span>{label}</span>
              </button>
            );
          })}
        </div>

        {/* Grid */}
        {!loading && images.length > 0 && (
          <div className="flex items-center justify-between text-xs text-slate-500 mb-4 px-1">
            <span>
              Showing <strong className="text-royal-900">{images.length}</strong>{" "}
              {images.length === 1 ? "photo" : "photos"}
              {activeCategory !== "all"
                ? ` in ${CATEGORIES.find((c) => c.key === activeCategory)?.label || activeCategory}`
                : ""}
            </span>
            <span className="hidden sm:inline">Click any photo to view full size</span>
          </div>
        )}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {Array.from({ length: 6 }).map((_, i) => (
              <SkeletonCard key={i} />
            ))}
          </div>
        ) : images.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white py-16 px-6 text-center">
            <div className="w-12 h-12 rounded-xl bg-royal-50 text-royal-600 flex items-center justify-center mx-auto mb-3">
              <MdPhotoCamera size={24} />
            </div>
            <h3 className="font-display text-lg font-bold text-royal-950">
              No photos in this category yet
            </h3>
            <p className="text-sm text-slate-500 mt-1">
              Check back soon or browse another category.
            </p>
            {activeCategory !== "all" && (
              <button
                type="button"
                onClick={() => handleCategoryChange("all")}
                className="mt-4 px-5 py-2 rounded-lg bg-royal-700 text-white text-xs font-semibold hover:bg-royal-800 transition-colors"
              >
                View All Photos
              </button>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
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

      {lightboxIdx !== null && (
        <Lightbox
          images={images}
          currentIndex={lightboxIdx}
          onClose={closeLightbox}
          onPrev={prevImage}
          onNext={nextImage}
        />
      )}
    </section>
  );
}
