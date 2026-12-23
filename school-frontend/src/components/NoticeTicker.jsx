import { useEffect, useState } from "react";
import { RiMegaphoneLine, RiCloseLine, RiCalendarLine } from "react-icons/ri";
import api from "@/lib/api";
import { readPublicCache, writePublicCache } from "@/lib/publicCache";

function formatDate(dateStr) {
  if (!dateStr) return "";
  return new Date(dateStr).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export default function NoticeTicker() {
  const [notices, setNotices] = useState(
    () => readPublicCache("notices") || []
  );
  const [popup, setPopup] = useState(null);

  useEffect(() => {
    api
      .get("/notices/public")
      .then((r) => {
        const list = r.data?.data || [];
        setNotices(list);
        writePublicCache("notices", list);
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    if (!popup) return;
    const onKey = (e) => e.key === "Escape" && setPopup(null);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [popup]);

  if (notices.length === 0) return null;

  const items = [...notices, ...notices];

  return (
    <>
      <div className="relative z-20 w-full bg-royal-50 border-b border-royal-100 overflow-hidden">
        <div className="max-w-7xl mx-auto flex items-center h-10">
          <div className="relative z-10 shrink-0 h-full px-4 sm:px-5 bg-royal-700 text-white flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.12em]">
            <RiMegaphoneLine className="text-accent-light text-sm" />
            <span className="hidden sm:inline">Notices</span>
          </div>

          <div className="relative flex-1 overflow-hidden h-full flex items-center">
            <div
              className="flex items-center animate-ticker whitespace-nowrap"
              style={{ width: "max-content" }}
            >
              {items.map((notice, i) => (
                <button
                  key={`${notice._id}-${i}`}
                  type="button"
                  onClick={() => setPopup(notice)}
                  className="inline-flex items-center gap-2 mx-7 text-left group cursor-pointer focus:outline-none"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-royal-600 shrink-0" />
                  <span className="text-xs sm:text-[13px] font-semibold text-royal-900 group-hover:text-royal-600 transition-colors">
                    {notice.title}
                  </span>
                  {notice.message && (
                    <>
                      <span className="text-slate-300">–</span>
                      <span className="text-xs sm:text-[13px] text-slate-600 max-w-[280px] truncate">
                        {notice.message}
                      </span>
                    </>
                  )}
                </button>
              ))}
            </div>

            <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-10 bg-gradient-to-r from-royal-50 to-transparent" />
            <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-10 bg-gradient-to-l from-royal-50 to-transparent" />
          </div>
        </div>
      </div>

      {popup && (
        <div
          className="fixed inset-0 z-[9999] bg-royal-950/60 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setPopup(null)}
          role="dialog"
          aria-modal="true"
          aria-label={popup.title}
        >
          <div
            className="relative w-full max-w-md bg-white rounded-2xl shadow-2xl overflow-hidden border border-slate-100 animate-modal-enter"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="h-1.5 w-full bg-gradient-to-r from-royal-800 via-royal-500 to-royal-800" />
            <div className="p-6 sm:p-7">
              <div className="flex items-start justify-between gap-4 mb-4">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] px-3 py-1 rounded-full bg-royal-50 text-royal-700">
                  <RiMegaphoneLine className="text-sm" />
                  Official Notice
                </span>
                <button
                  type="button"
                  onClick={() => setPopup(null)}
                  aria-label="Close notice"
                  className="w-8 h-8 rounded-full border border-slate-200 flex items-center justify-center text-slate-500 hover:bg-slate-50 hover:text-royal-900 transition-colors"
                >
                  <RiCloseLine className="text-lg" />
                </button>
              </div>

              <h2 className="font-display text-xl font-bold text-royal-950 mb-3 leading-snug">
                {popup.title}
              </h2>

              <p className="text-sm text-slate-600 leading-relaxed whitespace-pre-line">
                {popup.message}
              </p>

              {(popup.targetClass || popup.date) && (
                <div className="flex items-center justify-between gap-3 mt-6 pt-4 border-t border-slate-100">
                  {popup.targetClass ? (
                    <span className="text-xs font-semibold px-3 py-1 rounded-full bg-royal-50 text-royal-700">
                      {popup.targetClass}
                    </span>
                  ) : (
                    <span />
                  )}
                  {popup.date && (
                    <span className="inline-flex items-center gap-1.5 text-xs text-slate-500 font-medium">
                      <RiCalendarLine className="text-royal-600" />
                      {formatDate(popup.date)}
                    </span>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
