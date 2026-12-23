import { useState, useEffect, lazy, Suspense } from "react";
import { RiCloseLine } from "react-icons/ri";
import Navbar from "../../components/Navbar";
import Hero from "../../components/Hero";
import About from "../../components/About";
import Facilities from "../../components/Facilities";
import Gallery from "../../components/Gallery";
import Testimonials from "../../components/Testimonials";
import AdmissionsInfo from "../../components/AdmissionsInfo";
import Contact from "../../components/Contact";
const Admission = lazy(() => import("../../components/Admission"));
import Footer from "../../components/Footer";
import NoticeTicker from "../../components/NoticeTicker";

export default function HomePage() {
  const [openAdmission, setOpenAdmission] = useState(false);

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
    <div className="min-h-screen bg-white text-slate-900 font-sans antialiased">
      <Navbar onOpenAdmission={() => setOpenAdmission(true)} />
      <NoticeTicker />

      <main>
        <Hero onOpenAdmission={() => setOpenAdmission(true)} />
        <About onOpenAdmission={() => setOpenAdmission(true)} />
        <Facilities onOpenAdmission={() => setOpenAdmission(true)} />
        <Gallery />
        <Testimonials />
        <AdmissionsInfo onOpenAdmission={() => setOpenAdmission(true)} />
        <Contact />
      </main>

      <Footer onOpenAdmission={() => setOpenAdmission(true)} />

      {openAdmission && (
        <div
          className="fixed inset-0 z-[9999] bg-royal-950/65 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label="Admission application"
          onClick={() => setOpenAdmission(false)}
        >
          <div
            className="relative w-full max-w-3xl max-h-[92vh] rounded-2xl bg-white shadow-2xl overflow-hidden flex flex-col animate-modal-enter"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              aria-label="Close admission form"
              onClick={() => setOpenAdmission(false)}
              className="absolute top-4 right-4 z-20 w-9 h-9 rounded-full bg-white/15 hover:bg-white/25 text-white border border-white/25 flex items-center justify-center transition-colors"
            >
              <RiCloseLine className="text-xl" />
            </button>
            <div className="overflow-y-auto flex-1">
              <Suspense
                fallback={
                  <div className="flex flex-col items-center justify-center py-24 gap-3 text-slate-500">
                    <div className="w-8 h-8 rounded-full border-2 border-slate-200 border-t-royal-600 animate-spin" />
                    <span className="text-sm font-medium">Loading form…</span>
                  </div>
                }
              >
                <Admission onClose={() => setOpenAdmission(false)} />
              </Suspense>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
