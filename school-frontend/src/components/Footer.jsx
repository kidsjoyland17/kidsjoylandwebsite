import {
  RiMailLine,
  RiPhoneLine,
  RiMapPinLine,
  RiTimeLine,
  RiArrowRightSLine,
  RiArrowUpLine,
} from "react-icons/ri";
import logo from "../assets/logo.png";

// Same palette as Hero / Navbar / About / Gallery
const NAVY   = "#1F2A44";
const INK    = "#2B2A4C";
const GREEN  = "#3DBE6B";
const ORANGE = "#E8571F";
const DESK   = "#FFD84A";
const FONT   = "'Fredoka', 'Baloo 2', 'Comic Sans MS', system-ui, sans-serif";

// Scalloped edge (same shape as the Navbar top bar)
const SCALLOP = "M0 0 H1200 V4" + "q-25 22-50 0".repeat(24) + "Z";

const quickLinks = [
  { label: "Home",       href: "#home" },
  { label: "About",      href: "#about" },
  { label: "Programs",   href: "#programs" },
  { label: "Admissions", href: "#admissions" },
  { label: "Gallery",    href: "#gallery" },
  { label: "Contact",    href: "#contact" },
];

const programs = ["Play Group", "Nursery", "LKG", "UKG", "Day Care", "Activity Classes"];

