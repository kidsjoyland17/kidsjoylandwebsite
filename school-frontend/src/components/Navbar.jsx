import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  RiPhoneLine,
  RiMailLine,
  RiTimeLine,
  RiMenuLine,
  RiCloseLine,
  RiArrowRightLine,
  RiUserLine,
} from "react-icons/ri";
import logo from "../assets/logo.png";

const links = ["Home", "About", "Facilities", "Gallery", "Testimonials", "Contact"];
const NAV_H = 76;

export default function Navbar({ onOpenAdmission }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("Home");
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [menuOpen]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const match = links.find((l) => l.toLowerCase() === entry.target.id);
            if (match) setActive(match);
          }
        });
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );
    links.forEach((l) => {
      const el = document.getElementById(l.toLowerCase());
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const handleNavClick = (e, link) => {
    e.preventDefault();
    document.body.style.overflow = "";
    setActive(link);

    if (link === "Home") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    const el = document.getElementById(link.toLowerCase());
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - NAV_H;
      window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
    }
  };

  return (
    <>
      {/* Top Info Bar */}
      <div className="bg-royal-900 text-blue-100 text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-9 flex items-center justify-between gap-4">
          <div className="flex items-center gap-4 sm:gap-5 overflow-hidden">
            <a
              href="tel:+917903495153"
              className="inline-flex items-center gap-1.5 hover:text-white transition-colors whitespace-nowrap"
            >
              <RiPhoneLine className="text-accent-light text-sm shrink-0" />
              <span>+91 79034 95153</span>
            </a>
            <span className="hidden sm:inline text-white/25">|</span>
            <a
              href="tel:+918797288121"
              className="hidden sm:inline-flex items-center gap-1.5 hover:text-white transition-colors whitespace-nowrap"
            >
              <RiPhoneLine className="text-accent-light text-sm shrink-0" />
              <span>+91 87972 88121</span>
            </a>
            <span className="hidden md:inline text-white/25">|</span>
            <a
              href="mailto:kidsjoyland17@gmail.com"
              className="hidden md:inline-flex items-center gap-1.5 hover:text-white transition-colors whitespace-nowrap"
            >
              <RiMailLine className="text-accent-light text-sm shrink-0" />
              <span>kidsjoyland17@gmail.com</span>
            </a>
          </div>

          <div className="hidden sm:flex items-center gap-1.5 text-blue-100/90 whitespace-nowrap">
            <RiTimeLine className="text-accent-light text-sm shrink-0" />
            <span>Mon – Sat: 8:00 AM – 7:00 PM</span>
          </div>
        </div>
      </div>

      {/* Main Sticky Navbar */}
      <header
        className={`sticky top-0 z-50 w-full transition-all duration-300 ${
          scrolled
            ? "bg-white/95 backdrop-blur-md shadow-soft border-b border-slate-200/80"
            : "bg-white border-b border-slate-100"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-[76px] flex items-center justify-between gap-4">
          {/* Brand */}
          <a
            href="#home"
            onClick={(e) => handleNavClick(e, "Home")}
            className="flex items-center gap-3 shrink-0 group focus:outline-none"
          >
            <img
              src={logo}
              alt="Kid's Joyland Smart English School logo"
              width={46}
              height={46}
              fetchPriority="high"
              className="w-11 h-11 rounded-full object-cover ring-2 ring-royal-100 group-hover:ring-royal-500 transition-all block"
            />
            <div className="leading-tight">
              <div className="font-display font-bold text-xl text-royal-950 tracking-tight">
                Kid&apos;s Joyland
              </div>
              <div className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.16em] text-royal-600 mt-0.5">
                Smart English School
              </div>
            </div>
          </a>

          {/* Desktop Links */}
          <nav aria-label="Primary" className="hidden lg:flex items-center gap-1">
            {links.map((link) => {
              const isActive = active === link;
              return (
                <a
                  key={link}
                  href={`#${link.toLowerCase()}`}
                  onClick={(e) => handleNavClick(e, link)}
                  className={`relative px-4 py-2 text-sm font-medium rounded-lg transition-colors ${
                    isActive
                      ? "text-royal-700 font-semibold"
                      : "text-slate-600 hover:text-royal-700"
                  }`}
                >
                  {link}
                  <span
                    className={`absolute left-4 right-4 bottom-0.5 h-0.5 bg-royal-600 rounded-full transition-transform duration-300 origin-center ${
                      isActive ? "scale-x-100" : "scale-x-0"
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden lg:flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => navigate("/login")}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-semibold text-royal-900 bg-white border border-slate-200 rounded-lg hover:border-royal-300 hover:bg-royal-50 transition-all"
            >
              <RiUserLine className="text-base text-royal-600" />
              <span>Login</span>
            </button>
            <button
              type="button"
              onClick={onOpenAdmission}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-royal-700 hover:bg-royal-800 rounded-lg shadow-sm hover:shadow-md transition-all group"
            >
              <span>Admissions Open</span>
              <RiArrowRightLine className="text-base group-hover:translate-x-0.5 transition-transform" />
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-label="Open menu"
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-slate-200 text-royal-900 hover:bg-royal-50 transition-colors"
          >
            <RiMenuLine className="text-xl" />
          </button>
        </div>
      </header>

      {/* Mobile Drawer */}
      {menuOpen && (
        <div
          className="fixed inset-0 z-[9998] lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Navigation menu"
        >
          <div
            className="absolute inset-0 bg-royal-950/50 backdrop-blur-sm"
            onClick={() => setMenuOpen(false)}
          />
          <div className="absolute right-0 top-0 bottom-0 w-full max-w-xs bg-white shadow-2xl flex flex-col justify-between p-6 overflow-y-auto">
            <div>
              <div className="flex items-center justify-between pb-5 border-b border-slate-100">
                <div className="flex items-center gap-3">
                  <img
                    src={logo}
                    alt="Kid's Joyland logo"
                    width={38}
                    height={38}
                    className="w-9 h-9 rounded-full object-cover ring-2 ring-royal-100 block"
                  />
                  <div>
                    <div className="font-display font-bold text-base text-royal-950 leading-tight">
                      Kid&apos;s Joyland
                    </div>
                    <div className="text-[10px] font-semibold uppercase tracking-[0.14em] text-royal-600">
                      Est. 2002
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setMenuOpen(false)}
                  aria-label="Close menu"
                  className="w-9 h-9 rounded-full border border-slate-200 flex items-center justify-center text-slate-600 hover:text-royal-900 hover:bg-slate-50 transition-colors"
                >
                  <RiCloseLine className="text-xl" />
                </button>
              </div>

              <div className="mt-5 flex flex-col gap-1">
                {links.map((link) => {
                  const isActive = active === link;
                  return (
                    <a
                      key={link}
                      href={`#${link.toLowerCase()}`}
                      onClick={(e) => {
                        setMenuOpen(false);
                        handleNavClick(e, link);
                      }}
                      className={`px-4 py-3 rounded-lg text-[15px] font-medium flex items-center justify-between transition-colors ${
                        isActive
                          ? "bg-royal-50 text-royal-700 font-semibold"
                          : "text-slate-600 hover:bg-slate-50 hover:text-royal-900"
                      }`}
                    >
                      <span>{link}</span>
                      {isActive && (
                        <span className="w-1.5 h-1.5 rounded-full bg-royal-600" />
                      )}
                    </a>
                  );
                })}
              </div>

              <div className="mt-6 flex flex-col gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    onOpenAdmission();
                  }}
                  className="w-full py-3 px-4 rounded-lg bg-royal-700 hover:bg-royal-800 text-white text-sm font-semibold flex items-center justify-center gap-2 transition-colors"
                >
                  <span>Admissions Open</span>
                  <RiArrowRightLine />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    navigate("/login");
                  }}
                  className="w-full py-3 px-4 rounded-lg border border-slate-200 text-royal-900 text-sm font-semibold flex items-center justify-center gap-2 hover:bg-royal-50 transition-colors"
                >
                  <RiUserLine className="text-royal-600" />
                  <span>Login</span>
                </button>
              </div>
            </div>

            <div className="mt-8 pt-5 border-t border-slate-100 space-y-2.5 text-xs text-slate-600">
              <p className="font-semibold uppercase tracking-wider text-slate-400 text-[10px]">
                Contact Admissions
              </p>
              <a
                href="tel:+917903495153"
                className="flex items-center gap-2 text-royal-900 font-medium hover:text-royal-600 transition-colors"
              >
                <RiPhoneLine className="text-royal-600" />
                +91 79034 95153
              </a>
              <a
                href="tel:+918797288121"
                className="flex items-center gap-2 text-royal-900 font-medium hover:text-royal-600 transition-colors"
              >
                <RiPhoneLine className="text-royal-600" />
                +91 87972 88121
              </a>
              <a
                href="mailto:kidsjoyland17@gmail.com"
                className="flex items-center gap-2 text-royal-900 font-medium hover:text-royal-600 transition-colors break-all"
              >
                <RiMailLine className="text-royal-600 shrink-0" />
                kidsjoyland17@gmail.com
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
