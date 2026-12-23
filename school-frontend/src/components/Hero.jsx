import { useState, useEffect, useRef, useCallback } from "react";
import {
  RiArrowRightLine,
  RiCompass3Line,
  RiTeamLine,
  RiAwardLine,
  RiBookOpenLine,
  RiStarLine,
} from "react-icons/ri";
import api from "@/lib/api";
import { optimizeImage, buildSrcSet } from "@/lib/cloudinary";
import { readPublicCache, writePublicCache } from "@/lib/publicCache";

const SLIDE_DURATION = 4500;
const FALLBACK_IMAGE =
  "https://res.cloudinary.com/dnubtrt0q/image/upload/v1777394005/20241129_112922_na3eyd.heic";

const DEFAULT_SUBTITLE =
  "A world-class English-medium education from Nursery to Class 10 that blends academic brilliance with character, creativity, and holistic growth.";

const FALLBACK_SLIDES = [
  {
    _id: "default-1",
    label: "Admissions Open · Jamshedpur",
    title: "Nurturing Tomorrow's",
    highlight: "Global Leaders",
    subtitle: DEFAULT_SUBTITLE,
    imageUrl: FALLBACK_IMAGE,
  },
];

const stats = [
  { number: "500+", label: "Happy Students", icon: RiTeamLine },
  { number: "24+", label: "Years of Excellence", icon: RiAwardLine },
  { number: "20+", label: "Expert Faculty", icon: RiBookOpenLine },
  { number: "5+", label: "Awards Won", icon: RiStarLine },
];

// Choose one tight, fast target width for preloading the next slide
function getTargetSlideWidth() {
  if (typeof window === "undefined") return 1280;
  const w = window.innerWidth;
  if (w <= 640) return 640;
  if (w <= 1024) return 1024;
  return 1440;
}

