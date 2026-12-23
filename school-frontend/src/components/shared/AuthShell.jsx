import {
  RiArrowLeftLine,
  RiShieldCheckLine,
  RiBookOpenLine,
  RiAwardLine,
} from "react-icons/ri";
import logo from "@/assets/logo.png";

export default function AuthShell({ onBack, backLabel = "Back to Website", children }) {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col lg:flex-row">
      {/* Left Royal Blue Panel (Desktop) */}
      <aside className="relative hidden lg:flex lg:w-[46%] xl:w-[48%] bg-gradient-to-br from-royal-950 via-royal-900 to-royal-700 text-white flex-col justify-between p-12 xl:p-16 overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-25"
          style={{
            backgroundImage:
              "radial-gradient(circle at 20% 20%, #60A5FA 0%, transparent 45%), radial-gradient(circle at 80% 90%, #F59E0B 0%, transparent 45%)",
          }}
        />

        <div className="relative z-10 flex items-center gap-3.5">
          <img
            src={logo}
            alt="Kid's Joyland logo"
            width={50}
            height={50}
            className="w-[50px] h-[50px] rounded-full object-cover ring-2 ring-white/30 block"
          />
          <div>
            <div className="font-display text-xl font-bold text-white leading-tight">
              Kid&apos;s Joyland
            </div>
            <div className="text-[11px] font-semibold uppercase tracking-[0.16em] text-blue-200 mt-0.5">
              Smart English School
            </div>
          </div>
        </div>

        <div className="relative z-10 max-w-md my-12">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 border border-white/20 text-xs font-semibold text-blue-100 mb-5">
            Staff &amp; Admin Portal
          </span>
          <h2 className="font-display text-4xl font-bold leading-[1.14] text-white">
            Manage Your School With{" "}
            <span className="text-accent-light">Confidence</span>
          </h2>
          <p className="mt-4 text-sm text-blue-100/90 leading-relaxed">
            Access student records, attendance, timetables, results, notices,
            banners, and gallery updates from one fast, secure dashboard.
          </p>

          <div className="mt-8 space-y-3.5">
            {[
              { icon: RiShieldCheckLine, text: "Secure role-based access" },
              { icon: RiBookOpenLine, text: "Live banners, notices & academics" },
              { icon: RiAwardLine, text: "Trusted in Jamshedpur since 2002" },
            ].map(({ icon: Icon, text }) => (
              <div key={text} className="flex items-center gap-3 text-sm text-white/90">
                <div className="w-8 h-8 rounded-lg bg-white/15 flex items-center justify-center shrink-0">
                  <Icon className="text-accent-light text-base" />
                </div>
                <span>{text}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="relative z-10 text-xs text-blue-200/80">
          Lal Building, Ghamaria, Jamshedpur, Jharkhand
        </div>
      </aside>

      {/* Right Form Panel */}
      <main className="flex-1 flex flex-col justify-between p-6 sm:p-10 lg:p-12">
        <div className="w-full max-w-md mx-auto lg:mx-0">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-semibold text-royal-900 bg-white border border-slate-200 hover:border-royal-300 hover:bg-royal-50 shadow-sm transition-all"
          >
            <RiArrowLeftLine className="text-sm text-royal-600" />
            <span>{backLabel}</span>
          </button>
        </div>

        <div className="w-full max-w-md mx-auto my-8">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-elevated overflow-hidden">
            <div className="h-1.5 w-full bg-gradient-to-r from-royal-800 via-royal-500 to-royal-800" />
            <div className="p-7 sm:p-9">
              {/* Mobile Brand */}
              <div className="lg:hidden flex flex-col items-center text-center mb-6">
                <img
                  src={logo}
                  alt="Kid's Joyland logo"
                  width={52}
                  height={52}
                  className="w-[52px] h-[52px] rounded-full object-cover ring-2 ring-royal-100 mb-2.5 block"
                />
                <div className="font-display text-lg font-bold text-royal-950 leading-tight">
                  Kid&apos;s Joyland
                </div>
                <div className="text-[10px] font-semibold uppercase tracking-[0.16em] text-royal-600 mt-0.5">
                  Smart English School
                </div>
              </div>

              {children}
            </div>
          </div>

          <p className="mt-6 text-center text-xs text-slate-400">
            Admin &amp; Teacher login · KJS School Management
          </p>
        </div>

        <div className="h-4" />
      </main>
    </div>
  );
}
