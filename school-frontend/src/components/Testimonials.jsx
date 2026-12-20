import { useState, useEffect } from "react";
import {
  MdPerson,
  MdSchool,
  MdChevronLeft,
  MdChevronRight,
  MdStar,
  MdWork,
  MdFamilyRestroom,
  MdFormatQuote,
} from "react-icons/md";
import api from "@/lib/api";

// Same palette / font as the Hero, About, Gallery and Contact sections
const NAVY   = "#1F2A44";
const INK    = "#2B2A4C";
const GREEN  = "#3DBE6B";
const ORANGE = "#E8571F";
const DESK   = "#FFD84A";
const SKY    = "#3F8EFC";
const FONT   = "'Fredoka', 'Baloo 2', 'Comic Sans MS', system-ui, sans-serif";

// Sticky-note colours (same as About's flip-card backs)
const NOTE_BG = ["#FFF3A3", "#FFC9D6", "#BFE8FF", "#C8F2C2"];

// Scalloped edge (same shape used in About / Navbar)
const SCALLOP = "M0 0 H1200 V4" + "q-25 22-50 0".repeat(24) + "Z";

// Cycle icons by index since DB has no avatar field
const AVATAR_ICONS = [MdFamilyRestroom, MdPerson, MdSchool, MdWork, MdFamilyRestroom];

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

export default function Testimonials() {
  const [testimonials, setTestimonials] = useState([]);
  const [loading, setLoading]           = useState(true);
  const [current, setCurrent]           = useState(0);

  useEffect(() => {
    api.get('/testimonials')
      .then(({ data }) => {
        if (data.testimonials?.length) setTestimonials(data.testimonials);
      })
      .catch(err => console.error("TESTIMONIALS ERROR:", err))
      .finally(() => setLoading(false));
  }, []);

  // Real data wins; demo data fills in only when there is none.
  const items = testimonials.length
    ? testimonials
    : (SHOW_DEMO_WHEN_EMPTY ? DEMO_TESTIMONIALS : []);

  const count        = items.length;
  const visibleCount = Math.min(3, count);
  const visible      = Array.from({ length: visibleCount }, (_, i) =>
    items[(current + i) % count]
  );

  const prev = () => setCurrent(c => (c - 1 + count) % count);
  const next = () => setCurrent(c => (c + 1) % count);

  const header = (
    <>
      <svg className="tm-scallop" aria-hidden="true" viewBox="0 0 1200 22" preserveAspectRatio="none">
        <path d={SCALLOP} fill="#FFFBEF" />
      </svg>

      {/* background doodles */}
      <svg className="tm-doodle tm-bob" aria-hidden="true" viewBox="-20 -20 40 40" style={{ left: "4%", top: "18%", width: 34 }}>
        <polygon points="0,-16 4,-5 16,-5 6,2 10,14 0,7 -10,14 -6,2 -16,-5 -4,-5" fill="none" stroke={DESK} strokeWidth="2.5" strokeLinejoin="round" />
      </svg>
      <svg className="tm-doodle tm-bob" aria-hidden="true" viewBox="-20 -34 56 56" style={{ right: "4%", top: "30%", width: 46, animationDelay: "-1.4s" }}>
        <path d="M0 0 C0 -14 18 -14 18 0 C18 20 -14 20 -14 -2 C-14 -28 28 -28 28 4" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" />
      </svg>
    </>
  );

  if (loading) {
    return (
      <section id="testimonials" className="tm-section" style={{ fontFamily: FONT, minHeight: 380, display: "flex", alignItems: "center", justifyContent: "center" }}>
        {header}
        <div role="status" aria-label="Loading testimonials" style={{
          width: 44, height: 44, borderRadius: "50%",
          border: `4px solid rgba(255,255,255,0.35)`,
          borderTopColor: DESK,
          animation: "tm-spin 0.8s linear infinite",
        }} />
        <style>{`
          ${CSS}
          @keyframes tm-spin { to { transform: rotate(360deg); } }
        `}</style>
      </section>
    );
  }

  // The section is ALWAYS rendered (even with no data) so the navbar link
  // and the scroll-spy always have an element with id="testimonials".
  return (
    <section id="testimonials" className="tm-section" style={{ fontFamily: FONT }}>
      {header}

      <div className="tm-inner">

        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: "clamp(40px, 5vw, 64px)" }}>
          <div className="tm-tag">Testimonials</div>
          <h2 className="tm-title">
            What Our{" "}
            <span className="tm-hl">
              Community
              <svg viewBox="0 0 260 14" preserveAspectRatio="none" aria-hidden="true">
                <path d="M2 8 Q40 2 70 8 T140 7 T200 8 T258 5" fill="none" stroke={DESK} strokeWidth="4" strokeLinecap="round" />
              </svg>
            </span>{" "}
            Says
          </h2>
          <p className="tm-sub">
            Hear from parents, students, and alumni about their experience at Kid&apos;s Joyland Smart English School.
          </p>
        </div>

        {/* Empty state */}
        {!count && (
          <p className="tm-empty">Testimonials will appear here soon.</p>
        )}

        {/* Cards */}
        {count > 0 && (
          <div className="tm-grid" style={{ gridTemplateColumns: `repeat(${visibleCount}, 1fr)` }}>
            {visible.map((t, i) => {
              const globalIdx  = items.findIndex(x => x._id === t._id);
              const idx        = globalIdx < 0 ? i : globalIdx;
              const AvatarIcon = AVATAR_ICONS[idx % AVATAR_ICONS.length];
              const noteBg     = NOTE_BG[idx % NOTE_BG.length];
              const isCenter   = visibleCount === 3 && i === 1;
              const rating     = Math.max(0, Math.min(5, Number(t.rating) || 0));
              const tilt       = visibleCount === 3 ? [-1.6, 1, -1][i] : 0;

              return (
                <figure
                  key={`${t._id}-${i}`}
                  className={`tm-card${isCenter ? " tm-card-center" : ""}`}
                  style={{ "--tilt": `${tilt}deg`, background: isCenter ? "#fff" : noteBg }}
                >
                  <span className="tm-tape" aria-hidden="true" />

                  {/* Quote decoration */}
                  <MdFormatQuote size={40} aria-hidden="true" className="tm-quote" />

                  {/* Stars */}
                  <div className="tm-stars" role="img" aria-label={`${rating} out of 5 stars`}>
                    {Array.from({ length: 5 }).map((_, si) => (
                      <MdStar key={si} size={22} aria-hidden="true"
                        style={{ color: si < rating ? "#FFB400" : "rgba(43,42,76,0.18)" }} />
                    ))}
                  </div>

                  <blockquote className="tm-text">&ldquo;{t.text}&rdquo;</blockquote>

                  <figcaption className="tm-who">
                    <div className="tm-avatar" style={{ background: isCenter ? noteBg : "#fff" }}>
                      <AvatarIcon size={26} aria-hidden="true" />
                    </div>
                    <div style={{ minWidth: 0 }}>
                      <div className="tm-name">{t.name}</div>
                      <div className="tm-role">{t.role}</div>
                      <div className="tm-school">{t.school}</div>
                    </div>
                  </figcaption>
                </figure>
              );
            })}
          </div>
        )}

        {/* Navigation */}
        {count > visibleCount && (
          <div className="tm-nav">
            <button onClick={prev} aria-label="Previous testimonial" className="tm-arrow">
              <MdChevronLeft size={26} />
            </button>

            <div className="tm-dots">
              {items.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  aria-label={`Show testimonial ${i + 1}`}
                  aria-current={i === current ? "true" : undefined}
                  className={`tm-dot${i === current ? " tm-dot-on" : ""}`}
                />
              ))}
            </div>

            <button onClick={next} aria-label="Next testimonial" className="tm-arrow">
              <MdChevronRight size={26} />
            </button>
          </div>
        )}
      </div>

      <style>{CSS}</style>
    </section>
  );
}

