import { useState, useEffect } from "react";
import { MdChevronLeft, MdChevronRight, MdStar } from "react-icons/md";
import { RiDoubleQuotesL } from "react-icons/ri";
import api from "@/lib/api";
import { readPublicCache, writePublicCache } from "@/lib/publicCache";

// ─────────────────────────────────────────────────────────────
// DEMO DATA — shown only while the database has no testimonials
// (or the API is unreachable). Replace with real ones from
// Admin → Testimonials, then set SHOW_DEMO_WHEN_EMPTY = false.
// ─────────────────────────────────────────────────────────────
const SHOW_DEMO_WHEN_EMPTY = true;
const SCHOOL = "Kid's Joyland Smart English School";

const DEMO_TESTIMONIALS = [
  {
    _id: "demo-1",
    name: "Priya Sharma",
    role: "Parent of Nursery Student",
    school: SCHOOL,
    rating: 5,
    text: "My daughter used to cry at the school gate. Within a month she was running in with a smile. The teachers are patient, warm and treat every child like their own.",
  },
  {
    _id: "demo-2",
    name: "Rajesh Kumar",
    role: "Parent of Class 3 Student",
    school: SCHOOL,
    rating: 5,
    text: "His spoken English has improved so much in one year. He now reads storybooks on his own and loves telling us what he learned at school every evening.",
  },
  {
    _id: "demo-3",
    name: "Sunita Singh",
    role: "Parent of UKG Student",
    school: SCHOOL,
    rating: 5,
    text: "Lots of activities, art, music and play, along with the basics. Learning feels like fun here, and my son never complains about going to school.",
  },
  {
    _id: "demo-4",
    name: "Amit Verma",
    role: "Parent of Class 6 Student",
    school: SCHOOL,
    rating: 4,
    text: "The school keeps us informed through regular parent meetings and notices. Teachers listen to our concerns and actually act on them. We feel like partners in our child's education.",
  },
  {
    _id: "demo-5",
    name: "Neha Gupta",
    role: "Parent of Class 9 Student",
    school: SCHOOL,
    rating: 5,
    text: "Discipline and values go hand in hand with studies here. My daughter has become more confident, and her teachers guide her well for the board exams.",
  },
  {
    _id: "demo-6",
    name: "Ankit Mahato",
    role: "Former Student",
    school: SCHOOL,
    rating: 5,
    text: "My teachers here built my basics and my confidence. I still remember the annual functions and sports days. Those years were some of the happiest of my life.",
  },
];

function getInitials(name = "") {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((n) => n[0]?.toUpperCase() || "")
    .join("");
}

