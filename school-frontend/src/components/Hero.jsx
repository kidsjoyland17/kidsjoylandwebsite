import { useState, useEffect, useRef, useId } from "react";
import { RiArrowRightLine, RiCompassDiscoverLine } from "react-icons/ri";
import api from "@/lib/api";

const stats = [
  { number: "500+", label: "Happy Students" },
  { number: "24+",  label: "Years of Excellence" },
  { number: "20+",  label: "Expert Faculty" },
  { number: "5+",   label: "Awards Won" },
];

const DEFAULT_TITLE     = "Nurturing Tomorrow's";
const DEFAULT_HIGHLIGHT = "Global Leaders";
const DEFAULT_SUBTITLE  = "A world-class education that blends academic brilliance with holistic development, shaping confident, compassionate, and curious minds.";

const NAVY   = "#1F2A44";
const INK    = "#2B2A4C"; // cartoon outline colour
const GREEN  = "#3DBE6B";
const ORANGE = "#E8571F";
const DESK   = "#FFD84A";
const FONT   = "'Fredoka', 'Baloo 2', 'Comic Sans MS', system-ui, sans-serif";

const SKIN_A = "#F5C28E";
const SKIN_B = "#E9B07A";

const OL = { stroke: INK, strokeWidth: 2.5, strokeLinejoin: "round" };

const PHRASES = [
  "Why is the sky blue?",
  "What's 2 + 2?",
  "Let's read together!",
  "Can we paint today?",
];

// [left page, right page, turning page] for each reading girl
const STUDY = [
  ["A B C", "1 2 3", "2 + 2 = 4"],
  ["H2O",   "π r²",  "E = mc²"],
];

const NOTE_STYLES = [
  { bg: "#FFF3A3", r: -4 },
  { bg: "#FFC9D6", r: 3 },
  { bg: "#BFE8FF", r: 2 },
  { bg: "#C8F2C2", r: -3 },
];

const FLAGS = ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K", "L"];
const FLAG_COLORS = ["#E63946", "#3F8EFC", GREEN, "#F28C28", "#9B5DE5"];

/* ─── Lens Component (title text) ────────────────────────────────────── */
const LENS_RGB  = [0.91, 0.28, 0.17];
const LENS_FILL = "rgba(255,255,255,0.40)";