const CSS = `
  .tm-section {
    position: relative; overflow: hidden;
    background-color: ${SKY};
    background-image: radial-gradient(rgba(255,255,255,0.16) 1.5px, transparent 1.5px);
    background-size: 24px 24px;
    padding: clamp(64px, 8vw, 104px) clamp(16px, 5vw, 24px) clamp(56px, 7vw, 88px);
  }
  .tm-scallop { position: absolute; top: -1px; left: 0; width: 100%; height: 14px; z-index: 1; }
  .tm-doodle { position: absolute; pointer-events: none; z-index: 0; }
  .tm-inner { position: relative; z-index: 2; max-width: 1200px; margin: 0 auto; }

  /* ---------- heading ---------- */
  .tm-tag {
    display: inline-block; background: ${ORANGE}; color: #fff;
    border: 2.5px solid ${INK}; border-radius: 30px; padding: 5px 18px;
    font-size: 14px; font-weight: 600; letter-spacing: 0.5px;
    transform: rotate(-2deg); margin-bottom: 20px;
    box-shadow: 0 3px 0 ${INK};
  }
  .tm-title {
    font-family: ${FONT}; font-weight: 700; color: #fff;
    font-size: clamp(30px, 4.4vw, 52px); line-height: 1.15; margin: 0 0 18px;
    text-shadow: 0 3px 0 ${INK};
  }
  .tm-hl { position: relative; display: inline-block; color: ${DESK}; }
  .tm-hl svg { position: absolute; left: 0; bottom: -8px; width: 100%; height: 12px; }
  .tm-sub {
    color: #fff; font-size: clamp(15px, 1.4vw, 17px); font-weight: 500;
    line-height: 1.7; max-width: 540px; margin: 0 auto;
  }
  .tm-empty {
    text-align: center; color: #fff; font-weight: 600;
    font-size: clamp(15px, 2vw, 18px); margin: 0;
  }

  /* ---------- cards ---------- */
  .tm-grid {
    display: grid; align-items: stretch;
    gap: clamp(20px, 2.6vw, 34px);
    margin-bottom: clamp(36px, 4vw, 56px);
    padding-top: 14px;
  }
  .tm-card {
    position: relative; margin: 0;
    display: flex; flex-direction: column;
    border: 3px solid ${INK}; border-radius: 20px;
    box-shadow: 0 7px 0 ${INK};
    padding: clamp(26px, 3vw, 36px) clamp(18px, 2.4vw, 28px) clamp(20px, 2.4vw, 26px);
    transform: rotate(var(--tilt, 0deg));
    transition: transform 0.25s ease;
  }
  .tm-card:hover { transform: rotate(0deg) translateY(-6px); }
  .tm-card-center { transform: rotate(var(--tilt, 0deg)) translateY(-14px); }
  .tm-card-center:hover { transform: rotate(0deg) translateY(-20px); }

  .tm-tape {
    position: absolute; top: -13px; left: 50%; margin-left: -29px;
    width: 58px; height: 20px; transform: rotate(-3deg);
    background: rgba(255,255,255,0.8); border: 1.5px solid rgba(43,42,76,0.25);
  }
  .tm-quote {
    position: absolute; top: 14px; right: 14px;
    color: ${INK}; opacity: 0.14; transform: scaleX(-1);
  }
  .tm-stars { display: flex; gap: 2px; margin-bottom: 14px; }
  .tm-text {
    margin: 0 0 22px; flex: 1;
    font-size: clamp(15px, 1.4vw, 16.5px); font-weight: 500; line-height: 1.7;
    color: ${INK};
  }
  .tm-who {
    display: flex; align-items: center; gap: 14px;
    border-top: 2.5px dashed rgba(43,42,76,0.3); padding-top: 16px;
  }
  .tm-avatar {
    width: 54px; height: 54px; flex-shrink: 0; border-radius: 50%;
    border: 3px solid ${INK}; box-shadow: 0 3px 0 ${INK};
    display: flex; align-items: center; justify-content: center; color: ${NAVY};
  }
  .tm-name { font-weight: 700; font-size: 17px; color: ${NAVY}; line-height: 1.2; }
  .tm-role { font-weight: 600; font-size: 13.5px; color: ${ORANGE}; margin-top: 2px; }
  .tm-school { font-weight: 500; font-size: 12.5px; color: #5b6477; margin-top: 1px; }

  /* ---------- navigation ---------- */
  .tm-nav { display: flex; justify-content: center; align-items: center; gap: 18px; flex-wrap: wrap; }
  .tm-arrow {
    width: 50px; height: 50px; border-radius: 50%; cursor: pointer;
    background: ${DESK}; color: ${INK};
    border: 3px solid ${INK}; box-shadow: 0 4px 0 ${INK};
    display: flex; align-items: center; justify-content: center;
    transition: transform 0.2s;
  }
  .tm-arrow:hover { transform: scale(1.1); }
  .tm-arrow:active { transform: translateY(3px); box-shadow: 0 1px 0 ${INK}; }
  .tm-dots { display: flex; gap: 8px; align-items: center; }
  .tm-dot {
    width: 14px; height: 14px; padding: 0; cursor: pointer; border-radius: 7px;
    background: #fff; border: 2.5px solid ${INK};
    transition: width 0.3s, background 0.3s;
  }
  .tm-dot-on { width: 34px; background: ${GREEN}; }

  .tm-arrow:focus-visible, .tm-dot:focus-visible {
    outline: 3px solid #fff; outline-offset: 3px;
  }

  @keyframes tm-bob { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-8px); } }
  .tm-bob { animation: tm-bob 3.4s ease-in-out infinite; }

  /* ---------- responsive ---------- */
  @media (max-width: 900px) {
    .tm-grid { grid-template-columns: 1fr !important; max-width: 520px; margin-left: auto; margin-right: auto; }
    .tm-card, .tm-card-center { transform: none; }
    .tm-card:hover, .tm-card-center:hover { transform: translateY(-4px); }
  }
  @media (max-width: 480px) {
    .tm-dot-on { width: 26px; }
    .tm-dots { gap: 6px; }
  }
  @media (prefers-reduced-motion: reduce) {
    .tm-bob { animation: none !important; }
    .tm-card, .tm-arrow, .tm-dot { transition: none; }
  }
`;