export default function Hero({ onOpenAdmission }) {
  // Hydrate immediately from session cache (0ms paint on repeat visits)
  const [banners, setBanners] = useState(() => {
    const cached = readPublicCache("banners");
    return Array.isArray(cached) && cached.length > 0 ? cached : [];
  });
  const [bannersReady, setBannersReady] = useState(
    () => (readPublicCache("banners") || []).length > 0
  );
  const [current, setCurrent] = useState(0);
  const [loadedMap, setLoadedMap] = useState({});
  const [errorMap, setErrorMap] = useState({});

  const touchStartX = useRef(null);
  const preloadedRef = useRef(new Set());

  // Fetch live active banners from Admin → Manage Banners (Cloudinary URLs)
  useEffect(() => {
    let active = true;
    api
      .get("/banners")
      .then(({ data }) => {
        if (!active) return;
        const list = Array.isArray(data?.banners)
          ? data.banners.filter((b) => b && b.isActive !== false && b.imageUrl)
          : [];
        if (list.length > 0) {
          setBanners(list);
          writePublicCache("banners", list);
          setCurrent((prev) => (prev >= list.length ? 0 : prev));
        } else {
          setBanners(FALLBACK_SLIDES);
        }
      })
      .catch(() => {
        if (!active) return;
        setBanners((prev) => (prev.length > 0 ? prev : FALLBACK_SLIDES));
      })
      .finally(() => {
        if (active) setBannersReady(true);
      });
    return () => {
      active = false;
    };
  }, []);

  const count = banners.length;

  const goTo = useCallback(
    (idx) => {
      if (count <= 1) return;
      setCurrent(((idx % count) + count) % count);
    },
    [count]
  );

  const next = useCallback(() => goTo(current + 1), [goTo, current]);
  const prev = useCallback(() => goTo(current - 1), [goTo, current]);

  // Smart preload: fetch ONLY the next slide right after the current one renders
  useEffect(() => {
    if (count <= 1) return;
    const nextIdx = (current + 1) % count;
    const nextSlide = banners[nextIdx];
    if (!nextSlide?.imageUrl) return;

    const url = optimizeImage(nextSlide.imageUrl, {
      width: getTargetSlideWidth(),
      quality: "auto:good",
      crop: "limit",
    });
    if (preloadedRef.current.has(url)) return;

    const timer = setTimeout(() => {
      const img = new Image();
      img.decoding = "async";
      img.src = url;
      img.onload = () => {
        preloadedRef.current.add(url);
        setLoadedMap((m) => ({ ...m, [nextSlide._id]: true }));
      };
    }, 250);

    return () => clearTimeout(timer);
  }, [current, banners, count]);

  // Always auto-advance smoothly (pauses only when browser tab is hidden)
  useEffect(() => {
    if (count <= 1) return;
    let timer;
    const start = () => {
      clearInterval(timer);
      timer = setInterval(() => {
        setCurrent((c) => (c + 1) % count);
      }, SLIDE_DURATION);
    };
    const onVisibility = () => {
      if (document.hidden) clearInterval(timer);
      else start();
    };
    start();
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      clearInterval(timer);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [count]);

  // Keyboard navigation when focused inside hero
  const handleKeyDown = (e) => {
    if (e.key === "ArrowLeft") prev();
    if (e.key === "ArrowRight") next();
  };

  // Touch swipe for mobile
  const onTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };
  const onTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 45) {
      if (diff > 0) next();
      else prev();
    }
    touchStartX.current = null;
  };

  const activeSlides = banners.length > 0 ? banners : bannersReady ? FALLBACK_SLIDES : [];
  const slide = activeSlides[current] || FALLBACK_SLIDES[0];
  const hasCustomTitle = Boolean(slide.title?.trim());
  const slideLabel = slide.label?.trim() || "Admissions Open · Jamshedpur";
  const slideTitle = hasCustomTitle ? slide.title.trim() : "Nurturing Tomorrow's";
  const slideHighlight = hasCustomTitle
    ? slide.highlight?.trim() || ""
    : slide.highlight?.trim() || "Global Leaders";
  const slideSubtitle = slide.subtitle?.trim() || DEFAULT_SUBTITLE;

  return (
    <section
      id="home"
      tabIndex={-1}
      onKeyDown={handleKeyDown}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
      className="relative bg-white pb-10 sm:pb-12"
    >
      {/* Full-Width Photo Slider */}
      <div className="relative w-full min-h-[540px] h-[72vh] sm:h-[78vh] lg:h-[82vh] max-h-[820px] overflow-hidden bg-royal-950">
        {/* Slides */}
        {banners.map((b, i) => {
          const isActive = i === current;
          const isAdjacent =
            i === (current + 1) % count || i === (current - 1 + count) % count;
          const shouldMount = isActive || isAdjacent || loadedMap[b._id];
          const isLoaded = loadedMap[b._id];

          return (
            <div
              key={b._id || i}
              aria-hidden={!isActive}
              className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
                isActive ? "opacity-100 z-[1]" : "opacity-0 z-0 pointer-events-none"
              }`}
              style={{
                background:
                  "linear-gradient(135deg, #0F172A 0%, #1E3A8A 60%, #1D4ED8 100%)",
              }}
            >
              {shouldMount && !errorMap[b._id] && (
                <img
                  src={optimizeImage(b.imageUrl, {
                    width: 1280,
                    quality: "auto:good",
                    crop: "limit",
                  })}
                  srcSet={buildSrcSet(b.imageUrl, [640, 960, 1280, 1600])}
                  sizes="100vw"
                  alt={b.title || b.label || "Kid's Joyland campus"}
                  loading={isActive ? "eager" : "lazy"}
                  fetchPriority={i === 0 ? "high" : isActive ? "auto" : "low"}
                  decoding={i === 0 ? "sync" : "async"}
                  onLoad={() =>
                    setLoadedMap((m) => (m[b._id] ? m : { ...m, [b._id]: true }))
                  }
                  onError={() =>
                    setErrorMap((m) => ({ ...m, [b._id]: true }))
                  }
                  className={`w-full h-full object-cover object-center transition-opacity duration-500 ${
                    isLoaded ? "opacity-100" : "opacity-0"
                  } ${isActive ? "animate-ken-burns" : ""}`}
                />
              )}
            </div>
          );
        })}

        {/* Clean directional gradient scrim so floating text is always crystal clear */}
        <div
          aria-hidden="true"
          className="absolute inset-0 z-[2] pointer-events-none"
          style={{
            background:
              "linear-gradient(95deg, rgba(15,23,42,0.84) 0%, rgba(15,23,42,0.58) 48%, rgba(15,23,42,0.22) 100%)",
          }}
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-36 z-[2] pointer-events-none bg-gradient-to-t from-royal-950/70 to-transparent"
        />

        {/* Floating Slide Content */}
        <div className="relative z-[3] h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col justify-center pb-16 sm:pb-20">
          <div key={slide._id || current} className="max-w-2xl animate-fade-in-up">
            {/* Label Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/15 backdrop-blur-md border border-white/25 text-xs font-semibold text-white mb-5">
              <span className="w-2 h-2 rounded-full bg-accent-light shrink-0" />
              <span>{slideLabel}</span>
            </div>

            {/* Bold Modern Headline */}
            <h1 className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl xl:text-[64px] leading-[1.08] tracking-tight text-white drop-shadow-sm">
              {slideTitle}
              {slideHighlight && (
                <span className="block text-accent-light mt-1">
                  {slideHighlight}
                </span>
              )}
            </h1>

            {/* Subtitle */}
            <p className="mt-5 text-base sm:text-lg text-slate-100/90 leading-relaxed max-w-xl">
              {slideSubtitle}
            </p>

            {/* CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              {onOpenAdmission ? (
                <button
                  type="button"
                  onClick={onOpenAdmission}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-royal-600 hover:bg-royal-500 text-white font-semibold text-sm sm:text-[15px] shadow-lg shadow-royal-950/30 transition-all group"
                >
                  <span>Apply for Admission</span>
                  <RiArrowRightLine className="text-lg group-hover:translate-x-0.5 transition-transform" />
                </button>
              ) : (
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-royal-600 hover:bg-royal-500 text-white font-semibold text-sm sm:text-[15px] shadow-lg shadow-royal-950/30 transition-all group"
                >
                  <span>Apply for Admission</span>
                  <RiArrowRightLine className="text-lg group-hover:translate-x-0.5 transition-transform" />
                </a>
              )}

              <a
                href="#about"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-white/15 hover:bg-white/25 backdrop-blur-md border border-white/30 text-white font-semibold text-sm sm:text-[15px] transition-all"
              >
                <RiCompass3Line className="text-lg" />
                <span>Explore School</span>
              </a>
            </div>
          </div>
        </div>

        {/* Slide Progress Indicators & Counter */}
        {count > 1 && (
          <div className="absolute bottom-14 sm:bottom-16 left-0 right-0 z-[4]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                {banners.map((b, i) => {
                  const isActive = i === current;
                  return (
                    <button
                      key={b._id || i}
                      type="button"
                      onClick={() => goTo(i)}
                      aria-label={`Go to slide ${i + 1}`}
                      aria-current={isActive ? "true" : undefined}
                      className={`h-1.5 rounded-full overflow-hidden transition-all duration-300 bg-white/35 hover:bg-white/55 ${
                        isActive ? "w-12" : "w-5"
                      }`}
                    >
                      {isActive && (
                        <span
                          key={current}
                          className="block h-full w-full bg-accent-light animate-slide-progress"
                          style={{
                            "--slide-duration": `${SLIDE_DURATION}ms`,
                          }}
                        />
                      )}
                    </button>
                  );
                })}
              </div>

              <span className="text-xs font-semibold tracking-wider text-white/85 bg-black/25 backdrop-blur-sm px-2.5 py-1 rounded-full">
                {String(current + 1).padStart(2, "0")} /{" "}
                {String(count).padStart(2, "0")}
              </span>
            </div>
          </div>
        )}
      </div>

      {/* Floating White Quick-Stats Strip overlapping bottom edge */}
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 -mt-10 sm:-mt-12">
        <div className="bg-white rounded-2xl shadow-elevated border border-slate-100 overflow-hidden">
          <div className="grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-slate-100">
            {stats.map((stat, idx) => {
              const Icon = stat.icon;
              return (
                <div
                  key={stat.label}
                  className={`px-5 py-5 sm:px-7 sm:py-6 flex items-center gap-3.5 ${
                    idx % 2 === 1 ? "border-l border-slate-100 lg:border-l-0" : ""
                  }`}
                >
                  <div className="w-11 h-11 rounded-xl bg-royal-50 text-royal-700 flex items-center justify-center shrink-0">
                    <Icon className="text-xl" />
                  </div>
                  <div>
                    <div className="font-display font-bold text-2xl sm:text-[26px] text-royal-950 leading-none">
                      {stat.number}
                    </div>
                    <div className="text-xs sm:text-[13px] text-slate-500 mt-1 font-medium">
                      {stat.label}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
