import { useState, useEffect } from "react";
import {
  RiCheckLine,
  RiArrowRightLine,
  RiGalleryLine,
  RiShieldCheckLine,
  RiHeartLine,
  RiTeamLine,
  RiBookOpenLine,
  RiSeedlingLine,
  RiCompass3Line,
  RiAwardLine,
  RiEyeLine,
  RiFlagLine,
  RiDoubleQuotesL,
} from "react-icons/ri";
import api from "@/lib/api";
import { optimizeImage, buildSrcSet } from "@/lib/cloudinary";
import { readPublicCache, writePublicCache } from "@/lib/publicCache";

const CAMPUS_PHOTO =
  "https://res.cloudinary.com/dnubtrt0q/image/upload/v1777394005/20241129_112922_na3eyd.heic";

const highlights = [
  {
    title: "Value-Based Education",
    desc: "Integrity, empathy, and respect woven into everyday learning.",
    icon: RiHeartLine,
  },
  {
    title: "Experienced Faculty",
    desc: "Dedicated educators mentoring every child with care.",
    icon: RiShieldCheckLine,
  },
  {
    title: "Inclusive Environment",
    desc: "A welcoming campus where every talent is encouraged.",
    icon: RiTeamLine,
  },
  {
    title: "Parent Partnership",
    desc: "Open communication and active collaboration with families.",
    icon: RiCheckLine,
  },
];

const stages = [
  {
    level: "Foundation",
    grades: "Pre-Nursery – UKG",
    desc: "Joyful early literacy, numeracy, creative play, and social confidence.",
    points: [
      "Phonics & spoken English readiness",
      "Activity-based numeracy & crafts",
      "Warm, nurturing classroom care",
    ],
    icon: RiSeedlingLine,
  },
  {
    level: "Primary School",
    grades: "Classes 1 – 5",
    desc: "Strong fundamentals in English, maths, science, and values.",
    points: [
      "Conceptual clarity in core subjects",
      "Reading habits & creative writing",
      "Sports, music & stage confidence",
    ],
    icon: RiBookOpenLine,
  },
  {
    level: "Middle School",
    grades: "Classes 6 – 8",
    desc: "Analytical thinking, project-based discovery, and leadership skills.",
    points: [
      "Structured science & math rigor",
      "Group projects & communication",
      "Digital literacy & moral guidance",
    ],
    icon: RiCompass3Line,
  },
  {
    level: "Secondary School",
    grades: "Classes 9 – 10",
    desc: "Focused academic mentorship preparing students for board excellence.",
    points: [
      "Regular assessments & feedback",
      "Exam readiness & doubt clearing",
      "Career awareness & discipline",
    ],
    icon: RiAwardLine,
  },
];

function FeatureCard({ f }) {
  const [loaded, setLoaded] = useState(false);

  return (
    <article className="group bg-white rounded-2xl overflow-hidden border border-slate-200/80 shadow-card hover:shadow-soft hover:border-royal-200 transition-all duration-300 flex flex-col cv-auto">
      <div className="relative aspect-[16/10] overflow-hidden bg-gradient-to-br from-royal-50 to-slate-100">
        {!loaded && <div className="absolute inset-0 skeleton-shimmer" />}
        <img
          src={optimizeImage(f.imageUrl, { width: 560, height: 350 })}
          srcSet={buildSrcSet(f.imageUrl, [360, 560, 720], 16 / 10)}
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
          alt={f.title}
          width={560}
          height={350}
          loading="lazy"
          decoding="async"
          onLoad={() => setLoaded(true)}
          className={`w-full h-full object-cover group-hover:scale-105 transition-all duration-500 ${
            loaded ? "opacity-100" : "opacity-0"
          }`}
        />
      </div>
      <div className="p-6 flex-1 flex flex-col">
        <h4 className="font-display text-lg font-bold text-royal-950 group-hover:text-royal-700 transition-colors">
          {f.title}
        </h4>
        <p className="mt-2 text-sm text-slate-600 leading-relaxed flex-1">
          {f.desc}
        </p>
      </div>
    </article>
  );
}

