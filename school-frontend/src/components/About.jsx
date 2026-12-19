import { RiCheckLine, RiPlayFill, RiStarFill } from "react-icons/ri";
import { useState, useEffect } from "react";
import api from "@/lib/api";
import { optimizeImage } from "@/lib/cloudinary";

const highlights = [
  "Value-Based Education",
  "Experienced Faculty",
  "Inclusive Environment",
  "Parent Partnership",
];

// Same palette as the Hero / Navbar
const NAVY   = "#1F2A44";
const INK    = "#2B2A4C";
const GREEN  = "#3DBE6B";
const ORANGE = "#E8571F";
const DESK   = "#FFD84A";
const CREAM  = "#FFF8E1";
const FONT   = "'Fredoka', 'Baloo 2', 'Comic Sans MS', system-ui, sans-serif";

const NOTE_BG = ["#FFF3A3", "#FFC9D6", "#BFE8FF", "#C8F2C2"];

// Scalloped edge (same shape as the top bar in the Navbar)
const SCALLOP = "M0 0 H1200 V4" + "q-25 22-50 0".repeat(24) + "Z";

function MiniKid({ skin, hair, style }) {
  return (
    <svg viewBox="0 0 32 32" width="30" height="30" style={style} aria-hidden="true">
      <circle cx="16" cy="16" r="14" fill={skin} stroke={INK} strokeWidth="2" />
      <path d="M4 15 C4 4 28 4 28 15 C24 10 8 10 4 15Z" fill={hair} stroke={INK} strokeWidth="1.5" strokeLinejoin="round" />
      <circle cx="11.5" cy="18" r="1.7" fill={INK} />
      <circle cx="20.5" cy="18" r="1.7" fill={INK} />
      <path d="M12 22 Q16 25.5 20 22" stroke={INK} strokeWidth="1.6" fill="none" strokeLinecap="round" />
    </svg>
  );
}

