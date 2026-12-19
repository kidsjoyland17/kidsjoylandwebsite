import { useEffect, useState } from "react";
import api from "@/lib/api";

const NAVY  = "#1F2A44";
const SUN   = "#FFD23F";
const GREEN = "#3DBE6B";
const FONT  = "'Fredoka', 'Baloo 2', 'Comic Sans MS', system-ui, sans-serif";

function formatDate(dateStr) {
  if (!dateStr) return "";
  return new Date(dateStr).toLocaleDateString("en-IN", {
    day: "numeric", month: "short", year: "numeric",
  });
}

export default function NoticeTicker() {
  const [notices, setNotices] = useState([]);
  const [paused, setPaused]   = useState(false);
  const [popup, setPopup]     = useState(null);

  useEffect(() => {
    api.get("/notices/public")
      .then((r) => {
        const list = r.data?.data || [];
        setNotices(list);
      })
      .catch(() => {});
  }, []);

  if (notices.length === 0) return null;

  const items = [...notices, ...notices];

  const closePopup = () => {
    setPopup(null);
    setPaused(false);
  };

  return (
    <>
      <div
        className="w-full overflow-hidden relative z-10"
        style={{
          background: SUN,
          fontFamily: FONT,
          borderTop:    "2px dashed rgba(31,42,68,0.25)",
          borderBottom: "2px dashed rgba(31,42,68,0.25)",
        }}
      >
        {/* Scrolling track */}
        <div
          className="flex items-center py-2.5 notice-track"
          style={{
            animation: paused
              ? "noticescroll 60s linear infinite paused"
              : "noticescroll 60s linear infinite",
            willChange: "transform",
            width: "max-content",
          }}
        >
          {items.map((notice, i) => (
            <span
              key={`${notice._id}-${i}`}
              className="inline-flex items-center gap-2 mx-8 cursor-pointer select-none"
              onClick={() => {
                setPopup(notice);
                setPaused(true);
              }}
            >
              {/* Title */}
              <span
                className="text-sm font-bold whitespace-nowrap hover:underline"
                style={{ color: NAVY }}
              >
                {notice.title}
              </span>

              {/* Dash separator */}
              <span style={{ color: "rgba(31,42,68,0.45)", fontSize: "13px" }}>-</span>

              {/* Message */}
              {notice.message && (
                <span
                  className="text-sm font-medium whitespace-nowrap max-w-[300px] truncate"
                  style={{ color: "rgba(31,42,68,0.85)" }}
                >
                  {notice.message}
                </span>
              )}

              {/* Star separator */}
              <span style={{ color: "#fff", fontSize: "14px", marginLeft: "8px" }}>★</span>
            </span>
          ))}
        </div>

        {/* Left fade */}
        <div
          className="absolute left-0 top-0 bottom-0 w-24 pointer-events-none z-10"
          style={{ background: `linear-gradient(90deg, ${SUN} 60%, transparent 100%)` }}
        />

        {/* Right fade */}
        <div
          className="absolute right-0 top-0 bottom-0 w-24 pointer-events-none z-10"
          style={{ background: `linear-gradient(270deg, ${SUN} 60%, transparent 100%)` }}
        />

        <style>{`
          @import url('https://fonts.googleapis.com/css2?family=Fredoka:wght@400;500;600;700&display=swap');

          @keyframes noticescroll {
            0%   { transform: translateX(0); }
            100% { transform: translateX(-50%); }
          }
          @media (prefers-reduced-motion: reduce) {
            .notice-track { animation-duration: 240s !important; }
          }
        `}</style>
      </div>

      {/* Popup Modal */}
      {popup && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center"
          style={{ background: "rgba(31,42,68,0.55)", backdropFilter: "blur(4px)" }}
          onClick={closePopup}
        >
          <div
            className="relative p-6 max-w-md w-full mx-4"
            style={{
              fontFamily: FONT,
              background: "#ffffff",
              border: `4px solid ${GREEN}`,
              borderRadius: "28px",
              boxShadow: "0 8px 0 rgba(31,42,68,0.15), 0 16px 40px rgba(0,0,0,0.18)",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close button */}
            <button
              onClick={closePopup}
              aria-label="Close notice"
              className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center rounded-full transition-all"
              style={{
                background: SUN,
                color: NAVY,
                border: `2px solid ${GREEN}`,
                fontSize: "15px",
                fontWeight: 700,
              }}
            >
              ✕
            </button>

            {/* Notice label */}
            <div className="mb-4">
              <span
                className="text-xs font-semibold px-3 py-1 rounded-full"
                style={{
                  background: SUN,
                  color: NAVY,
                }}
              >
                Notice
              </span>
            </div>

            {/* Title */}
            <h2
              className="text-xl font-bold mb-3 pr-8"
              style={{ color: NAVY }}
            >
              {popup.title}
            </h2>

            {/* Divider */}
            <div
              className="mb-4"
              style={{ borderTop: `2px dashed ${SUN}` }}
            />

            {/* Full message */}
            <p
              className="text-sm leading-relaxed font-medium"
              style={{ color: "#3a4257" }}
            >
              {popup.message}
            </p>

            {/* Date & Class row */}
            <div
              className="flex items-center justify-between mt-5 pt-4"
              style={{ borderTop: "1px solid rgba(31,42,68,0.08)" }}
            >
              {popup.targetClass && (
                <span
                  className="text-xs font-semibold px-3 py-0.5 rounded-full"
                  style={{
                    background: "rgba(61,190,107,0.14)",
                    color: "#1f7a43",
                    border: "1px solid rgba(61,190,107,0.45)",
                  }}
                >
                  {popup.targetClass}
                </span>
              )}
              {popup.date && (
                <span className="text-xs font-medium" style={{ color: "#7b8497" }}>
                  {formatDate(popup.date)}
                </span>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}