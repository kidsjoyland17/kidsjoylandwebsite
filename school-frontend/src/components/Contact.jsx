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

const infoCards = [
  {
    icon: RiMailLine,
    label: "Email Us",
    value: "kidsjoyland17@gmail.com",
    href: "mailto:kidsjoyland17@gmail.com",
  },
  {
    icon: RiPhoneLine,
    label: "Helpline",
    value: "+91 79034 95153",
    href: "tel:+917903495153",
  },
  {
    icon: RiTimeLine,
    label: "Office Hours",
    value: "Mon – Sat: 8:00 AM – 7:00 PM",
  },
  {
    icon: RiGlobalLine,
    label: "Website",
    value: "www.kidsjoyland.in",
    href: "https://www.kidsjoyland.in",
  },
];

const inputClass =
  "w-full px-4 py-2.5 rounded-lg border border-slate-200 bg-slate-50/70 text-sm text-royal-950 placeholder:text-slate-400 focus:outline-none focus:bg-white focus:border-royal-500 focus:ring-2 focus:ring-royal-100 transition-all";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const nameRef = useRef();
  const emailRef = useRef();
  const phoneRef = useRef();
  const gradeRef = useRef();
  const messageRef = useRef();

  const clearForm = () => {
    nameRef.current.value = "";
    emailRef.current.value = "";
    phoneRef.current.value = "";
    gradeRef.current.value = "";
    messageRef.current.value = "";
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const phone = phoneRef.current.value.trim();
    if (phone && !/^\d{10}$/.test(phone)) {
      toast.error("Please enter a valid 10-digit phone number.");
      return;
    }
    setLoading(true);
    const grade = gradeRef.current.value;
    try {
      await api.post("/messages", {
        name: nameRef.current.value.trim(),
        email: emailRef.current.value.trim(),
        phone,
        grade,
        message: messageRef.current.value.trim(),
        subject: grade ? `Admission enquiry – ${grade}` : "General enquiry",
      });
      clearForm();
      setSubmitted(true);
      setTimeout(() => setSubmitted(false), 5000);
    } catch (err) {
      toast.error(
        err?.response?.data?.message ||
          "Something went wrong. Please try again later."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="bg-white py-16 sm:py-20 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-royal-50 text-royal-700 text-xs font-semibold uppercase tracking-[0.12em] mb-3">
            Contact Us
          </span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-[42px] leading-[1.15] text-royal-950">
            Get in <span className="text-royal-700">Touch</span> With Us
          </h2>
          <p className="mt-3 text-[15px] text-slate-600 leading-relaxed">
            Interested in admissions or have questions? Reach out and our team
            will respond within 24 hours.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left: Map + Info */}
          <div className="lg:col-span-6 space-y-5">
            <div className="bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-card">
              <div className="px-5 py-3.5 border-b border-slate-100 flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-royal-700 text-white flex items-center justify-center shrink-0">
                  <RiMapPin2Line className="text-lg" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-base text-royal-950 leading-tight">
                    Find Us on Map
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Lal Building, Ghamaria, Jamshedpur, Jharkhand
                  </p>
                </div>
              </div>
              <iframe
                title="Kid's Joyland Smart English School Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3677.636526489018!2d86.1011832!3d22.815928300000003!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39f5e58694b52c27%3A0x15c00c6679da129a!2sKID'S%20JOYLAND%20Smart%20Play%20School!5e0!3m2!1sen!2sin!4v1775362998389!5m2!1sen!2sin"
                width="100%"
                height="280"
                style={{ border: 0, display: "block" }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {infoCards.map((item) => {
                const Icon = item.icon;
                const inner = (
                  <>
                    <div className="w-10 h-10 rounded-xl bg-royal-50 text-royal-700 flex items-center justify-center shrink-0">
                      <Icon className="text-lg" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-[11px] font-semibold uppercase tracking-[0.1em] text-slate-400">
                        {item.label}
                      </div>
                      <div className="text-sm font-semibold text-royal-950 mt-0.5 break-words">
                        {item.value}
                      </div>
                    </div>
                  </>
                );

                return item.href ? (
                  <a
                    key={item.label}
                    href={item.href}
                    target={item.href.startsWith("http") ? "_blank" : undefined}
                    rel={
                      item.href.startsWith("http")
                        ? "noopener noreferrer"
                        : undefined
                    }
                    className="flex items-start gap-3.5 p-4 rounded-xl bg-slate-50 hover:bg-white border border-slate-200/80 hover:border-royal-200 hover:shadow-card transition-all"
                  >
                    {inner}
                  </a>
                ) : (
                  <div
                    key={item.label}
                    className="flex items-start gap-3.5 p-4 rounded-xl bg-slate-50 border border-slate-200/80"
                  >
                    {inner}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right: Enquiry Form */}
          <div className="lg:col-span-6">
            <div className="bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-elevated">
              <div className="h-1.5 w-full bg-gradient-to-r from-royal-800 via-royal-500 to-royal-800" />
              <div className="p-6 sm:p-8">
                {submitted ? (
                  <div className="py-12 text-center animate-fade-in-up">
                    <div className="w-16 h-16 rounded-full bg-emerald-50 text-emerald-600 border border-emerald-200 flex items-center justify-center mx-auto mb-4">
                      <RiCheckLine className="text-3xl" />
                    </div>
                    <h3 className="font-display text-2xl font-bold text-royal-950">
                      Thank You!
                    </h3>
                    <p className="text-sm text-slate-600 mt-2 max-w-sm mx-auto leading-relaxed">
                      We&apos;ve received your enquiry and will get back to you
                      shortly.
                    </p>
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="mt-6 px-5 py-2.5 rounded-lg border border-slate-200 text-xs font-semibold text-royal-900 hover:bg-slate-50 transition-colors"
                    >
                      Send Another Enquiry
                    </button>
                  </div>
                ) : (
                  <>
                    <div className="mb-6">
                      <h3 className="font-display text-2xl font-bold text-royal-950">
                        Enquire Now
                      </h3>
                      <p className="text-sm text-slate-500 mt-1">
                        Fields marked with{" "}
                        <span className="text-rose-500">*</span> are required.
                      </p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-4">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label
                            htmlFor="ct-name"
                            className="block text-xs font-semibold text-royal-900 mb-1.5"
                          >
                            Full Name <span className="text-rose-500">*</span>
                          </label>
                          <input
                            id="ct-name"
                            name="name"
                            autoComplete="name"
                            ref={nameRef}
                            type="text"
                            maxLength={100}
                            placeholder="Your full name"
                            required
                            className={inputClass}
                          />
                        </div>

                        <div>
                          <label
                            htmlFor="ct-phone"
                            className="block text-xs font-semibold text-royal-900 mb-1.5"
                          >
                            Phone Number
                          </label>
                          <input
                            id="ct-phone"
                            ref={phoneRef}
                            type="tel"
                            placeholder="98765 43210"
                            maxLength={10}
                            className={inputClass}
                            onChange={(e) => {
                              const digits = e.target.value
                                .replace(/\D/g, "")
                                .slice(0, 10);
                              e.target.value = digits;
                            }}
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label
                            htmlFor="ct-email"
                            className="block text-xs font-semibold text-royal-900 mb-1.5"
                          >
                            Email Address{" "}
                            <span className="text-rose-500">*</span>
                          </label>
                          <input
                            id="ct-email"
                            name="email"
                            autoComplete="email"
                            ref={emailRef}
                            type="email"
                            maxLength={150}
                            placeholder="your@email.com"
                            required
                            className={inputClass}
                          />
                        </div>

                        <div>
                          <label
                            htmlFor="ct-grade"
                            className="block text-xs font-semibold text-royal-900 mb-1.5"
                          >
                            Admission For Grade
                          </label>
                          <select
                            id="ct-grade"
                            ref={gradeRef}
                            defaultValue=""
                            className={inputClass}
                          >
                            <option value="">Select Grade</option>
                            {[
                              "Nursery / KG",
                              "Grade 1–3",
                              "Grade 4–6",
                              "Grade 7–9",
                              "Grade 10",
                            ].map((g) => (
                              <option key={g} value={g}>
                                {g}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="ct-message"
                          className="block text-xs font-semibold text-royal-900 mb-1.5"
                        >
                          Message
                        </label>
                        <textarea
                          id="ct-message"
                          ref={messageRef}
                          placeholder="Any specific questions or requirements..."
                          maxLength={2000}
                          rows={4}
                          className={`${inputClass} resize-y`}
                        />
                      </div>

                      <button
                        type="submit"
                        disabled={loading}
                        className="w-full py-3.5 px-6 rounded-lg bg-royal-700 hover:bg-royal-800 disabled:opacity-60 disabled:cursor-not-allowed text-white text-sm font-semibold shadow-sm hover:shadow-md flex items-center justify-center gap-2 transition-all"
                      >
                        {loading ? (
                          <span>Sending…</span>
                        ) : (
                          <>
                            <span>Submit Enquiry</span>
                            <RiSendPlaneLine className="text-base" />
                          </>
                        )}
                      </button>
                    </form>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