function DistortText({ text, color = NAVY }) {
  const wrapRef             = useRef(null);
  const [pos, setPos]       = useState({ x: 0, y: 0 });
  const [active, setActive] = useState(false);
  const rawId  = useId();
  const uid    = "l" + rawId.replace(/[^a-zA-Z0-9]/g, ""); // sanitize for use in url(#id) refs
  const LENS_R = 60;
  const [r, g, b] = LENS_RGB;

  const onMove = (e) => {
    const rect = wrapRef.current.getBoundingClientRect();
    setPos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  return (
    <span
      ref={wrapRef}
      onMouseEnter={() => setActive(true)}
      onMouseLeave={() => setActive(false)}
      onMouseMove={onMove}
      style={{ position: "relative", display: "inline-block", cursor: "none", whiteSpace: "nowrap" }}
    >
      <span style={{ color }}>{text}</span>

      {active && (
        <svg
          aria-hidden="true"
          style={{
            position: "absolute", top: 0, left: 0,
            width: "100%", height: "100%",
            pointerEvents: "none", overflow: "visible",
          }}
        >
          <defs>
            <filter id={`${uid}-f`} x="-10%" y="-10%" width="120%" height="120%" colorInterpolationFilters="sRGB">
              <feColorMatrix
                type="matrix"
                values={`0 0 0 0 ${r}   0 0 0 0 ${g}   0 0 0 0 ${b}   0 0 0 1 0`}
              />
            </filter>
            <clipPath id={`${uid}-clip`}>
              <circle cx={pos.x} cy={pos.y} r={LENS_R} />
            </clipPath>
          </defs>
          <foreignObject
            x="0" y="0" width="100%" height="100%"
            clipPath={`url(#${uid}-clip)`} filter={`url(#${uid}-f)`}
            style={{ overflow: "visible" }}
          >
            <div xmlns="http://www.w3.org/1999/xhtml" style={{
              width: "100%", height: "100%",
              display: "flex", alignItems: "center",
              justifyContent: "flex-start", pointerEvents: "none",
            }}>
              <span style={{
                fontSize: "inherit", fontFamily: "inherit",
                fontWeight: "inherit", lineHeight: "inherit",
                letterSpacing: "inherit", whiteSpace: "nowrap",
                color: "#000",
              }}>
                {text}
              </span>
            </div>
          </foreignObject>
          <circle
            cx={pos.x} cy={pos.y} r={LENS_R}
            fill={LENS_FILL}
            stroke="rgba(31,42,68,0.55)" strokeWidth="1.5"
          />
          <ellipse
            cx={pos.x - LENS_R * 0.25} cy={pos.y - LENS_R * 0.3}
            rx={LENS_R * 0.28} ry={LENS_R * 0.12}
            fill="rgba(255,255,255,0.55)"
            transform={`rotate(-35, ${pos.x - LENS_R * 0.25}, ${pos.y - LENS_R * 0.3})`}
          />
        </svg>
      )}
    </span>
  );
}

/* ─── Small decorations ──────────────────────────────────────────────── */
function Pencil({ className }) {
  return (
    <svg className={className} viewBox="0 0 40 14" aria-hidden="true">
      <path d="M2 7 L10 2 H36 V12 H10Z" fill="#F7C531" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <path d="M2 7 L10 2 V12Z" fill={SKIN_A} stroke={INK} strokeWidth="2" strokeLinejoin="round" />
    </svg>
  );
}

function Bunting() {
  const n = FLAGS.length;
  return (
    <div className="eh-bunting" aria-hidden="true">
      <svg viewBox="0 0 100 40" preserveAspectRatio="none">
        <path d="M0 3 Q50 17 100 3" fill="none" stroke={INK} strokeWidth="2.5" vectorEffect="non-scaling-stroke" />
      </svg>
      <div className="eh-flags">
        {FLAGS.map((letter, i) => {
          const t = (i + 0.5) / n;
          const y = (3 + 28 * t * (1 - t)) * 1.1 - 1;
          return (
            <svg
              key={letter}
              className="eh-flag"
              viewBox="0 0 28 30"
              style={{ marginTop: `${y}px`, animationDelay: `${-(i % 5) * 0.55}s` }}
            >
              <polygon points="2,2 26,2 14,27" fill={FLAG_COLORS[i % FLAG_COLORS.length]} stroke={INK} strokeWidth="2" strokeLinejoin="round" />
              <text x="14" y="14" textAnchor="middle" fontSize="12" fontWeight="600" fill="#fff" style={{ fontFamily: FONT }}>{letter}</text>
            </svg>
          );
        })}
      </div>
    </div>
  );
}

function DeskProps() {
  const cont = (dx) => (
    <g fill="#59B94F" stroke="#2B7A3A" strokeWidth="1.5" transform={`translate(${dx} 0)`}>
      <path d="M20 40 Q30 30 42 38 Q46 50 36 56 Q26 54 20 40Z" />
      <path d="M56 62 Q68 54 76 64 Q74 78 62 76 Q54 72 56 62Z" />
      <path d="M62 30 Q76 26 84 36 Q78 44 66 42Z" />
    </g>
  );
  return (
    <svg className="eh-desk" viewBox="0 0 150 110" aria-hidden="true">
      <defs><clipPath id="eh-globe-clip"><circle cx="50" cy="52" r="36" /></clipPath></defs>
      {/* globe */}
      <line x1="50" y1="86" x2="50" y2="98" stroke={INK} strokeWidth="4" />
      <rect x="30" y="98" width="40" height="9" rx="3" fill="#8B5A2B" {...OL} />
      <circle cx="50" cy="52" r="36" fill="#5BB8F5" />
      <g clipPath="url(#eh-globe-clip)">
        <g className="eh-globe">{cont(0)}{cont(100)}{cont(200)}</g>
      </g>
      <ellipse cx="38" cy="38" rx="9" ry="5" fill="#fff" opacity=".45" transform="rotate(-35 38 38)" />
      <circle cx="50" cy="52" r="36" fill="none" stroke={INK} strokeWidth="3" />
      {/* pencil cup */}
      <g strokeLinecap="round">
        <line x1="107" y1="76" x2="103" y2="54" stroke={INK} strokeWidth="8" />
        <line x1="107" y1="76" x2="103" y2="54" stroke="#F7C531" strokeWidth="4.5" />
        <line x1="115" y1="76" x2="116" y2="48" stroke={INK} strokeWidth="8" />
        <line x1="115" y1="76" x2="116" y2="48" stroke="#3F8EFC" strokeWidth="4.5" />
        <line x1="123" y1="76" x2="129" y2="56" stroke={INK} strokeWidth="8" />
        <line x1="123" y1="76" x2="129" y2="56" stroke={GREEN} strokeWidth="4.5" />
      </g>
      <rect x="100" y="74" width="30" height="32" rx="5" fill="#E63946" {...OL} />
      <rect x="107" y="84" width="16" height="9" rx="2" fill="#fff" opacity=".85" />
    </svg>
  );
}

/* ─── Shared kid parts (defined once, reused with <use>) ─────────────── */
function KidDefs() {
  return (
    <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true" focusable="false">
      <defs>
        <g id="eh-head">
          <circle cx="58"  cy="80" r="9" fill="var(--skin)" {...OL} />
          <circle cx="142" cy="80" r="9" fill="var(--skin)" {...OL} />
          <circle cx="100" cy="75" r="42" fill="var(--skin)" {...OL} />
          <circle cx="76"  cy="90" r="7" fill="#FF8FA3" opacity="0.55" />
          <circle cx="124" cy="90" r="7" fill="#FF8FA3" opacity="0.55" />
          <ellipse className="eh-blink" cx="84"  cy="76" rx="5" ry="7" fill={INK} />
          <ellipse className="eh-blink" cx="116" cy="76" rx="5" ry="7" fill={INK} />
          <circle cx="86"  cy="73" r="2" fill="#fff" />
          <circle cx="118" cy="73" r="2" fill="#fff" />
          <path d="M88 93 Q100 105 112 93" stroke={INK} strokeWidth="3.5" strokeLinecap="round" fill="none" />
        </g>

        <g id="eh-arm">
          <line x1="0" y1="0" x2="0" y2="50" stroke={INK} strokeWidth="18" strokeLinecap="round" />
          <line x1="0" y1="0" x2="0" y2="14" stroke={INK} strokeWidth="23" strokeLinecap="round" />
          <line x1="0" y1="0" x2="0" y2="50" stroke="var(--skin)" strokeWidth="13" strokeLinecap="round" />
          <line x1="0" y1="0" x2="0" y2="14" stroke="var(--sleeve)" strokeWidth="18" strokeLinecap="round" />
          <circle cx="0" cy="54" r="9" fill="var(--skin)" {...OL} />
        </g>

        <g id="eh-book">
          <polygon points="30,132 115,146 200,132 200,188 115,202 30,188" fill="var(--cover)" {...OL} />
          <polygon points="36,132 115,146 115,194 36,180" fill="#FFF8E7" />
          <polygon points="194,132 115,146 115,194 194,180" fill="#FFFFFF" />
          <line x1="115" y1="146" x2="115" y2="194" stroke="#D9CBA4" strokeWidth="2" />
        </g>
      </defs>
    </svg>
  );
}

function ArmUse({ x, y, angle, amp = 6, sleeve, delay = 0 }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <g
        className="eh-sway"
        style={{ "--a": `${angle}deg`, "--amp": `${amp}deg`, animationDelay: `${-delay}s` }}
      >
        <use href="#eh-arm" style={{ "--sleeve": sleeve }} />
      </g>
    </g>
  );
}