function FooterHeading({ children }) {
  return (
    <h3 className="ft-heading">
      {children}
      <svg viewBox="0 0 120 8" preserveAspectRatio="none" aria-hidden="true">
        <path d="M2 5 Q20 1 40 5 T80 4 T118 4" fill="none" stroke={ORANGE} strokeWidth="3" strokeLinecap="round" />
      </svg>
    </h3>
  );
}

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="ft-root" style={{ fontFamily: FONT }}>

      {/* yellow scalloped edge continues from the section above */}
      <svg className="ft-scallop" aria-hidden="true" viewBox="0 0 1200 22" preserveAspectRatio="none">
        <path d={SCALLOP} fill={DESK} />
      </svg>

      {/* doodles */}
      <svg className="ft-doodle ft-bob" aria-hidden="true" viewBox="-20 -20 40 40" style={{ left: "3%", top: "64px", width: 30 }}>
        <polygon points="0,-16 4,-5 16,-5 6,2 10,14 0,7 -10,14 -6,2 -16,-5 -4,-5" fill="none" stroke={DESK} strokeWidth="2.5" strokeLinejoin="round" />
      </svg>
      <svg className="ft-doodle ft-bob" aria-hidden="true" viewBox="-20 -34 56 56" style={{ right: "4%", top: "90px", width: 44, animationDelay: "-1.4s" }}>
        <path d="M0 0 C0 -14 18 -14 18 0 C18 20 -14 20 -14 -2 C-14 -28 28 -28 28 4" fill="none" stroke={GREEN} strokeWidth="3" strokeLinecap="round" />
      </svg>

      {/* Main content */}
      <div className="ft-grid">

        {/* Brand */}
        <div>
          <div className="ft-brand">
            <img
              src={logo}
              alt="Kid's Joyland Smart English School logo"
              width={56}
              height={56}
              loading="lazy"
              className="ft-logo"
            />
            <div>
              <h2 className="ft-name">Kid's Joyland</h2>
              <p className="ft-sub">Smart English School</p>
            </div>
          </div>

          <p className="ft-about">
            A nurturing English-medium school focused on joyful learning,
            creativity, and holistic early childhood development.
          </p>

          {/* Office Hours: sticky note */}
          <div className="ft-note">
            <div className="ft-note-head">
              <RiTimeLine style={{ fontSize: "16px", flexShrink: 0 }} />
              Office Hours
            </div>
            <p>Mon – Sat: 8:00 AM – 7:00 PM</p>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <FooterHeading>Quick Links</FooterHeading>
          <ul className="ft-list">
            {quickLinks.map(item => (
              <li key={item.label}>
                <a href={item.href} className="ft-link">
                  <RiArrowRightSLine style={{ fontSize: "18px", flexShrink: 0 }} />
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Programs */}
        <div>
          <FooterHeading>Programs</FooterHeading>
          <ul className="ft-list">
            {programs.map(item => (
              <li key={item}>
                <a href="#" className="ft-link">
                  <RiArrowRightSLine style={{ fontSize: "18px", flexShrink: 0 }} />
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <FooterHeading>Contact Us</FooterHeading>

          <div className="ft-contact">
            <div className="ft-row">
              <span className="ft-ic"><RiMapPinLine /></span>
              <span className="ft-text">
                Lal Building, Ghamaria,<br />Jamshedpur, Jharkhand
              </span>
            </div>

            <a href="tel:+917903495153" className="ft-row ft-hover">
              <span className="ft-ic"><RiPhoneLine /></span>
              <span className="ft-text">+91 79034 95153</span>
            </a>
            <a href="tel:+918797288121" className="ft-row ft-hover">
              <span className="ft-ic"><RiPhoneLine /></span>
              <span className="ft-text">+91 87972 88121</span>
            </a>
            <a href="mailto:kidsjoyland17@gmail.com" className="ft-row ft-hover">
              <span className="ft-ic"><RiMailLine /></span>
              <span className="ft-text">kidsjoyland17@gmail.com</span>
            </a>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="ft-bottom">
        <span>© {year} Kid's Joyland Smart English School. All rights reserved.</span>
        <a href="#home" className="ft-top" aria-label="Back to top">
          <RiArrowUpLine />
        </a>
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fredoka:wght@400;500;600;700&display=swap');

        .ft-root {
          position: relative; overflow: hidden; color: #fff;
          background-color: ${NAVY};
          background-image: radial-gradient(rgba(255,255,255,0.07) 1.5px, transparent 1.5px);
          background-size: 26px 26px;
        }
        .ft-scallop { position: absolute; top: -1px; left: 0; width: 100%; height: 14px; z-index: 1; }
        .ft-doodle { position: absolute; pointer-events: none; z-index: 0; }
        .ft-bob { animation: ft-bob 3.4s ease-in-out infinite; }
        @keyframes ft-bob { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-8px); } }

        .ft-grid {
          position: relative; z-index: 2;
          max-width: 1200px; margin: 0 auto; padding: 80px 24px 44px;
          display: grid; grid-template-columns: 1.3fr 1fr 1fr 1.25fr; gap: 44px;
        }

        /* brand */
        .ft-brand { display: flex; align-items: center; gap: 14px; margin-bottom: 18px; }
        .ft-logo {
          width: 56px; height: 56px; border-radius: 50%; object-fit: cover; flex-shrink: 0;
          background: ${DESK}; border: 3px solid ${DESK}; box-shadow: 0 4px 0 rgba(0,0,0,0.35);
        }
        .ft-name { font-family: ${FONT}; font-size: 24px; font-weight: 700; line-height: 1.15; margin: 0; color: #fff; }
        .ft-sub {
          color: ${DESK}; font-size: 12px; font-weight: 600; letter-spacing: 1.8px;
          text-transform: uppercase; margin: 4px 0 0;
        }
        .ft-about { font-size: 15px; font-weight: 400; color: rgba(255,255,255,0.78); line-height: 1.75; margin: 0 0 24px; }

        .ft-note {
          position: relative; display: inline-block; background: #FFF3A3; color: ${INK};
          padding: 18px 20px 14px; transform: rotate(-2deg);
          box-shadow: 3px 4px 0 rgba(0,0,0,0.3);
        }
        .ft-note::before {
          content: ""; position: absolute; top: -7px; left: 50%; margin-left: -24px;
          width: 48px; height: 13px; background: rgba(255,255,255,0.75); border: 1px solid rgba(43,42,76,0.15);
        }
        .ft-note-head { display: flex; align-items: center; gap: 7px; font-size: 14px; font-weight: 700; margin-bottom: 4px; }
        .ft-note p { margin: 0; font-size: 15px; font-weight: 500; }

        /* headings */
        .ft-heading {
          position: relative; display: inline-block;
          font-family: ${FONT}; font-size: 20px; font-weight: 700; color: ${DESK};
          margin: 0 0 24px; padding-bottom: 10px;
        }
        .ft-heading svg { position: absolute; left: 0; bottom: 0; width: 100%; height: 8px; }

        /* link lists */
        .ft-list { list-style: none; padding: 0; margin: 0; display: flex; flex-direction: column; gap: 11px; }
        .ft-link {
          display: inline-flex; align-items: center; gap: 4px;
          font-size: 16px; font-weight: 500; color: rgba(255,255,255,0.8); text-decoration: none;
          transition: color 0.2s, transform 0.2s;
        }
        .ft-link:hover { color: ${DESK}; transform: translateX(5px); }

        /* contact */
        .ft-contact { display: flex; flex-direction: column; gap: 14px; }
        .ft-row { display: flex; align-items: flex-start; gap: 12px; text-decoration: none; }
        .ft-ic {
          width: 34px; height: 34px; border-radius: 50%; flex-shrink: 0;
          background: ${DESK}; color: ${INK}; border: 2.5px solid ${INK}; box-shadow: 0 3px 0 rgba(0,0,0,0.35);
          display: flex; align-items: center; justify-content: center; font-size: 16px;
          transition: transform 0.2s;
        }
        .ft-text { font-size: 15px; font-weight: 500; color: rgba(255,255,255,0.85); line-height: 1.55; padding-top: 4px; transition: color 0.2s; }
        .ft-hover:hover .ft-text { color: ${DESK}; }
        .ft-hover:hover .ft-ic { transform: scale(1.12) rotate(-6deg); }

        /* bottom bar */
        .ft-bottom {
          position: relative; z-index: 2;
          max-width: 1200px; margin: 0 auto; padding: 20px 24px 24px;
          border-top: 2px dashed rgba(255,216,74,0.45);
          display: flex; align-items: center; justify-content: space-between; gap: 16px;
          font-size: 14px; font-weight: 500; color: rgba(255,255,255,0.65);
        }
        .ft-top {
          width: 44px; height: 44px; border-radius: 50%; flex-shrink: 0;
          background: ${DESK}; color: ${INK}; border: 3px solid ${INK}; box-shadow: 0 4px 0 rgba(0,0,0,0.4);
          display: flex; align-items: center; justify-content: center; font-size: 22px; text-decoration: none;
          transition: transform 0.2s;
        }
        .ft-top:hover { transform: translateY(-4px); }

        @media (max-width: 1000px) {
          .ft-grid { grid-template-columns: repeat(2, 1fr); gap: 40px 32px; }
        }
        @media (max-width: 540px) {
          .ft-grid { grid-template-columns: 1fr; gap: 36px; padding-top: 72px; }
          .ft-bottom { flex-direction: column-reverse; text-align: center; }
        }
        @media (prefers-reduced-motion: reduce) {
          .ft-bob { animation: none; }
          .ft-link, .ft-ic, .ft-top { transition: none; }
        }
      `}</style>
    </footer>
  );
}