export default function About() {
  const [features, setFeatures] = useState([]);
  const [aboutImgError, setAboutImgError] = useState(false);

  useEffect(() => {
    api.get('/about/features')
      .then(({ data }) => setFeatures(data.features))
      .catch(() => {});
  }, []);

  return (
    <section id="about" className="ab-section" style={{ fontFamily: FONT }}>

      {/* scalloped yellow edge continues from the hero */}
      <svg className="ab-scallop" aria-hidden="true" viewBox="0 0 1200 22" preserveAspectRatio="none">
        <path d={SCALLOP} fill={DESK} />
      </svg>

      {/* background doodles */}
      <svg className="ab-doodle ab-bob" aria-hidden="true" viewBox="-20 -20 40 40" style={{ left: "3%", top: "14%", width: 34 }}>
        <polygon points="0,-16 4,-5 16,-5 6,2 10,14 0,7 -10,14 -6,2 -16,-5 -4,-5" fill="none" stroke={ORANGE} strokeWidth="2.5" strokeLinejoin="round" />
      </svg>
      <svg className="ab-doodle ab-bob" aria-hidden="true" viewBox="-20 -34 56 56" style={{ right: "3%", top: "46%", width: 46, animationDelay: "-1.4s" }}>
        <path d="M0 0 C0 -14 18 -14 18 0 C18 20 -14 20 -14 -2 C-14 -28 28 -28 28 4" fill="none" stroke={GREEN} strokeWidth="3" strokeLinecap="round" />
      </svg>

      <div className="ab-inner">

        {/* ── Top Grid ─────────────────────────────────── */}
        <div className="ab-grid">

          {/* Left: Text */}
          <div className="ab-text">
            <div className="ab-tag">About Our School</div>

            <h2 className="ab-title">
              Building Bright Futures<br />
              <span className="ab-hl">
                Since 2002
                <svg viewBox="0 0 260 14" preserveAspectRatio="none" aria-hidden="true">
                  <path d="M2 8 Q40 2 70 8 T140 7 T200 8 T258 5" fill="none" stroke={ORANGE} strokeWidth="4" strokeLinecap="round" />
                </svg>
              </span>
            </h2>

            <p className="ab-p">
              Orchids International School is a premier educational institution committed to delivering
              a balanced curriculum that fosters intellectual curiosity, emotional intelligence, and
              social responsibility.
            </p>
            <p className="ab-p">
              Our unique pedagogy — "The Orchids Way" — combines traditional academic rigour with
              modern pedagogical practices to create a learning experience that is engaging, inclusive,
              and future-ready.
            </p>

            <div className="ab-highlights">
              {highlights.map(item => (
                <div key={item} className="ab-hi">
                  <span className="ab-check">
                    <RiCheckLine />
                  </span>
                  {item}
                </div>
              ))}
            </div>

            <div className="ab-actions">
              <a href="#contact" className="ab-btn"
                onMouseEnter={e => e.currentTarget.style.transform = "scale(1.05)"}
                onMouseLeave={e => e.currentTarget.style.transform = "scale(1)"}
              >
                Learn More About Us
              </a>
              <a href="#gallery" className="ab-tour">
                <span className="ab-play"><RiPlayFill /></span>
                Take a School Tour
              </a>
            </div>
          </div>

          {/* Right: Photo on colourful shapes */}
          <div className="ab-visual">
            <svg className="ab-shapes" viewBox="0 0 500 520" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
              <circle cx="250" cy="262" r="222" fill="none" stroke={INK} strokeOpacity="0.18" strokeWidth="2" strokeDasharray="3 9" strokeLinecap="round" />
              <polygon points="250,130 478,62 478,336 332,404" fill={GREEN} stroke={INK} strokeWidth="4" strokeLinejoin="round" />
              <polygon points="338,262 486,232 486,462 384,474" fill={ORANGE} stroke={INK} strokeWidth="4" strokeLinejoin="round" />
              <circle cx="84" cy="472" r="44" fill={DESK} stroke={INK} strokeWidth="4" />
            </svg>

            <div className="ab-photo">
              <span className="ab-tape ab-tape-l" />
              <span className="ab-tape ab-tape-r" />
              {aboutImgError ? (
                <div className="ab-photo-fallback">School Photo</div>
              ) : (
                <img
                  src={optimizeImage(
                    "https://res.cloudinary.com/dnubtrt0q/image/upload/v1777394005/20241129_112922_na3eyd.heic",
                    { width: 900 }
                  )}
                  alt="School campus"
                  width={900}
                  height={420}
                  loading="lazy"
                  decoding="async"
                  style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                  onError={() => setAboutImgError(true)}
                />
              )}
            </div>

            {/* floating stickers */}
            <div className="ab-float ab-check-badge" aria-hidden="true">
              <RiCheckLine />
            </div>

            <div className="ab-float ab-years" style={{ animationDelay: "-1s" }}>
              <b>24+</b>
              Years of<br />Excellence
            </div>

            <div className="ab-float ab-kids-card" style={{ animationDelay: "-2s" }}>
              <div className="ab-avatars">
                <MiniKid skin="#F5C28E" hair="#6B3E1E" />
                <MiniKid skin="#E9B07A" hair="#1B1B2F" style={{ marginLeft: -9 }} />
                <MiniKid skin="#F5C28E" hair="#E8731A" style={{ marginLeft: -9 }} />
              </div>
              <div>
                <b>500+</b>
                <span>Happy Students</span>
              </div>
            </div>

            <div className="ab-float ab-abc" style={{ animationDelay: "-.6s" }} aria-hidden="true">ABC</div>
            <RiStarFill className="ab-float ab-star" aria-hidden="true" style={{ animationDelay: "-1.7s" }} />
          </div>
        </div>

        {/* ── Features Grid ─────────────────────────────── */}
        {features.length > 0 && (
          <div className="ab-features">
            {features.map((f, i) => (
              <div key={f._id ?? i} className="flip-card">
                <div className="flip-card-inner">

                  {/* FRONT */}
                  <div className="flip-card-front" style={{
                    backgroundImage: `url(${optimizeImage(f.imageUrl, { width: 500, height: 400 })})`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                  }}>
                    <div style={{
                      position: "absolute", inset: 0,
                      background: "linear-gradient(to top, rgba(31,42,68,0.82) 35%, rgba(31,42,68,0.05) 100%)",
                    }} />
                    <div style={{
                      position: "absolute", bottom: "18px",
                      left: 0, right: 0, textAlign: "center", zIndex: 2,
                    }}>
                      <h3 style={{
                        fontFamily: FONT,
                        fontWeight: 700, color: "#fff", fontSize: "19px",
                        margin: 0, textShadow: "0 2px 6px rgba(0,0,0,0.5)",
                      }}>{f.title}</h3>
                    </div>
                  </div>

                  {/* BACK: sticky note */}
                  <div className="flip-card-back" style={{ background: NOTE_BG[i % NOTE_BG.length] }}>
                    <span className="ab-note-tape" />
                    <h3 style={{
                      fontFamily: FONT,
                      fontWeight: 700, color: NAVY,
                      fontSize: "19px", marginBottom: "10px",
                    }}>{f.title}</h3>
                    <p style={{ color: INK, fontSize: "14.5px", fontWeight: 500, lineHeight: 1.6, margin: 0 }}>{f.desc}</p>
                  </div>

                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fredoka:wght@400;500;600;700&display=swap');

        .ab-section {
          position: relative; overflow: hidden;
          background: ${CREAM};
          padding: clamp(56px, 8vw, 96px) clamp(16px, 5vw, 24px) clamp(48px, 7vw, 80px);
        }
        .ab-scallop { position: absolute; top: -1px; left: 0; width: 100%; height: 14px; z-index: 1; }
        .ab-doodle { position: absolute; pointer-events: none; z-index: 0; }
        .ab-inner { position: relative; z-index: 2; max-width: 1200px; margin: 0 auto; }

        .ab-grid {
          display: grid; grid-template-columns: 1fr 1fr; gap: 56px; align-items: center;
          margin-bottom: clamp(48px, 7vw, 88px);
        }

        /* ---------- text ---------- */
        .ab-tag {
          display: inline-block; background: ${ORANGE}; color: #fff;
          border: 2.5px solid ${INK}; border-radius: 30px; padding: 5px 18px;
          font-size: 14px; font-weight: 600; letter-spacing: 0.5px;
          transform: rotate(-2deg); margin-bottom: 20px;
          box-shadow: 0 3px 0 ${INK};
        }
        .ab-title {
          font-family: ${FONT}; font-weight: 700; color: ${NAVY};
          font-size: clamp(30px, 4.4vw, 54px); line-height: 1.15; margin: 0 0 22px;
        }
        .ab-hl { position: relative; display: inline-block; color: ${ORANGE}; }
        .ab-hl svg { position: absolute; left: 0; bottom: -8px; width: 100%; height: 12px; }
        .ab-p {
          font-size: clamp(15px, 1.4vw, 17px); font-weight: 500; color: #4A4A68;
          line-height: 1.75; margin: 0 0 14px; max-width: 540px;
        }
        .ab-highlights {
          display: grid; grid-template-columns: 1fr 1fr; gap: 14px 18px;
          margin: 26px 0 32px; max-width: 540px;
        }
        .ab-hi {
          display: flex; align-items: center; gap: 10px;
          font-size: clamp(14px, 1.3vw, 16px); font-weight: 600; color: ${NAVY};
        }
        .ab-check {
          width: 26px; height: 26px; border-radius: 50%; flex-shrink: 0;
          background: ${GREEN}; color: #fff; border: 2.5px solid ${INK};
          display: flex; align-items: center; justify-content: center; font-size: 14px;
        }
        .ab-actions { display: flex; align-items: center; gap: 22px; flex-wrap: wrap; }
        .ab-btn {
          display: inline-block; background: ${GREEN}; color: #fff;
          padding: 12px 28px; border-radius: 50px;
          font-weight: 600; font-size: 16px; text-decoration: none;
          border: 3px solid ${INK}; box-shadow: 0 5px 0 ${INK};
          transition: transform 0.2s;
        }
        .ab-tour {
          display: inline-flex; align-items: center; gap: 10px;
          color: ${NAVY}; font-weight: 600; font-size: 16px; text-decoration: none;
        }
        .ab-play {
          width: 46px; height: 46px; border-radius: 50%;
          background: ${ORANGE}; color: #fff; font-size: 22px;
          border: 3px solid ${INK}; box-shadow: 0 4px 0 ${INK};
          display: flex; align-items: center; justify-content: center;
          transition: transform 0.2s;
        }
        .ab-tour:hover .ab-play { transform: scale(1.1); }

        /* ---------- visual ---------- */
        .ab-visual { position: relative; height: 520px; --ph: 400px; }
        .ab-shapes { position: absolute; inset: 0; width: 100%; height: 100%; }
        .ab-photo {
          position: absolute; left: 6%; top: 56px; width: 66%; height: var(--ph);
          border: 4px solid ${INK}; border-radius: 26px; background: #fff;
          box-shadow: 9px 9px 0 ${INK}; transform: rotate(-2deg);
          overflow: visible;
        }
        .ab-photo img, .ab-photo-fallback { border-radius: 22px; }
        .ab-photo > img { width: 100%; height: 100%; }
        .ab-photo-fallback {
          width: 100%; height: 100%; background: #3F8EFC; color: rgba(255,255,255,0.85);
          display: flex; align-items: center; justify-content: center; font-size: 16px; font-weight: 600;
        }
        .ab-tape {
          position: absolute; top: -14px; width: 70px; height: 22px; z-index: 3;
          background: rgba(255,255,255,0.8); border: 1.5px solid rgba(43,42,76,0.25);
        }
        .ab-tape-l { left: 14%; transform: rotate(-8deg); }
        .ab-tape-r { right: 14%; transform: rotate(7deg); }

        .ab-float { position: absolute; z-index: 4; animation: ab-bob 3.4s ease-in-out infinite; }
        .ab-check-badge {
          left: -2%; top: 24px; width: 64px; height: 64px; border-radius: 50%;
          background: ${DESK}; border: 3.5px solid ${INK}; box-shadow: 0 4px 0 ${INK};
          display: flex; align-items: center; justify-content: center; font-size: 32px; color: ${INK};
        }
        .ab-years {
          right: 2%; top: 4px; width: 118px; padding: 16px 12px 12px;
          background: #FFF3A3; color: ${INK}; font-size: 14px; font-weight: 600; line-height: 1.25;
          box-shadow: 3px 4px 0 rgba(43,42,76,0.25); transform: rotate(4deg);
        }
        .ab-years b { display: block; font-size: 34px; font-weight: 700; line-height: 1.05; }
        .ab-years::before {
          content: ""; position: absolute; top: -7px; left: 50%; margin-left: -24px;
          width: 48px; height: 13px; background: rgba(255,255,255,0.7); border: 1px solid rgba(43,42,76,0.15);
        }
        .ab-kids-card {
          right: 0; bottom: 38px; display: flex; align-items: center; gap: 12px;
          background: #fff; border: 3px solid ${INK}; border-radius: 18px;
          padding: 10px 16px 10px 12px; box-shadow: 0 5px 0 ${INK};
        }
        .ab-avatars { display: flex; }
        .ab-kids-card b { display: block; font-size: 20px; font-weight: 700; color: ${NAVY}; line-height: 1.1; }
        .ab-kids-card span { font-size: 13px; font-weight: 500; color: #5b6477; }
        .ab-abc {
          left: 2%; bottom: 56px; width: 62px; height: 62px; border-radius: 12px;
          background: #3F8EFC; color: #fff; border: 3px solid ${INK}; box-shadow: 0 4px 0 ${INK};
          display: flex; align-items: center; justify-content: center;
          font-size: 17px; font-weight: 700; transform: rotate(-9deg);
        }
        .ab-star { left: 70%; top: 2px; font-size: 30px; color: ${ORANGE}; }

        /* ---------- features ---------- */
        .ab-features { display: grid; grid-template-columns: repeat(3, 1fr); gap: 26px; }
        .flip-card { height: 220px; perspective: 1000px; cursor: pointer; }
        .flip-card-inner {
          position: relative; width: 100%; height: 100%;
          transition: transform 1.1s cubic-bezier(0.4, 0.2, 0.2, 1);
          transform-style: preserve-3d;
        }
        .flip-card:hover .flip-card-inner { transform: rotateY(180deg); }
        .flip-card-front, .flip-card-back {
          position: absolute; width: 100%; height: 100%;
          backface-visibility: hidden; -webkit-backface-visibility: hidden;
          overflow: hidden; border-radius: 18px;
          border: 3px solid ${INK}; box-shadow: 0 6px 0 ${INK};
        }
        .flip-card-front { z-index: 2; }
        .flip-card-back {
          transform: rotateY(180deg);
          display: flex; flex-direction: column; align-items: center; justify-content: center;
          padding: 28px 20px 22px; text-align: center; overflow: visible;
        }
        .ab-note-tape {
          position: absolute; top: -12px; left: 50%; margin-left: -28px;
          width: 56px; height: 18px; background: rgba(255,255,255,0.75);
          border: 1px solid rgba(43,42,76,0.2);
        }

        @keyframes ab-bob { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-8px); } }
        .ab-bob { animation: ab-bob 3.4s ease-in-out infinite; }
        .ab-years { animation-name: ab-bob-tilt; }
        @keyframes ab-bob-tilt {
          0%, 100% { transform: rotate(4deg) translateY(0); }
          50%      { transform: rotate(5.5deg) translateY(-8px); }
        }
        .ab-abc { animation-name: ab-bob-abc; }
        @keyframes ab-bob-abc {
          0%, 100% { transform: rotate(-9deg) translateY(0); }
          50%      { transform: rotate(-6deg) translateY(-8px); }
        }

        /* ---------- responsive ---------- */
        @media (max-width: 900px) {
          .ab-grid { grid-template-columns: 1fr; gap: 44px; }
          .ab-visual { height: 460px; --ph: 340px; max-width: 520px; width: 100%; margin: 0 auto; }
          .ab-features { grid-template-columns: repeat(2, 1fr); }
        }
        @media (max-width: 520px) {
          .ab-highlights { grid-template-columns: 1fr; }
          .ab-visual { height: 400px; --ph: 290px; }
          .ab-years { width: 100px; }
          .ab-kids-card b { font-size: 17px; }
          .ab-features { grid-template-columns: 1fr; }
          .flip-card { height: 190px; }
        }
        @media (max-width: 400px) {
          .flip-card { height: 170px; }
        }
        @media (prefers-reduced-motion: reduce) {
          .ab-float, .ab-bob { animation: none !important; }
          .flip-card-inner { transition: none; }
        }
      `}</style>
    </section>
  );
}