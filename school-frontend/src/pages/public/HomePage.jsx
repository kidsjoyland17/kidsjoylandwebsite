import { useState, useEffect, lazy, Suspense } from "react";
import Navbar from "../../components/Navbar";
import Hero from "../../components/Hero";
import About from "../../components/About";
import Gallery from "../../components/Gallery";
import Testimonials from "../../components/Testimonials";
import Contact from "../../components/Contact";
// Loaded only when the admission modal is opened (keeps the first page load smaller)
const Admission = lazy(() => import("../../components/Admission"));
import Footer from "../../components/Footer";
import NoticeTicker from "../../components/NoticeTicker";  // ← new

export default function HomePage() {
  const [openAdmission, setOpenAdmission] = useState(false);

  // Esc closes the admission modal; page behind it must not scroll while it is open
  useEffect(() => {
    if (!openAdmission) return;
    const onKey = (e) => e.key === "Escape" && setOpenAdmission(false);
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [openAdmission]);

  return (
    <div className="bg-[#0A1628] text-white">
      <Navbar onOpenAdmission={() => setOpenAdmission(true)} />

      {/* Notice ticker — fetches public notices, no login needed */}
      <NoticeTicker />

      <Hero />
      <About />
      <Gallery />
      <Testimonials />
      <Contact />
      <Footer />

      {openAdmission && (
        <div
          className="fixed inset-0 z-[9999] bg-black/50 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Admission application"
        >
          <div className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto">
            <button
              aria-label="Close admission form"
              onClick={() => setOpenAdmission(false)}
              className="absolute top-4 right-4 bg-white text-black px-3 py-1 rounded-full"
            >
              ✕
            </button>
            <Suspense fallback={null}>
              <Admission onClose={() => setOpenAdmission(false)} />
            </Suspense>
          </div>
        </div>
      )}
    </div>
  );
}