/* ─── Left group: a waving girl + a thinking boy ─────────────────────── */
function WavingGirl() {
  return (
    <g style={{ "--skin": SKIN_A }}>
      <rect x="78"  y="186" width="20" height="66" rx="10" fill={SKIN_A} {...OL} />
      <rect x="102" y="186" width="20" height="66" rx="10" fill={SKIN_A} {...OL} />
      <rect x="68" y="178" width="64" height="40" rx="14" fill="#3F8EFC" {...OL} />
      <ellipse cx="84"  cy="258" rx="18" ry="9" fill="#F28C28" {...OL} />
      <ellipse cx="116" cy="258" rx="18" ry="9" fill="#F28C28" {...OL} />
      <rect x="66" y="118" width="68" height="82" rx="26" fill="#7ED957" {...OL} />

      <ArmUse x={68}  y={130} angle={100}  amp={8} sleeve="#7ED957" delay={0.3} />
      <ArmUse x={132} y={130} angle={-100} amp={8} sleeve="#7ED957" delay={0.7} />

      <g className="eh-nod" style={{ transformOrigin: "100px 118px" }}>
        <use href="#eh-head" />
        {[[56, 104], [52, 122], [50, 140], [144, 104], [148, 122], [150, 140]].map(([cx, cy], i) => (
          <circle key={i} cx={cx} cy={cy} r="8" fill="#8B5A2B" stroke={INK} strokeWidth="2" />
        ))}
        <path
          d="M56 78 C52 34 80 26 100 26 C124 26 150 36 144 78 C140 58 128 46 100 46 C74 46 60 58 56 78Z"
          fill="#8B5A2B" {...OL}
        />
        <circle cx="50"  cy="152" r="5" fill="#E63946" stroke={INK} strokeWidth="1.5" />
        <circle cx="150" cy="152" r="5" fill="#E63946" stroke={INK} strokeWidth="1.5" />
      </g>
    </g>
  );
}

