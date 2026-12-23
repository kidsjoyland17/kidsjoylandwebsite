import {
  RiPresentationLine,
  RiComputerLine,
  RiBook2Line,
  RiRunLine,
  RiPaletteLine,
  RiShieldCheckLine,
  RiArrowRightLine,
} from "react-icons/ri";

const facilities = [
  {
    icon: RiPresentationLine,
    title: "Engaging Classrooms",
    desc: "Well-ventilated, bright learning spaces structured for interactive participation and focused study.",
    tag: "Academics",
  },
  {
    icon: RiComputerLine,
    title: "Smart & Digital Learning",
    desc: "Foundational computer skills and modern visual aids that make complex concepts clear and memorable.",
    tag: "Technology",
  },
  {
    icon: RiBook2Line,
    title: "Reading & Language Focus",
    desc: "Strong emphasis on spoken English, vocabulary building, storytelling, and lifelong reading habits.",
    tag: "Language",
  },
  {
    icon: RiRunLine,
    title: "Sports & Physical Fitness",
    desc: "Regular games, athletic events, and teamwork activities supporting healthy minds and active bodies.",
    tag: "Wellness",
  },
  {
    icon: RiPaletteLine,
    title: "Arts, Music & Culture",
    desc: "Drawing, dance, music, fancy dress, and annual celebrations that nurture creativity and stage poise.",
    tag: "Co-Curricular",
  },
  {
    icon: RiShieldCheckLine,
    title: "Safe & Caring Campus",
    desc: "Attentive supervision, disciplined routines, and a warm atmosphere where every child feels secure.",
    tag: "Care",
  },
];

export default function Facilities({ onOpenAdmission }) {
  return (
    <section id="facilities" className="bg-slate-50 py-16 sm:py-20 lg:py-24 border-t border-slate-200/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-xl">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-royal-100/80 text-royal-700 text-xs font-semibold uppercase tracking-[0.12em] mb-3">
              Campus &amp; Learning
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-[42px] leading-[1.15] text-royal-950">
              A Complete Environment for{" "}
              <span className="text-royal-700">Growth</span>
            </h2>
          </div>
          <p className="text-[15px] text-slate-600 max-w-md leading-relaxed">
            Beyond textbooks, we focus on communication, creativity, fitness,
            and character so every student thrives both inside and outside the
            classroom.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {facilities.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="group bg-white rounded-2xl p-6 sm:p-7 border border-slate-200/80 shadow-card hover:shadow-soft hover:border-royal-200 transition-all duration-300"
              >
                <div className="flex items-center justify-between mb-5">
                  <div className="w-12 h-12 rounded-xl bg-royal-50 text-royal-700 group-hover:bg-royal-700 group-hover:text-white flex items-center justify-center transition-colors">
                    <Icon className="text-2xl" />
                  </div>
                  <span className="text-[11px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full bg-slate-100 text-slate-600">
                    {item.tag}
                  </span>
                </div>
                <h3 className="font-display font-bold text-lg text-royal-950 group-hover:text-royal-700 transition-colors">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>

        {/* Clean Action Banner */}
        <div className="mt-10 rounded-2xl bg-white border border-royal-100 p-6 sm:p-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-card">
          <div>
            <h3 className="font-display text-lg font-bold text-royal-950">
              Want to experience our campus in person?
            </h3>
            <p className="text-sm text-slate-500 mt-0.5">
              Visit us Monday to Saturday, 8:00 AM – 7:00 PM at Lal Building,
              Ghamaria, Jamshedpur.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href="#contact"
              className="px-5 py-2.5 rounded-lg border border-slate-200 text-royal-900 text-sm font-semibold hover:bg-royal-50 hover:border-royal-300 transition-colors"
            >
              Plan a Visit
            </a>
            {onOpenAdmission && (
              <button
                type="button"
                onClick={onOpenAdmission}
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-lg bg-royal-700 hover:bg-royal-800 text-white text-sm font-semibold transition-colors group"
              >
                <span>Apply Now</span>
                <RiArrowRightLine className="group-hover:translate-x-0.5 transition-transform" />
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
