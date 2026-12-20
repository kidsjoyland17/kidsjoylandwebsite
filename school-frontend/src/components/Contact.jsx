import { useRef, useState } from "react";
import {
  RiMapPin2Line,
  RiMailLine,
  RiPhoneLine,
  RiTimeLine,
  RiGlobalLine,
  RiSendPlaneLine,
  RiCheckLine,
} from "react-icons/ri";
import { toast } from "react-toastify";
import api from "@/lib/api";

// Same palette as Hero / Navbar / About / Gallery / Footer
const NAVY   = "#1F2A44";
const INK    = "#2B2A4C";
const GREEN  = "#3DBE6B";
const ORANGE = "#E8571F";
const DESK   = "#FFD84A";
const FONT   = "'Fredoka', 'Baloo 2', 'Comic Sans MS', system-ui, sans-serif";

const NOTE_BG = ["#FFF3A3", "#FFC9D6", "#BFE8FF", "#C8F2C2"];
const NOTE_ROT = [-3, 2.5, 2, -2.5];

// Scalloped edge (same shape as the Navbar top bar)
const SCALLOP = "M0 0 H1200 V4" + "q-25 22-50 0".repeat(24) + "Z";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [loading,   setLoading]   = useState(false);

  const nameRef    = useRef();
  const emailRef   = useRef();
  const phoneRef   = useRef();
  const gradeRef   = useRef();
  const messageRef = useRef();

  const clearForm = () => {
    nameRef.current.value    = "";
    emailRef.current.value   = "";
    phoneRef.current.value   = "";
    gradeRef.current.value   = "";
    messageRef.current.value = "";
  };

  const handleSubmit = async e => {
    e.preventDefault();
    setLoading(true);
    const grade = gradeRef.current.value;
    try {
      await api.post("/messages", {
        name:    nameRef.current.value,
        email:   emailRef.current.value,
        phone:   phoneRef.current.value,
        grade,
        message: messageRef.current.value,
        subject: grade ? `Admission enquiry – ${grade}` : "General enquiry",
      });
      clearForm();
      setSubmitted(true);
      setTimeout(() => setSubmitted(false), 4000);
    } catch {
      toast.error("Something went wrong. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  const infoCards = [
    { icon: RiMailLine,   label: "Email Us",     value: "kidsjoyland17@gmail.com" },
    { icon: RiTimeLine,   label: "Office Hours",  value: "Mon – Sat: 8:00 AM – 7:00 PM" },
    { icon: RiGlobalLine, label: "Website",       value: "www.kidsjoyland.in" },
    { icon: RiPhoneLine,  label: "Helpline",      value: "+91 79034 95153" },
  ];

  return (
    <section id="contact" className="ct-section" style={{ fontFamily: FONT }}>

      {/* scalloped edge in the colour of the section above */}
      <svg className="ct-scallop" aria-hidden="true" viewBox="0 0 1200 22" preserveAspectRatio="none">
        <path d={SCALLOP} fill="#FFFBEF" />
      </svg>

      {/* doodles */}
      <svg className="ct-doodle ct-bob" aria-hidden="true" viewBox="-20 -20 40 40" style={{ left: "3%", top: "110px", width: 34 }}>
        <polygon points="0,-16 4,-5 16,-5 6,2 10,14 0,7 -10,14 -6,2 -16,-5 -4,-5" fill="#fff" stroke={INK} strokeWidth="2.5" strokeLinejoin="round" />
      </svg>
      <svg className="ct-doodle ct-bob" aria-hidden="true" viewBox="-6 -26 72 58" style={{ right: "4%", top: "120px", width: 58, animationDelay: "-1.2s" }}>
        <path d="M0 0 L60 -20 L24 26 Z M24 26 L26 6 L60 -20" fill="#fff" stroke={INK} strokeWidth="3" strokeLinejoin="round" />
      </svg>

      <div className="ct-inner">

        {/* Header */}
        <div className="ct-header">
          <div className="ct-tag">Contact Us</div>
          <h2 className="ct-heading">
            Get in{" "}
            <span className="ct-hl">
              Touch
              <svg viewBox="0 0 260 14" preserveAspectRatio="none" aria-hidden="true">
                <path d="M2 8 Q40 2 70 8 T140 7 T200 8 T258 5" fill="none" stroke={ORANGE} strokeWidth="4" strokeLinecap="round" />
              </svg>
            </span>{" "}
            With Us
          </h2>
          <p className="ct-sub">
            Interested in admissions or have questions? We'd love to hear from you.
            Reach out and our team will respond within 24 hours.
          </p>
        </div>

        {/* Main Grid */}
        <div className="contact-grid">

          {/* Left */}
          <div>
            <h3 className="ct-map-title">
              <RiMapPin2Line style={{ color: ORANGE }} />
              Find Us on Map
            </h3>
            <div className="ct-map">
              <iframe
                title="School Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3677.636526489018!2d86.1011832!3d22.815928300000003!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39f5e58694b52c27%3A0x15c00c6679da129a!2sKID'S%20JOYLAND%20Smart%20Play%20School!5e0!3m2!1sen!2sin!4v1775362998389!5m2!1sen!2sin"
                width="100%"
                height="280"
                style={{ border: 0, display: "block" }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            {/* Info Cards: sticky notes */}
            <div className="ct-notes">
              {infoCards.map((item, i) => {
                const Icon = item.icon;
                return (
                  <div
                    key={i}
                    className="ct-note"
                    style={{
                      background: NOTE_BG[i % NOTE_BG.length],
                      "--r": `${NOTE_ROT[i % NOTE_ROT.length]}deg`,
                      animationDelay: `${-i}s`,
                    }}
                  >
                    <div className="ct-note-ic"><Icon /></div>
                    <div className="ct-note-label">{item.label}</div>
                    <div className="ct-note-value">{item.value}</div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right: Form on notebook paper */}
          <div className="ct-card">
            <div className="ct-holes" aria-hidden="true">
              {Array.from({ length: 6 }, (_, i) => <span key={i} />)}
            </div>

            {submitted ? (
              <div className="ct-thanks">
                <div className="ct-badge"><RiCheckLine /></div>
                <h3>Thank You!</h3>
                <p>We've received your inquiry and will get back to you shortly.</p>
              </div>
            ) : (
              <>
                <h3 className="ct-form-title">
                  Enquire Now
                  <RiSendPlaneLine style={{ color: ORANGE }} />
                </h3>
                <form onSubmit={handleSubmit}>
                  <div className="ct-field">
                    <label htmlFor="ct-name">Full Name *</label>
                    <input id="ct-name" name="name" autoComplete="name" ref={nameRef} type="text" placeholder="Your full name" required className="ct-input" />
                  </div>
                  <div className="ct-field">
                    <label htmlFor="ct-email">Email Address *</label>
                    <input id="ct-email" name="email" autoComplete="email" ref={emailRef} type="email" placeholder="your@email.com" required className="ct-input" />
                  </div>
                  <div className="ct-field">
                    <label htmlFor="ct-phone">Phone Number</label>
                    <input
                      id="ct-phone" ref={phoneRef}
                      type="tel"
                      placeholder="98765 43210"
                      maxLength={10}
                      className="ct-input"
                      onChange={e => {
                        const digits = e.target.value.replace(/\D/g, "").slice(0, 10);
                        e.target.value = digits;
                      }}
                    />
                  </div>
                  <div className="ct-field">
                    <label htmlFor="ct-grade">Admission For Grade</label>
                    <select id="ct-grade" ref={gradeRef} defaultValue="" className="ct-input ct-select">
                      <option value="">Select Grade</option>
                      {["Nursery / KG", "Grade 1–3", "Grade 4–6", "Grade 7–9", "Grade 10"].map(g => (
                        <option key={g} value={g}>{g}</option>
                      ))}
                    </select>
                  </div>
                  <div className="ct-field" style={{ marginBottom: 26 }}>
                    <label htmlFor="ct-message">Message</label>
                    <textarea
                      id="ct-message" ref={messageRef}
                      placeholder="Any specific questions or requirements..."
                      rows={4}
                      className="ct-input"
                      style={{ resize: "vertical" }}
                    />
                  </div>
                  <button type="submit" disabled={loading} className="ct-submit">
                    {loading ? "Sending..." : (
                      <>
                        Submit Enquiry
                        <RiSendPlaneLine style={{ fontSize: "18px" }} />
                      </>
                    )}
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      </div>

      <style>{`

        .ct-section {
          position: relative; overflow: hidden;
          padding: clamp(72px, 8vw, 104px) clamp(16px, 4vw, 24px) clamp(56px, 7vw, 90px);
          background: ${DESK}; color: ${NAVY};
        }
        .ct-scallop { position: absolute; top: -1px; left: 0; width: 100%; height: 14px; z-index: 1; }
        .ct-doodle { position: absolute; pointer-events: none; z-index: 1; }
        .ct-bob { animation: ct-bob 3.4s ease-in-out infinite; }
        @keyframes ct-bob { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-8px); } }
        .ct-inner { position: relative; z-index: 2; max-width: 1200px; margin: 0 auto; }

        /* header */
        .ct-header { text-align: center; margin-bottom: 56px; }
        .ct-tag {
          display: inline-block; background: ${ORANGE}; color: #fff;
          border: 2.5px solid ${INK}; border-radius: 30px; padding: 5px 20px;
          font-size: 14px; font-weight: 600; letter-spacing: 0.5px;
          transform: rotate(-2deg); margin-bottom: 18px; box-shadow: 0 3px 0 ${INK};
        }
        .ct-heading {
          font-family: ${FONT}; font-weight: 700; color: ${NAVY};
          font-size: clamp(30px, 5vw, 56px); line-height: 1.15; margin: 0 0 16px;
        }
        .ct-hl { position: relative; display: inline-block; color: ${ORANGE}; }
        .ct-hl svg { position: absolute; left: 0; bottom: -8px; width: 100%; height: 12px; }
        .ct-sub { color: ${INK}; font-size: clamp(15px, 1.4vw, 17px); font-weight: 500; max-width: 560px; margin: 0 auto; line-height: 1.7; }

        .contact-grid { display: grid; grid-template-columns: 1fr 1.15fr; gap: 44px; align-items: start; }

        /* map */
        .ct-map-title {
          font-family: ${FONT}; color: ${NAVY}; font-size: 24px; font-weight: 700;
          margin: 0 0 16px; display: flex; align-items: center; gap: 8px;
        }
        .ct-map {
          border: 3px solid ${INK}; border-radius: 24px; overflow: hidden;
          box-shadow: 8px 8px 0 ${INK}; background: #fff; margin-bottom: 36px;
        }

        /* sticky-note info cards */
        .ct-notes { display: grid; grid-template-columns: 1fr 1fr; gap: 26px 20px; }
        .ct-note {
          position: relative; padding: 22px 14px 16px; text-align: center; color: ${INK};
          box-shadow: 3px 4px 0 rgba(43,42,76,0.25);
          transform: rotate(var(--r)); animation: ct-wig 4s ease-in-out infinite;
        }
        .ct-note::before {
          content: ""; position: absolute; top: -7px; left: 50%; margin-left: -24px;
          width: 48px; height: 13px; background: rgba(255,255,255,0.7); border: 1px solid rgba(43,42,76,0.15);
        }
        .ct-note-ic {
          width: 40px; height: 40px; border-radius: 50%; margin: 0 auto 8px;
          background: #fff; border: 2.5px solid ${INK}; box-shadow: 0 3px 0 ${INK};
          display: flex; align-items: center; justify-content: center; font-size: 20px; color: ${INK};
        }
        .ct-note-label { font-size: 14px; font-weight: 700; margin-bottom: 3px; }
        .ct-note-value { font-size: 14px; font-weight: 500; line-height: 1.35; word-break: break-word; }
        @keyframes ct-wig {
          0%, 100% { transform: rotate(var(--r)) translateY(0); }
          50%      { transform: rotate(calc(var(--r) + 1.5deg)) translateY(-3px); }
        }

        /* form card: notebook paper */
        .ct-card {
          position: relative; z-index: 2;
          background: repeating-linear-gradient(#fff 0 31px, #D5E4F4 31px 32px);
          background-position: 0 14px;
          border: 3px solid ${INK}; border-radius: 24px; box-shadow: 8px 8px 0 ${INK};
          padding: 44px 34px 34px 64px;
        }
        .ct-card::before {
          content: ""; position: absolute; left: 40px; top: 0; bottom: 0; width: 2px; background: #F29A9A;
        }
        .ct-holes {
          position: absolute; top: -9px; left: 0; right: 0;
          display: flex; justify-content: space-around; padding: 0 28px;
        }
        .ct-holes span {
          width: 14px; height: 14px; border-radius: 50%; background: ${DESK}; border: 2.5px solid ${INK};
        }
        .ct-form-title {
          font-family: ${FONT}; color: ${NAVY}; font-size: 28px; font-weight: 700;
          margin: 0 0 24px; display: flex; align-items: center; gap: 10px;
        }
        .ct-field { margin-bottom: 18px; }
        .ct-field label { display: block; font-size: 14px; font-weight: 600; color: ${NAVY}; margin-bottom: 7px; }
        .ct-input {
          width: 100%; box-sizing: border-box; padding: 12px 16px;
          border: 2.5px solid ${INK}; border-radius: 14px; background: #fff; color: ${INK};
          font-family: ${FONT}; font-size: 15px; font-weight: 500; outline: none;
          transition: border-color 0.2s, box-shadow 0.2s;
        }
        .ct-input::placeholder { color: #9a9ab5; }
        .ct-input:focus { border-color: ${ORANGE}; box-shadow: 0 3px 0 ${ORANGE}; }
        .ct-select {
          appearance: none; -webkit-appearance: none; cursor: pointer; padding-right: 42px;
          background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='14' height='9' viewBox='0 0 14 9'%3E%3Cpath d='M1.5 1.5 7 7l5.5-5.5' fill='none' stroke='%232B2A4C' stroke-width='2.5' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E");
          background-repeat: no-repeat; background-position: right 16px center;
        }
        .ct-submit {
          width: 100%; padding: 13px; cursor: pointer;
          background: ${GREEN}; color: #fff; border: 3px solid ${INK}; border-radius: 50px;
          box-shadow: 0 5px 0 ${INK}; font-family: ${FONT}; font-weight: 600; font-size: 17px;
          display: flex; align-items: center; justify-content: center; gap: 8px;
          transition: transform 0.2s;
        }
        .ct-submit:hover:not(:disabled) { transform: scale(1.03); }
        .ct-submit:disabled { opacity: 0.7; cursor: not-allowed; }

        /* thank-you state */
        .ct-thanks { text-align: center; padding: 36px 0; }
        .ct-badge {
          width: 72px; height: 72px; border-radius: 50%; margin: 0 auto 18px;
          background: ${DESK}; border: 3.5px solid ${INK}; box-shadow: 0 5px 0 ${INK};
          display: flex; align-items: center; justify-content: center; font-size: 36px; color: ${INK};
          animation: ct-bob 2.4s ease-in-out infinite;
        }
        .ct-thanks h3 { font-family: ${FONT}; color: ${NAVY}; font-size: 28px; margin: 0 0 8px; }
        .ct-thanks p { color: ${INK}; font-size: 16px; font-weight: 500; margin: 0; }

        @media (max-width: 900px) {
          .contact-grid { grid-template-columns: 1fr; }
        }
        @media (max-width: 520px) {
          .ct-card { padding: 38px 18px 26px 48px; box-shadow: 6px 6px 0 ${INK}; }
          .ct-card::before { left: 30px; }
          .ct-map { box-shadow: 6px 6px 0 ${INK}; }
          .ct-notes { gap: 24px 14px; }
        }
        @media (prefers-reduced-motion: reduce) {
          .ct-bob, .ct-note, .ct-badge { animation: none; }
          .ct-submit { transition: none; }
        }
      `}</style>
    </section>
  );
}