function ThinkingBoy() {
  return (
    <g style={{ "--skin": SKIN_B }}>
      <rect x="78"  y="186" width="20" height="66" rx="10" fill={SKIN_B} {...OL} />
      <rect x="102" y="186" width="20" height="66" rx="10" fill={SKIN_B} {...OL} />
      <rect x="68" y="178" width="64" height="40" rx="14" fill="#FF7F50" {...OL} />
      <ellipse cx="84"  cy="258" rx="18" ry="9" fill="#3F8EFC" {...OL} />
      <ellipse cx="116" cy="258" rx="18" ry="9" fill="#3F8EFC" {...OL} />
      <rect x="66" y="118" width="68" height="82" rx="26" fill="#9B5DE5" {...OL} />

      <ArmUse x={68} y={130} angle={6} amp={3} sleeve="#9B5DE5" delay={1.1} />

      <g className="eh-nod" style={{ transformOrigin: "100px 118px", animationDelay: "-1.1s" }}>
        <use href="#eh-head" />
        <path
          d="M57 74 C54 34 82 28 100 28 C122 28 148 36 143 74 C130 56 112 50 98 52 C82 54 66 58 57 74Z"
          fill="#1B1B2F" {...OL}
        />
        {/* hand on chin */}
        <path d="M132 132 L150 168 L116 118" stroke={INK} strokeWidth="18" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <line x1="132" y1="132" x2="139" y2="147" stroke={INK} strokeWidth="23" strokeLinecap="round" />
        <path d="M132 132 L150 168 L116 118" stroke={SKIN_B} strokeWidth="13" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <line x1="132" y1="132" x2="139" y2="147" stroke="#9B5DE5" strokeWidth="18" strokeLinecap="round" />
        <circle cx="116" cy="116" r="9" fill={SKIN_B} {...OL} />
      </g>
    </g>
  );
}

function KidsLeft() {
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setIdx(i => (i + 1) % PHRASES.length), 3200);
    return () => clearInterval(t);
  }, []);

  return (
    <svg className="eh-kids-left" viewBox="0 -50 440 330" aria-hidden="true">
      <WavingGirl />
      <g transform="translate(210 0)">
        <ThinkingBoy />
        {/* speech bubble */}
        <g key={idx} className="eh-pop" style={{ transformOrigin: "100px 20px" }}>
          <rect x="0" y="-48" width="200" height="47" rx="23" fill="#fff" stroke={NAVY} strokeWidth="2.5" />
          <path d="M88 -1 L112 -1 L96 20 Z" fill="#fff" stroke={NAVY} strokeWidth="2.5" strokeLinejoin="round" />
          <rect x="86" y="-4" width="28" height="6" fill="#fff" />
          <text x="100" y="-17" textAnchor="middle" fontSize="17" fontWeight="600" fill={NAVY} style={{ fontFamily: FONT }}>
            {PHRASES[idx]}
          </text>
        </g>
      </g>
    </svg>
  );
}

/* ─── Right group: two girls reading ─────────────────────────────────── */
function CurlyHair({ color }) {
  const pts = [[62, 56], [74, 38], [96, 30], [120, 32], [140, 46], [146, 64]];
  return (
    <g>
      {pts.map(([x, y], i) => <circle key={`o${i}`} cx={x} cy={y} r="19.5" fill={INK} />)}
      {pts.map(([x, y], i) => <circle key={`f${i}`} cx={x} cy={y} r="17" fill={color} />)}
      <path d="M58 70 C58 40 142 40 142 70 C128 56 72 56 58 70Z" fill={color} />
      {/* bow */}
      <g stroke={INK} strokeWidth="2" strokeLinejoin="round">
        <path d="M138 26 L156 16 L156 36Z M138 26 L120 16 L120 36Z" fill="#FF8FA3" />
        <circle cx="138" cy="26" r="5" fill="#E63946" />
      </g>
    </g>
  );
}

function PuffHair() {
  return (
    <g>
      <ellipse cx="54"  cy="92" rx="10" ry="22" fill="#1B1B2F" stroke={INK} strokeWidth="2" />
      <ellipse cx="146" cy="92" rx="10" ry="22" fill="#1B1B2F" stroke={INK} strokeWidth="2" />
      <path
        d="M54 90 C46 30 90 22 100 22 C112 22 154 30 146 90 C142 62 128 46 100 46 C72 46 58 62 54 90Z"
        fill="#1B1B2F" {...OL}
      />
      <path d="M58 54 Q100 30 142 54" stroke="#E63946" strokeWidth="7" fill="none" strokeLinecap="round" />
    </g>
  );
}

