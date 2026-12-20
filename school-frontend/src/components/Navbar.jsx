import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  RiPhoneLine,
  RiMailLine,
  RiTimeLine,
  RiMenuLine,
  RiCloseLine,
} from "react-icons/ri";
import logo from "../assets/logo.png";

const links = ["Home", "About", "Gallery", "Testimonials", "Contact"];

const NAVY   = "#1F2A44";
const INK    = "#2B2A4C";   // same cartoon outline colour as the hero
const SUN    = "#FFD84A";   // same yellow as the hero "desk"
const ORANGE = "#E8571F";   // same accent as "Global Leaders"
const FONT   = "'Fredoka', 'Baloo 2', 'Comic Sans MS', system-ui, sans-serif";

const NAV_H = 72;           // height of the sticky nav bar

// Scalloped bottom edge of the yellow top bar
const SCALLOP = "M0 0 H1200 V4" + "q-25 22-50 0".repeat(24) + "Z";

// Same look as the hero buttons: ink outline + solid shadow
const inkBtn = {
  padding: "8px 22px",
  borderRadius: "30px",
  fontWeight: 600,
  fontSize: "14px",
  border: `3px solid ${INK}`,
  boxShadow: `0 4px 0 ${INK}`,
  cursor: "pointer",
  whiteSpace: "nowrap",
  transition: "transform 0.2s",
  fontFamily: FONT,
};

