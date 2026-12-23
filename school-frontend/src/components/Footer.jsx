import { Link } from "react-router-dom";
import {
  RiMailLine,
  RiPhoneLine,
  RiMapPinLine,
  RiTimeLine,
  RiArrowRightSLine,
  RiArrowUpLine,
  RiArrowRightLine,
} from "react-icons/ri";
import logo from "../assets/logo.png";

const quickLinks = [
  { label: "Home", href: "#home" },
  { label: "About Us", href: "#about" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" },
];

const programs = [
  "Pre-Nursery & Nursery",
  "LKG & UKG",
  "Classes 1 – 5",
  "Classes 6 – 8",
  "Classes 9 – 10",
];

function FooterHeading({ children }) {
  return (
    <h3 className="font-display text-base font-bold text-white mb-4 pb-2 relative">
      {children}
      <span className="absolute left-0 bottom-0 w-9 h-0.5 bg-royal-500 rounded-full" />
    </h3>
  );
}

export default function Footer({ onOpenAdmission }) {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-royal-950 text-slate-300">
      {/* Admissions CTA Band */}
      <div className="bg-royal-900/90 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-5">
          <div>
            <h2 className="font-display text-xl sm:text-2xl font-bold text-white">
              Admissions Open for Nursery to Class 10
            </h2>
            <p className="text-sm text-blue-100/85 mt-1">
              Begin your child&apos;s journey with Kid&apos;s Joyland Smart
              English School, Jamshedpur.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            {onOpenAdmission && (
              <button
                type="button"
                onClick={onOpenAdmission}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-accent hover:bg-accent-light text-royal-950 font-semibold text-sm transition-colors"
              >
                <span>Apply Online</span>
                <RiArrowRightLine className="text-base" />
              </button>
            )}
            <a
              href="tel:+917903495153"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-white/25 hover:bg-white/10 text-white font-semibold text-sm transition-colors"
            >
              <RiPhoneLine className="text-accent-light" />
              <span>+91 79034 95153</span>
            </a>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Brand */}
          <div className="lg:col-span-4">
            <div className="flex items-center gap-3 mb-4">
              <img
                src={logo}
                alt="Kid's Joyland Smart English School logo"
                width={48}
                height={48}
                loading="lazy"
                className="w-12 h-12 rounded-full object-cover ring-2 ring-white/20 shrink-0 block"
              />
              <div>
                <h2 className="font-display text-xl font-bold text-white leading-tight">
                  Kid&apos;s Joyland
                </h2>
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-blue-300 mt-0.5">
                  Smart English School
                </p>
              </div>
            </div>

            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              A nurturing English-medium school in Jamshedpur focused on
              academic excellence, creativity, and holistic student development
              since 2002.
            </p>

            <div className="mt-5 inline-flex items-center gap-3 px-4 py-2.5 rounded-xl bg-white/[0.06] border border-white/10">
              <RiTimeLine className="text-accent-light text-lg shrink-0" />
              <div>
                <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                  Office Hours
                </div>
                <div className="text-xs font-medium text-white mt-0.5">
                  Mon – Sat: 8:00 AM – 7:00 PM
                </div>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <FooterHeading>Quick Links</FooterHeading>
            <ul className="space-y-2.5 text-sm">
              {quickLinks.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className="inline-flex items-center gap-1 text-slate-400 hover:text-white transition-colors"
                  >
                    <RiArrowRightSLine className="text-royal-500" />
                    <span>{item.label}</span>
                  </a>
                </li>
              ))}
              <li>
                <Link
                  to="/login"
                  className="inline-flex items-center gap-1 text-slate-400 hover:text-white transition-colors"
                >
                  <RiArrowRightSLine className="text-royal-500" />
                  <span>Login</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Programs */}
          <div className="lg:col-span-3">
            <FooterHeading>Programs</FooterHeading>
            <ul className="space-y-2.5 text-sm">
              {programs.map((item) => (
                <li key={item}>
                  <a
                    href="#about"
                    className="inline-flex items-center gap-1 text-slate-400 hover:text-white transition-colors"
                  >
                    <RiArrowRightSLine className="text-royal-500" />
                    <span>{item}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3">
            <FooterHeading>Contact Us</FooterHeading>
            <div className="space-y-3.5 text-sm">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-white/[0.06] flex items-center justify-center text-blue-300 shrink-0 mt-0.5">
                  <RiMapPinLine className="text-base" />
                </div>
                <span className="text-slate-400 leading-relaxed">
                  Lal Building, Ghamaria,
                  <br />
                  Jamshedpur, Jharkhand
                </span>
              </div>

              <a
                href="tel:+917903495153"
                className="flex items-center gap-3 text-slate-400 hover:text-white transition-colors"
              >
                <div className="w-8 h-8 rounded-lg bg-white/[0.06] flex items-center justify-center text-blue-300 shrink-0">
                  <RiPhoneLine className="text-base" />
                </div>
                <span>+91 79034 95153</span>
              </a>

              <a
                href="tel:+918797288121"
                className="flex items-center gap-3 text-slate-400 hover:text-white transition-colors"
              >
                <div className="w-8 h-8 rounded-lg bg-white/[0.06] flex items-center justify-center text-blue-300 shrink-0">
                  <RiPhoneLine className="text-base" />
                </div>
                <span>+91 87972 88121</span>
              </a>

              <a
                href="mailto:kidsjoyland17@gmail.com"
                className="flex items-center gap-3 text-slate-400 hover:text-white transition-colors break-all"
              >
                <div className="w-8 h-8 rounded-lg bg-white/[0.06] flex items-center justify-center text-blue-300 shrink-0">
                  <RiMailLine className="text-base" />
                </div>
                <span>kidsjoyland17@gmail.com</span>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p className="text-center sm:text-left">
            &copy; {year} Kid&apos;s Joyland Smart English School. All rights
            reserved.
          </p>

          <a
            href="#home"
            aria-label="Back to top"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white/[0.06] hover:bg-royal-600 text-white font-medium transition-colors"
          >
            <span>Back to Top</span>
            <RiArrowUpLine className="text-sm" />
          </a>
        </div>
      </div>
    </footer>
  );
}