function ReaderGirl({ skin, shirt, cover, hair, texts, delay = 0 }) {
  const d = { animationDelay: `${-delay}s` };
  return (
    <g style={{ "--skin": skin }}>
      <rect x="82" y="100" width="66" height="92" rx="26" fill={shirt} {...OL} />
      <g className="eh-nod" style={{ transformOrigin: "115px 108px", ...d }}>
        <g transform="translate(15 -13)">
          <use href="#eh-head" />
          {hair}
        </g>
      </g>

      {/* open book with study text */}
      <use href="#eh-book" style={{ "--cover": cover }} />
      <circle cx="50"  cy="178" r="9" fill={skin} {...OL} />
      <circle cx="180" cy="178" r="9" fill={skin} {...OL} />
      <text className="eh-study" transform="translate(75 163) rotate(10)">{texts[0]}</text>
      <text className="eh-study" transform="translate(155 163) rotate(-10)">{texts[1]}</text>
      <g className="eh-flip" style={d}>
        <polygon points="194,132 115,146 115,194 194,180" fill="#FFF8E7" stroke="#EADFC3" strokeWidth="1" />
        <text className="eh-study eh-flip-text" style={d} transform="translate(155 163) rotate(-10)">{texts[2]}</text>
      </g>
    </g>
  );
}

function KidsRight() {
  return (
    <svg className="eh-kids-right" viewBox="0 -20 470 230" aria-hidden="true">
      <g transform="translate(0 8)">
        <ReaderGirl skin={SKIN_A} shirt="#F28C28" cover="#E63946" texts={STUDY[0]} delay={0.6}
          hair={<CurlyHair color="#E8731A" />} />
      </g>
      <g transform="translate(235 8)">
        <ReaderGirl skin={SKIN_B} shirt="#3F8EFC" cover="#2E9E5B" texts={STUDY[1]} delay={1.9}
          hair={<PuffHair />} />
      </g>
    </svg>
  );
}