export default function Navbar({ onOpenAdmission }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive]     = useState("Home");
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  // Highlight the link of the section currently on screen
  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const match = links.find(l => l.toLowerCase() === entry.target.id);
            if (match) setActive(match);
          }
        });
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );
    links.forEach(l => {
      const el = document.getElementById(l.toLowerCase());
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const handleNavClick = (e, link) => {
    e.preventDefault();

    // The mobile menu locks body scroll; unlock it before scrolling
    document.body.style.overflow = "";

    setActive(link);

    // Home = the very top of the page (yellow info bar included)
    if (link === "Home") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    const el = document.getElementById(link.toLowerCase());
    if (el) {
      // Subtract the sticky nav height so the section heading isn't hidden under it
      const top = el.getBoundingClientRect().top + window.scrollY - NAV_H;
      window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
    }
  };

  const contactLink = {
    display: "flex", alignItems: "center", gap: "5px",
    color: NAVY, textDecoration: "none", fontWeight: 500,
  };
  const hoverAccent = {
    onMouseEnter: e => (e.currentTarget.style.color = ORANGE),
    onMouseLeave: e => (e.currentTarget.style.color = NAVY),
  };

  const pressIn  = e => (e.currentTarget.style.transform = "scale(1.05)");
  const pressOut = e => (e.currentTarget.style.transform = "scale(1)");

  return (
    <>
      {/* Top Info Bar */}
      <div className="top-bar-wrap" style={{ background: "#fff" }}>
        <div
          className="top-bar"
          style={{
            background: SUN,
            color: NAVY,
            fontSize: "13px",
            fontFamily: FONT,
            padding: "7px 24px 4px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: "6px",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "18px", flexWrap: "wrap" }}>
            <a href="tel:+917903495153" style={contactLink} {...hoverAccent}>
              <RiPhoneLine style={{ fontSize: "14px" }} />
              +91 79034 95153
            </a>
            <span style={{ opacity: 0.35 }}>|</span>
            <a href="tel:+918797288121" style={contactLink} {...hoverAccent}>
              <RiPhoneLine style={{ fontSize: "14px" }} />
              +91 87972 88121
            </a>
            <span style={{ opacity: 0.35 }} className="hide-sm">|</span>
            <a
              href="mailto:kidsjoyland17@gmail.com"
              className="hide-sm"
              style={contactLink}
              {...hoverAccent}
            >
              <RiMailLine style={{ fontSize: "14px" }} />
              kidsjoyland17@gmail.com
            </a>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "5px", fontWeight: 500 }}>
            <RiTimeLine style={{ fontSize: "14px", color: ORANGE }} />
            Mon - Sat: 8:00 AM - 7:00 PM
          </div>
        </div>

        <svg
          aria-hidden="true"
          viewBox="0 0 1200 22"
          preserveAspectRatio="none"
          style={{ display: "block", width: "100%", height: "12px", marginBottom: "-1px" }}
        >
          <path d={SCALLOP} fill={SUN} />
        </svg>
      </div>

      {/* Main Navbar */}
      <nav
        style={{
          position: "sticky",
          top: 0,
          zIndex: 999,
          background: "#fff",
          borderBottom: `3px solid ${INK}`,   // same outline as the notebook page
          boxShadow: scrolled ? "0 6px 0 rgba(43,42,76,0.12)" : "none",
          transition: "box-shadow 0.3s",
          padding: "0 24px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          height: `${NAV_H}px`,
          fontFamily: FONT,
        }}
      >
        {/* Logo */}
        <div style={{ display: "flex", alignItems: "center", gap: "12px", flexShrink: 0 }}>
          <img
            src={logo}
            alt="Kid's Joyland Smart English School logo"
            width={50}
            height={50}
            fetchPriority="high"
            style={{
              width: "50px",
              height: "50px",
              borderRadius: "50%",
              objectFit: "cover",
              background: SUN,
              border: `3px solid ${INK}`,
              boxShadow: `0 3px 0 ${SUN}`,
            }}
          />
          <div>
            <div
              style={{
                fontFamily: FONT,
                fontWeight: 700,
                fontSize: "21px",
                color: NAVY,
                lineHeight: 1.2,
              }}
            >
              {"Kid's Joyland"}
            </div>
            <div
              style={{
                color: ORANGE,
                fontSize: "12px",
                fontWeight: 600,
                letterSpacing: "1.5px",
                textTransform: "uppercase",
              }}
            >
              Smart English School
            </div>
          </div>
        </div>

        {/* Desktop Nav Links */}
        <ul
          className="nav-links"
          style={{ display: "flex", gap: "2px", listStyle: "none", margin: 0, padding: 0 }}
        >
          {links.map(link => (
            <li key={link}>
              <a
                href={"#" + link.toLowerCase()}
                onClick={e => handleNavClick(e, link)}
                className="nav-link"
                style={{
                  position: "relative",
                  display: "block",
                  color: NAVY,
                  fontWeight: active === link ? 600 : 500,
                  fontSize: "15px",
                  padding: "8px 14px",
                  borderRadius: "20px",
                  textDecoration: "none",
                  whiteSpace: "nowrap",
                }}
              >
                {link}
                {active === link && (
                  <svg
                    key={link}
                    className="nav-scribble"
                    viewBox="0 0 100 8"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M2 5 Q25 1 50 5 T98 4"
                      fill="none"
                      stroke={ORANGE}
                      strokeWidth="3"
                      strokeLinecap="round"
                      pathLength="100"
                      vectorEffect="non-scaling-stroke"
                    />
                  </svg>
                )}
              </a>
            </li>
          ))}
        </ul>

        {/* Desktop Buttons */}
        <div className="nav-buttons" style={{ display: "flex", gap: "12px", flexShrink: 0 }}>
          <button
            onClick={onOpenAdmission}
            style={{ ...inkBtn, background: NAVY, color: "#fff" }}
            onMouseEnter={pressIn}
            onMouseLeave={pressOut}
          >
            Admissions Open
          </button>
          <button
            onClick={() => navigate("/login")}
            style={{ ...inkBtn, background: "#fff", color: NAVY }}
            onMouseEnter={pressIn}
            onMouseLeave={pressOut}
          >
            Login
          </button>
        </div>

        {/* Mobile Hamburger */}
        <button
          onClick={() => setMenuOpen(true)}
          className="hamburger"
          aria-label="Open menu"
          style={{
            display: "none",
            background: SUN,
            border: `3px solid ${INK}`,
            boxShadow: `0 3px 0 ${INK}`,
            borderRadius: "12px",
            cursor: "pointer",
            color: NAVY,
            fontSize: "24px",
            padding: "4px 6px",
            lineHeight: 1,
          }}
        >
          <RiMenuLine />
        </button>
      </nav>

      {/* Mobile Full-Screen Menu */}
      {menuOpen && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            background: "#ffffff",
            zIndex: 9999,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            padding: "32px 24px 40px",
            fontFamily: FONT,
            overflowY: "auto",
          }}
        >
          {/* Close Button */}
          <button
            onClick={() => setMenuOpen(false)}
            aria-label="Close menu"
            style={{
              position: "absolute",
              top: "20px",
              right: "20px",
              background: SUN,
              border: `3px solid ${INK}`,
              boxShadow: `0 3px 0 ${INK}`,
              color: NAVY,
              width: "42px",
              height: "42px",
              borderRadius: "50%",
              fontSize: "20px",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <RiCloseLine />
          </button>

          {/* Brand */}
          <div style={{ textAlign: "center", marginTop: "12px", marginBottom: "32px" }}>
            <img
              src={logo}
              alt="Kid's Joyland Smart English School logo"
              width={72}
              height={72}
              loading="lazy"
              style={{
                width: "72px",
                height: "72px",
                borderRadius: "50%",
                objectFit: "cover",
                background: SUN,
                border: `4px solid ${INK}`,
                boxShadow: `0 4px 0 ${SUN}`,
                display: "block",
                margin: "0 auto 12px",
              }}
            />
            <div
              style={{
                color: NAVY,
                fontFamily: FONT,
                fontWeight: 700,
                fontSize: "26px",
                lineHeight: 1.2,
              }}
            >
              {"Kid's Joyland"}
            </div>
            <div
              style={{
                color: ORANGE,
                fontSize: "12px",
                fontWeight: 600,
                letterSpacing: "2px",
                textTransform: "uppercase",
                marginTop: "4px",
              }}
            >
              Smart English School
            </div>
          </div>

          {/* Nav Links */}
          <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: "4px" }}>
            {links.map(link => (
              <a
                key={link}
                href={"#" + link.toLowerCase()}
                onClick={e => {
                  setMenuOpen(false);
                  handleNavClick(e, link);
                }}
                className="nav-link"
                style={{
                  color: NAVY,
                  fontSize: "19px",
                  fontWeight: 600,
                  textDecoration: "none",
                  padding: "12px 20px",
                  borderRadius: "24px",
                  width: "100%",
                  textAlign: "center",
                  boxSizing: "border-box",
                  background: active === link ? SUN : "transparent",
                }}
              >
                {link}
              </a>
            ))}
          </div>

          <div style={{ height: "20px" }} />

          {/* Admission Button */}
          <button
            onClick={() => {
              setMenuOpen(false);
              onOpenAdmission();
            }}
            style={{
              ...inkBtn,
              background: NAVY,
              color: "#fff",
              padding: "12px 36px",
              fontSize: "16px",
              width: "100%",
            }}
          >
            Admissions Open
          </button>

          <div style={{ height: "14px" }} />

          {/* Login Button */}
          <button
            onClick={() => {
              setMenuOpen(false);
              navigate("/login");
            }}
            style={{
              ...inkBtn,
              background: "#fff",
              color: NAVY,
              padding: "12px 36px",
              fontSize: "16px",
              width: "100%",
            }}
          >
            Login
          </button>

          {/* Spacer */}
          <div style={{ flex: 1, minHeight: "24px" }} />

          {/* Phone Numbers Row at Bottom */}
          <div
            style={{
              display: "flex",
              flexDirection: "row",
              justifyContent: "center",
              alignItems: "center",
              gap: "20px",
              flexWrap: "wrap",
              paddingTop: "20px",
              borderTop: `2px dashed ${INK}`,
              width: "100%",
            }}
          >
            <a
              href="tel:+917903495153"
              style={{
                color: NAVY,
                fontSize: "14px",
                fontWeight: 500,
                textDecoration: "none",
                display: "flex",
                alignItems: "center",
                gap: "6px",
              }}
            >
              <RiPhoneLine /> +91 79034 95153
            </a>
            <a
              href="tel:+918797288121"
              style={{
                color: NAVY,
                fontSize: "14px",
                fontWeight: 500,
                textDecoration: "none",
                display: "flex",
                alignItems: "center",
                gap: "6px",
              }}
            >
              <RiPhoneLine /> +91 87972 88121
            </a>
          </div>
        </div>
      )}

      <style>{`

        .nav-link { transition: background 0.18s; }
        .nav-link:hover { background: ${SUN}; box-shadow: inset 0 0 0 2px ${INK}; }

        /* orange crayon underline under the current section, drawn on like the hero title */
        .nav-scribble {
          position: absolute; left: 14px; right: 14px; bottom: 1px;
          width: calc(100% - 28px); height: 8px; pointer-events: none;
        }
        .nav-scribble path {
          stroke-dasharray: 100; stroke-dashoffset: 100;
          animation: nav-draw 0.5s ease forwards;
        }
        @keyframes nav-draw { to { stroke-dashoffset: 0; } }

        @media (max-width: 900px) {
          .nav-links   { display: none !important; }
          .nav-buttons { display: none !important; }
          .hamburger   { display: flex !important; }
        }
        @media (max-width: 600px) {
          .top-bar { justify-content: center !important; }
          .hide-sm { display: none !important; }
        }
        @media (prefers-reduced-motion: reduce) {
          .nav-scribble path { animation: none; stroke-dashoffset: 0; }
        }
      `}</style>
    </>
  );
}