export default function About({ onOpenAdmission }) {
  const [features, setFeatures] = useState(
    () => readPublicCache("about_features") || []
  );
  const [aboutLoaded, setAboutLoaded] = useState(false);
  const [aboutImgError, setAboutImgError] = useState(false);

  useEffect(() => {
    api
      .get("/about/features")
      .then(({ data }) => {
        if (Array.isArray(data?.features)) {
          setFeatures(data.features);
          writePublicCache("about_features", data.features);
        }
      })
      .catch(() => {});
  }, []);

  return (
    <section id="about" className="bg-white py-16 sm:py-20 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left Photo */}
          <div className="lg:col-span-6">
            <div className="relative">
              <div className="relative rounded-2xl overflow-hidden bg-gradient-to-br from-royal-50 to-slate-100 shadow-elevated aspect-[4/3]">
                {!aboutLoaded && !aboutImgError && (
                  <div className="absolute inset-0 skeleton-shimmer" />
                )}
                {aboutImgError ? (
                  <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-royal-900 to-royal-700 text-white p-8 text-center">
                    <span className="font-display text-3xl font-bold text-accent-light">
                      Est. 2002
                    </span>
                    <span className="text-sm text-blue-100 mt-2">
                      Kid&apos;s Joyland Smart English School
                    </span>
                  </div>
                ) : (
                  <img
                    src={optimizeImage(CAMPUS_PHOTO, { width: 800, height: 600 })}
                    srcSet={buildSrcSet(CAMPUS_PHOTO, [480, 640, 800, 1024], 4 / 3)}
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    alt="Kid's Joyland Smart English School campus"
                    width={800}
                    height={600}
                    loading="lazy"
                    decoding="async"
                    onLoad={() => setAboutLoaded(true)}
                    onError={() => setAboutImgError(true)}
                    className={`w-full h-full object-cover transition-opacity duration-500 ${
                      aboutLoaded ? "opacity-100" : "opacity-0"
                    }`}
                  />
                )}
              </div>

              {/* Floating Experience Card */}
              <div className="relative sm:absolute sm:-bottom-5 sm:right-6 mt-4 sm:mt-0 bg-white rounded-xl shadow-elevated border border-slate-100 px-5 py-4 flex items-center gap-3.5 max-w-xs">
                <div className="w-12 h-12 rounded-xl bg-royal-700 flex items-center justify-center shrink-0 text-white font-display text-lg font-bold">
                  24+
                </div>
                <div>
                  <div className="font-display font-bold text-royal-950 text-base leading-tight">
                    Years of Excellence
                  </div>
                  <div className="text-xs text-slate-500 mt-0.5">
                    Trusted by parents since 2002
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Narrative */}
          <div className="lg:col-span-6">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-royal-50 text-royal-700 text-xs font-semibold uppercase tracking-[0.12em] mb-4">
              About Our School
            </span>

            <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-[42px] leading-[1.15] text-royal-950">
              Building Bright Futures{" "}
              <span className="text-royal-700">Since 2002</span>
            </h2>

            <p className="mt-5 text-[15px] sm:text-base text-slate-600 leading-relaxed">
              Kid&apos;s Joyland Smart English School in Ghamaria, Jamshedpur is
              committed to delivering a balanced English-medium education that
              fosters intellectual curiosity, emotional intelligence, and strong
              moral character.
            </p>

            <p className="mt-3.5 text-[15px] sm:text-base text-slate-600 leading-relaxed">
              Our unique pedagogy —{" "}
              <span className="font-semibold text-royal-900">
                &ldquo;The Kid&apos;s Joyland Way&rdquo;
              </span>{" "}
              — combines traditional academic rigour with modern teaching
              practices to create a learning experience that is engaging,
              inclusive, and future-ready.
            </p>

            <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {highlights.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="flex items-start gap-3 p-3.5 rounded-xl bg-slate-50 border border-slate-100 hover:border-royal-200 transition-colors"
                  >
                    <div className="w-9 h-9 rounded-lg bg-royal-100 text-royal-700 flex items-center justify-center shrink-0">
                      <Icon className="text-lg" />
                    </div>
                    <div>
                      <h3 className="font-sans font-semibold text-sm text-royal-950">
                        {item.title}
                      </h3>
                      <p className="text-xs text-slate-500 mt-0.5 leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              {onOpenAdmission ? (
                <button
                  type="button"
                  onClick={onOpenAdmission}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-royal-700 hover:bg-royal-800 text-white text-sm font-semibold shadow-sm transition-all group"
                >
                  <span>Begin Admissions</span>
                  <RiArrowRightLine className="text-base group-hover:translate-x-0.5 transition-transform" />
                </button>
              ) : (
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-royal-700 hover:bg-royal-800 text-white text-sm font-semibold shadow-sm transition-all group"
                >
                  <span>Learn More</span>
                  <RiArrowRightLine className="text-base group-hover:translate-x-0.5 transition-transform" />
                </a>
              )}

              <a
                href="#gallery"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-slate-200 bg-white text-royal-900 text-sm font-semibold hover:border-royal-300 hover:bg-royal-50 transition-all"
              >
                <RiGalleryLine className="text-base text-royal-600" />
                <span>View Gallery</span>
              </a>
            </div>
          </div>
        </div>

        {/* Vision & Mission */}
        <div className="mt-16 lg:mt-20 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-2xl bg-slate-50 border border-slate-200/80 p-7 sm:p-8 relative overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-1 bg-royal-700" />
            <div className="w-11 h-11 rounded-xl bg-royal-100 text-royal-700 flex items-center justify-center mb-4">
              <RiEyeLine className="text-2xl" />
            </div>
            <h3 className="font-display text-xl font-bold text-royal-950">
              Our Vision
            </h3>
            <p className="mt-2.5 text-sm sm:text-[15px] text-slate-600 leading-relaxed">
              To nurture confident, compassionate, and curious young learners who
              excel academically, uphold timeless values, and contribute
              meaningfully to society.
            </p>
          </div>

          <div className="rounded-2xl bg-slate-50 border border-slate-200/80 p-7 sm:p-8 relative overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-1 bg-accent" />
            <div className="w-11 h-11 rounded-xl bg-accent-soft text-accent-dark flex items-center justify-center mb-4">
              <RiFlagLine className="text-2xl" />
            </div>
            <h3 className="font-display text-xl font-bold text-royal-950">
              Our Mission
            </h3>
            <p className="mt-2.5 text-sm sm:text-[15px] text-slate-600 leading-relaxed">
              To deliver an accessible, high-standard English-medium education
              from Nursery to Class 10 through dedicated teaching, safe campus
              life, co-curricular growth, and strong parent partnerships.
            </p>
          </div>
        </div>

        {/* Leadership Promise Banner */}
        <div className="mt-8 rounded-2xl bg-gradient-to-r from-royal-900 via-royal-800 to-royal-700 text-white p-7 sm:p-10 relative overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-10 -top-10 w-56 h-56 rounded-full bg-white/10 blur-2xl"
          />
          <div className="relative z-10 flex flex-col md:flex-row md:items-center gap-6">
            <div className="w-12 h-12 rounded-xl bg-white/15 flex items-center justify-center shrink-0">
              <RiDoubleQuotesL className="text-2xl text-accent-light" />
            </div>
            <div className="flex-1">
              <p className="font-display text-lg sm:text-xl font-medium leading-relaxed text-white">
                &ldquo;Every child enters school with unique potential. Our
                promise is to provide the guidance, discipline, encouragement,
                and joyful environment they need to grow into capable,
                kind-hearted individuals.&rdquo;
              </p>
              <div className="mt-3 flex flex-wrap items-center gap-3 text-xs sm:text-sm text-blue-100">
                <span className="font-semibold text-accent-light">
                  School Leadership
                </span>
                <span className="text-white/30">•</span>
                <span>Kid&apos;s Joyland Smart English School, Jamshedpur</span>
              </div>
            </div>
          </div>
        </div>

        {/* Academic Pathway */}
        <div className="mt-20 lg:mt-24">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-royal-50 text-royal-700 text-xs font-semibold uppercase tracking-[0.12em] mb-3">
              Academic Pathway
            </span>
            <h3 className="font-display font-bold text-2xl sm:text-3xl text-royal-950">
              Complete Education From Nursery to Class 10
            </h3>
            <p className="mt-2.5 text-sm sm:text-[15px] text-slate-600">
              A progressive curriculum thoughtfully structured for every stage
              of your child&apos;s school journey.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {stages.map((stage, i) => {
              const Icon = stage.icon;
              return (
                <div
                  key={stage.level}
                  className="group bg-slate-50 hover:bg-white rounded-2xl p-6 border border-slate-200/70 hover:border-royal-200 hover:shadow-soft transition-all duration-300 flex flex-col"
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-11 h-11 rounded-xl bg-royal-700 text-white flex items-center justify-center group-hover:bg-royal-600 transition-colors">
                      <Icon className="text-xl" />
                    </div>
                    <span className="font-display text-2xl font-bold text-slate-200 group-hover:text-royal-200 transition-colors">
                      0{i + 1}
                    </span>
                  </div>
                  <div className="text-[11px] font-semibold uppercase tracking-[0.12em] text-royal-600">
                    {stage.grades}
                  </div>
                  <h4 className="font-display font-bold text-lg text-royal-950 mt-1">
                    {stage.level}
                  </h4>
                  <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                    {stage.desc}
                  </p>
                  <ul className="mt-4 pt-4 border-t border-slate-200/70 space-y-2 mt-auto">
                    {stage.points.map((pt) => (
                      <li
                        key={pt}
                        className="flex items-start gap-2 text-xs text-slate-600 font-medium"
                      >
                        <RiCheckLine className="text-royal-600 text-sm shrink-0 mt-0.5" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>

        {/* Dynamic Features Grid */}
        {features.length > 0 && (
          <div className="mt-20 lg:mt-24">
            <div className="text-center max-w-2xl mx-auto mb-10">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-royal-50 text-royal-700 text-xs font-semibold uppercase tracking-[0.12em] mb-3">
                Campus Highlights
              </span>
              <h3 className="font-display font-bold text-2xl sm:text-3xl text-royal-950">
                Why Families Choose Kid&apos;s Joyland
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {features.map((f, i) => (
                <FeatureCard key={f._id ?? i} f={f} />
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