/* ─── Hero ───────────────────────────────────────────────────────────── */
export default function Hero() {
  const [banners, setBanners]     = useState([]);
  const [current, setCurrent]     = useState(0);
  const [animating, setAnimating] = useState(false);
  const [loading, setLoading]     = useState(true);

  useEffect(() => {
    api.get("/banners")
      .then(({ data }) => {
        const active = (data.banners || []).sort((a, b) => a.order - b.order);
        setBanners(active);
      })
      .catch(err => console.error("BANNER ERROR:", err))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    if (banners.length <= 1) return;
    const timer = setInterval(() => {
      setAnimating(true);
      setTimeout(() => {
        setCurrent(c => (c + 1) % banners.length);
        setAnimating(false);
      }, 400);
    }, 7000);
    return () => clearInterval(timer);
  }, [banners]);

  const goTo = (i) => {
    if (i === current) return;
    setAnimating(true);
    setTimeout(() => { setCurrent(i); setAnimating(false); }, 400);
  };

  if (loading) {
    return (
      <section id="home">
        <div className="eh-loading" style={{
          background: DESK,
          display: "flex", alignItems: "center", justifyContent: "center",
        }}>
          <div style={{
            width: 48, height: 48, borderRadius: "50%",
            border: "3px solid rgba(31,42,68,0.15)",
            borderTopColor: NAVY,
            animation: "spin 0.8s linear infinite",
          }} />
          <style>{`
            @keyframes spin { to { transform: rotate(360deg); } }
            .eh-loading { min-height: max(600px, calc(100vh - 300px)); }
          `}</style>
        </div>
      </section>
    );
  }

  // If no banners exist, the hero still renders with the default text
  const banner        = banners[current] || {};
  const titleText     = banner.title?.trim()     || DEFAULT_TITLE;
  const highlightText = banner.highlight?.trim() || DEFAULT_HIGHLIGHT;

  const btnBase = {
    display: "inline-flex", alignItems: "center", gap: 8,
    padding: "10px 24px", borderRadius: 50,
    fontWeight: 600, fontSize: 16, textDecoration: "none",
    border: `3px solid ${INK}`,
    boxShadow: `0 5px 0 ${INK}`,
    transition: "transform 0.2s",
    fontFamily: FONT,
  };

  return (
    <section id="home" className="eh-hero" style={{ fontFamily: FONT }}>
      <KidDefs />
      <Bunting />

      {/* Notebook page */}
      <div className="eh-page">
        <div className="eh-holes" aria-hidden="true">
          {Array.from({ length: 8 }, (_, i) => <span key={i} />)}
        </div>

        <div className="eh-planebox" aria-hidden="true">
          <svg className="eh-plane" viewBox="-6 -26 72 58" fill="#fff" stroke={INK} strokeWidth="3" strokeLinejoin="round">
            <path d="M0 0 L60 -20 L24 26 Z M24 26 L26 6 L60 -20" />
          </svg>
        </div>

        {/* Copy */}
        <div className="eh-copy" style={{
          opacity: animating ? 0 : 1,
          transform: animating ? "translateY(20px)" : "translateY(0)",
          transition: "opacity 0.4s ease, transform 0.4s ease",
        }}>
          <div key={current}>
            {banner.label && <div className="eh-tag">{banner.label}</div>}

            {/* Title: written by a pencil */}
            <h1 className="eh-title">
              <span className="eh-wr">
                <span className="eh-rv eh-rv1"><DistortText text={titleText} /></span>
                <Pencil className="eh-pn eh-pn1" />
              </span>
              <br />
              <span className="eh-wr">
                <span className="eh-rv eh-rv2"><DistortText text={highlightText} color={ORANGE} /></span>
                <Pencil className="eh-pn eh-pn2" />
                <svg className="eh-ul-svg" viewBox="0 0 260 14" preserveAspectRatio="none" aria-hidden="true">
                  <path className="eh-ul" d="M2 8 Q40 2 70 8 T140 7 T200 8 T258 5"
                    fill="none" stroke={ORANGE} strokeWidth="4" strokeLinecap="round" pathLength="220" />
                </svg>
              </span>
            </h1>

            <p className="eh-sub">{DEFAULT_SUBTITLE}</p>

            {/* CTA Buttons */}
            <div className="eh-cta">
              <a href="#about"
                style={{ ...btnBase, background: NAVY, color: "#fff" }}
                onMouseEnter={e => e.currentTarget.style.transform = "scale(1.05)"}
                onMouseLeave={e => e.currentTarget.style.transform = "scale(1)"}
              >
                <RiCompassDiscoverLine style={{ fontSize: "18px" }} />
                Discover More
              </a>
              <a href="#contact"
                style={{ ...btnBase, background: "#fff", color: NAVY }}
                onMouseEnter={e => e.currentTarget.style.transform = "scale(1.05)"}
                onMouseLeave={e => e.currentTarget.style.transform = "scale(1)"}
              >
                Apply Now
                <RiArrowRightLine style={{ fontSize: "18px" }} />
              </a>
            </div>
          </div>

          {/* Slide indicators */}
          {banners.length > 1 && (
            <div className="eh-dots">
              {banners.map((_, i) => (
                <button
                  key={i}
                  onClick={() => goTo(i)}
                  aria-label={`Show slide ${i + 1}`}
                  style={{
                    width: i === current ? 32 : 10, height: 10,
                    borderRadius: 5,
                    background: i === current ? NAVY : "rgba(31,42,68,0.3)",
                    border: "none", cursor: "pointer",
                    transition: "all 0.3s ease", padding: 0,
                  }}
                />
              ))}
            </div>
          )}
        </div>

        {/* Stats as sticky notes */}
        <div className="eh-notes">
          {stats.map((stat, i) => (
            <div
              key={i}
              className="eh-note"
              style={{
                background: NOTE_STYLES[i % NOTE_STYLES.length].bg,
                "--r": `${NOTE_STYLES[i % NOTE_STYLES.length].r}deg`,
                animationDelay: `${-i}s`,
              }}
            >
              <b>{stat.number}</b>
              {stat.label}
            </div>
          ))}
        </div>
      </div>

      {/* Classroom */}
      <div className="eh-edge" />
      <DeskProps />
      <KidsLeft />
      <KidsRight />

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fredoka:wght@400;500;600;700&display=swap');

        @keyframes spin { to { transform: rotate(360deg); } }

        /* ---------- layout ---------- */
        .eh-hero {
          /* kid sizes follow both width AND height so they stay above the fold */
          --lw: clamp(200px, min(24vw, 34vh), 350px);   /* left kids width  */
          --rw: clamp(220px, min(26vw, 37vh), 390px);   /* right kids width */
          position: relative; overflow: hidden;
          background: ${DESK};
          padding: 68px 24px 0;
        }
        .eh-page {
          position: relative; z-index: 2;
          max-width: 1100px; margin: 0 auto 64px;
          min-height: 440px;
          background: repeating-linear-gradient(#fff 0 31px, #D5E4F4 31px 32px);
          background-position: 0 14px;
          border: 2.5px solid ${INK}; border-radius: 12px;
          padding: 60px 56px calc(var(--lw) * 0.75 - 40px) 128px;
          display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: 32px;
          align-items: start;
        }
        .eh-page::before {           /* red margin line */
          content: ""; position: absolute; left: 84px; top: 0; bottom: 0;
          width: 2px; background: #F29A9A;
        }
        .eh-holes {
          position: absolute; top: -9px; left: 0; right: 0; z-index: 3;
          display: flex; justify-content: space-around; padding: 0 32px;
        }
        .eh-holes span {
          width: 14px; height: 14px; border-radius: 50%;
          background: ${DESK}; border: 2.5px solid ${INK};
        }
        .eh-planebox { position: absolute; inset: 0; overflow: hidden; pointer-events: none; border-radius: 10px; }
        .eh-plane { position: absolute; top: 10px; width: 54px; animation: eh-fly 9s linear infinite; }

        /* ---------- copy ---------- */
        .eh-copy { position: relative; z-index: 6; min-width: 0; }
        .eh-tag {
          display: inline-block; background: ${GREEN}; color: #fff;
          font-size: 15px; font-weight: 600; padding: 4px 16px; border-radius: 16px;
          transform: rotate(-2deg); margin-bottom: 14px;
        }
        .eh-title {
          font-family: ${FONT}; font-weight: 700; color: ${NAVY};
          font-size: clamp(26px, min(4.4vw, 6vh), 56px); line-height: 1.25; margin: 0;
        }
        .eh-wr { position: relative; display: inline-block; }
        .eh-rv { display: inline-block; }
        .eh-rv1 { animation: eh-rv 1.6s steps(20) both; }
        .eh-rv2 { animation: eh-rv 1.6s steps(20) 1.7s both; }
        .eh-pn {
          position: absolute; top: 50%; width: 36px; height: 13px; margin: -4px 0 0 -8px;
          pointer-events: none; opacity: 0;
        }
        .eh-pn1 { animation: eh-pen 1.6s steps(20) both; }
        .eh-pn2 { animation: eh-pen 1.6s steps(20) 1.7s both; }
        .eh-ul-svg { position: absolute; left: 0; bottom: -6px; width: 100%; height: 14px; pointer-events: none; }
        .eh-ul { stroke-dasharray: 220; stroke-dashoffset: 220; animation: eh-ul 0.7s ease 3.3s both; }
        .eh-sub {
          font-size: clamp(15px, 1.4vw, 18px); font-weight: 500; line-height: 30px;
          color: ${NAVY}; max-width: 600px; margin: 22px 0 30px;
        }
        .eh-cta { display: flex; gap: 14px; flex-wrap: wrap; }
        .eh-dots { display: flex; gap: 10px; margin-top: 26px; }

        /* ---------- sticky-note stats ---------- */
        .eh-notes {
          position: relative; z-index: 3; align-self: center;
          display: grid; grid-template-columns: repeat(2, minmax(120px, 150px)); gap: 34px 24px;
        }
        .eh-note {
          position: relative; padding: 20px 14px 14px; color: ${INK};
          font-size: 14px; font-weight: 500; line-height: 1.3;
          box-shadow: 3px 4px 0 rgba(43, 42, 76, 0.18);
          transform: rotate(var(--r));
          animation: eh-wig 4s ease-in-out infinite;
        }
        .eh-note b { display: block; font-size: clamp(26px, 2.6vw, 36px); font-weight: 700; line-height: 1.1; }
        .eh-note::before {           /* tape */
          content: ""; position: absolute; top: -7px; left: 50%; margin-left: -24px;
          width: 48px; height: 13px; background: rgba(255,255,255,0.7);
          border: 1px solid rgba(43, 42, 76, 0.15);
        }

        /* ---------- bunting ---------- */
        .eh-bunting { position: absolute; top: 0; left: 0; right: 0; height: 44px; z-index: 5; pointer-events: none; }
        .eh-bunting > svg { position: absolute; inset: 0; width: 100%; height: 100%; }
        .eh-flags { position: absolute; inset: 0; display: flex; justify-content: space-around; padding: 0 1%; }
        .eh-flag { width: 28px; height: 30px; flex: none; transform-origin: 50% 0; animation: eh-flag 3s ease-in-out infinite; }

        /* ---------- classroom ---------- */
        .eh-edge {
          position: absolute; left: 0; right: 0; bottom: 0; height: 12px; z-index: 3;
          background: #F5BE0C; border-top: 2.5px solid ${INK};
        }
        .eh-kids-left, .eh-kids-right, .eh-desk { position: absolute; bottom: 0; z-index: 4; height: auto; pointer-events: none; }
        .eh-kids-left  { width: var(--lw); left: 2%; }
        .eh-kids-right { width: var(--rw); right: 2%; }
        .eh-desk { width: 150px; left: 50%; margin-left: -75px; bottom: 12px; }

        /* ---------- animation hooks ---------- */
        .eh-blink { transform-box: fill-box; transform-origin: center; animation: eh-blink 4.2s infinite; }
        .eh-sway  { animation: eh-sway 1.8s ease-in-out infinite; }
        .eh-nod   { animation: eh-nod 3.4s ease-in-out infinite; }
        .eh-pop   { animation: eh-pop 3.2s ease both; }
        .eh-flip  { transform-origin: 115px 0; animation: eh-flip 5s ease-in-out infinite; }
        .eh-flip-text { animation: eh-flip-text 5s ease-in-out infinite; }
        .eh-globe { animation: eh-globe 10s linear infinite; }
        .eh-study { font-family: ${FONT}; font-size: 14px; font-weight: 600; fill: ${INK}; text-anchor: middle; }

        @keyframes eh-rv {
          from { clip-path: inset(-100px 100% -100px 0); }
          to   { clip-path: inset(-100px -100px -100px -100px); }
        }
        @keyframes eh-pen {
          0%   { left: 0;    opacity: 0; }
          1%   { left: 0;    opacity: 1; }
          99%  { left: 100%; opacity: 1; }
          100% { left: 100%; opacity: 0; }
        }
        @keyframes eh-ul { to { stroke-dashoffset: 0; } }
        @keyframes eh-wig {
          0%, 100% { transform: rotate(var(--r)) translateY(0); }
          50%      { transform: rotate(calc(var(--r) + 1.5deg)) translateY(-3px); }
        }
        @keyframes eh-fly {
          0%   { left: -70px; transform: translateY(50px) rotate(8deg); }
          50%  { transform: translateY(0) rotate(-6deg); }
          100% { left: 100%;  transform: translateY(40px) rotate(8deg); }
        }
        @keyframes eh-flag { 0%, 100% { transform: rotate(-4deg); } 50% { transform: rotate(4deg); } }
        @keyframes eh-globe { to { transform: translateX(-100px); } }
        @keyframes eh-blink {
          0%, 92%, 100% { transform: scaleY(1); }
          96%           { transform: scaleY(0.1); }
        }
        @keyframes eh-sway {
          0%, 100% { transform: rotate(calc(var(--a) - var(--amp))); }
          50%      { transform: rotate(calc(var(--a) + var(--amp))); }
        }
        @keyframes eh-nod { 0%, 100% { transform: rotate(-3deg); } 50% { transform: rotate(3deg); } }
        @keyframes eh-pop {
          0%   { opacity: 0; transform: scale(0.6); }
          12%  { opacity: 1; transform: scale(1.04); }
          18%, 85% { opacity: 1; transform: scale(1); }
          100% { opacity: 0; transform: scale(0.92); }
        }
        @keyframes eh-flip {
          0%   { transform: scaleX(1);  opacity: 1; }
          35%  { transform: scaleX(-1); opacity: 1; }
          40%  { transform: scaleX(-1); opacity: 0; }
          41%  { transform: scaleX(1);  opacity: 0; }
          50%, 100% { transform: scaleX(1); opacity: 1; }
        }
        @keyframes eh-flip-text {
          0%, 28% { opacity: 1; }
          32%, 48% { opacity: 0; }
          52%, 100% { opacity: 1; }
        }

        /* ---------- responsive ---------- */
        @media (max-width: 1000px) {
          .eh-hero { --lw: 230px; --rw: 250px; }
          .eh-page { padding-left: 112px; padding-right: 36px; }
          .eh-page::before { left: 72px; }
        }
        @media (max-width: 800px) {
          .eh-hero { --lw: 180px; --rw: 195px; padding: 58px 12px 0; }
          .eh-page { grid-template-columns: minmax(0, 1fr); padding: 44px 18px calc(var(--lw) * 0.75 - 40px) 62px; gap: 28px; }
          .eh-page::before { left: 40px; }
          .eh-notes { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 30px 18px; align-self: start; }
          .eh-desk { display: none; }
        }
        @media (max-width: 480px) {
          .eh-hero { --lw: 150px; --rw: 160px; }
          .eh-flag:nth-child(n+8) { display: none; }
        }
        @media (prefers-reduced-motion: reduce) {
          .eh-rv1, .eh-rv2, .eh-ul, .eh-plane, .eh-flag, .eh-globe, .eh-note,
          .eh-blink, .eh-sway, .eh-nod, .eh-pop, .eh-flip, .eh-flip-text { animation: none !important; }
          .eh-ul { stroke-dashoffset: 0; }
          .eh-pn { display: none; }
          .eh-rv { clip-path: none; }
        }
      `}</style>
    </section>
  );
}