export default function Testimonials() {
  const [testimonials, setTestimonials] = useState(
    () => readPublicCache("testimonials") || []
  );
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    api
      .get("/testimonials")
      .then(({ data }) => {
        if (data.testimonials?.length) {
          setTestimonials(data.testimonials);
          writePublicCache("testimonials", data.testimonials);
        }
      })
      .catch((err) => console.error("TESTIMONIALS ERROR:", err));
  }, []);

  const items = testimonials.length
    ? testimonials
    : SHOW_DEMO_WHEN_EMPTY
      ? DEMO_TESTIMONIALS
      : [];

  const count = items.length;
  const avgRating = count
    ? (
        items.reduce((sum, t) => sum + Math.max(0, Math.min(5, Number(t.rating) || 0)), 0) /
        count
      ).toFixed(1)
    : "0.0";
  const visibleCount = Math.min(3, count);
  const visible = Array.from(
    { length: visibleCount },
    (_, i) => items[(current + i) % count]
  );

  const prev = () => setCurrent((c) => (c - 1 + count) % count);
  const next = () => setCurrent((c) => (c + 1) % count);

  return (
    <section
      id="testimonials"
      className="relative bg-gradient-to-br from-royal-950 via-royal-900 to-royal-700 text-white py-16 sm:py-20 lg:py-24 overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            "radial-gradient(circle at 15% 20%, #60A5FA 0%, transparent 40%), radial-gradient(circle at 85% 80%, #F59E0B 0%, transparent 40%)",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 backdrop-blur-sm border border-white/20 text-blue-100 text-xs font-semibold uppercase tracking-[0.12em] mb-3">
            Testimonials
          </span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-[42px] leading-[1.15] text-white">
            What Our <span className="text-accent-light">Community</span> Says
          </h2>
          <p className="mt-3 text-[15px] text-blue-100/90 leading-relaxed">
            Hear from parents, students, and alumni about their experience at
            Kid&apos;s Joyland Smart English School.
          </p>
          {count > 0 && (
            <div className="mt-5 inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-xs font-semibold text-white">
              <MdStar size={16} className="text-accent-light" />
              <span>{avgRating} / 5.0</span>
              <span className="text-white/40">•</span>
              <span className="text-blue-100">{count} reviews</span>
            </div>
          )}
        </div>

        {!count ? (
          <p className="text-center text-blue-100 text-base py-10">
            Testimonials will appear here soon.
          </p>
        ) : (
          <>
            <div
              className={`grid grid-cols-1 gap-6 ${
                visibleCount === 1
                  ? "max-w-xl mx-auto"
                  : visibleCount === 2
                    ? "md:grid-cols-2 max-w-4xl mx-auto"
                    : "lg:grid-cols-3"
              }`}
            >
              {visible.map((t, i) => {
                const rating = Math.max(0, Math.min(5, Number(t.rating) || 0));
                const isCenter = visibleCount === 3 && i === 1;

                return (
                  <figure
                    key={`${t._id}-${i}`}
                    className={`rounded-2xl bg-white text-slate-900 p-6 sm:p-7 flex flex-col h-full shadow-xl transition-transform duration-300 ${
                      isCenter
                        ? "lg:-translate-y-2 ring-2 ring-accent-light/70"
                        : "hover:-translate-y-1"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-3 mb-4">
                      <div
                        className="flex items-center gap-0.5"
                        role="img"
                        aria-label={`${rating} out of 5 stars`}
                      >
                        {Array.from({ length: 5 }).map((_, si) => (
                          <MdStar
                            key={si}
                            size={18}
                            aria-hidden="true"
                            className={
                              si < rating ? "text-accent" : "text-slate-200"
                            }
                          />
                        ))}
                      </div>
                      <RiDoubleQuotesL
                        className="text-2xl text-royal-200"
                        aria-hidden="true"
                      />
                    </div>

                    <blockquote className="flex-1 text-sm sm:text-[15px] text-slate-600 leading-relaxed">
                      &ldquo;{t.text}&rdquo;
                    </blockquote>

                    <figcaption className="mt-6 pt-4 border-t border-slate-100 flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-royal-100 text-royal-700 font-display font-bold text-sm flex items-center justify-center shrink-0">
                        {getInitials(t.name)}
                      </div>
                      <div className="min-w-0">
                        <div className="font-display font-bold text-sm sm:text-[15px] text-royal-950 truncate">
                          {t.name}
                        </div>
                        <div className="text-xs font-semibold text-royal-600 truncate">
                          {t.role}
                        </div>
                        {t.school && (
                          <div className="text-[11px] text-slate-400 truncate">
                            {t.school}
                          </div>
                        )}
                      </div>
                    </figcaption>
                  </figure>
                );
              })}
            </div>

            {count > visibleCount && (
              <div className="mt-10 flex items-center justify-center gap-4">
                <button
                  type="button"
                  onClick={prev}
                  aria-label="Previous testimonial"
                  className="w-10 h-10 rounded-full bg-white/15 hover:bg-white text-white hover:text-royal-900 border border-white/25 flex items-center justify-center transition-all"
                >
                  <MdChevronLeft size={24} />
                </button>

                <div className="flex items-center gap-2">
                  {items.map((_, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => setCurrent(i)}
                      aria-label={`Show testimonial ${i + 1}`}
                      aria-current={i === current ? "true" : undefined}
                      className={`h-2 rounded-full transition-all duration-300 ${
                        i === current
                          ? "w-7 bg-accent-light"
                          : "w-2 bg-white/35 hover:bg-white/60"
                      }`}
                    />
                  ))}
                </div>

                <button
                  type="button"
                  onClick={next}
                  aria-label="Next testimonial"
                  className="w-10 h-10 rounded-full bg-white/15 hover:bg-white text-white hover:text-royal-900 border border-white/25 flex items-center justify-center transition-all"
                >
                  <MdChevronRight size={24} />
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
}
