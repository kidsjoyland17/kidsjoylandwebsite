import { useState } from "react";
import {
  RiFileTextLine,
  RiBuildingLine,
  RiCheckboxCircleLine,
  RiUserSmileLine,
  RiArrowDownSLine,
  RiArrowRightLine,
  RiPhoneLine,
} from "react-icons/ri";

const steps = [
  {
    step: "01",
    icon: RiFileTextLine,
    title: "Submit Application",
    desc: "Fill out our quick online admission form or send an enquiry with your child's class details.",
  },
  {
    step: "02",
    icon: RiBuildingLine,
    title: "Campus Visit & Interaction",
    desc: "Meet our team at Ghamaria, Jamshedpur to discuss curriculum, learning goals, and timings.",
  },
  {
    step: "03",
    icon: RiCheckboxCircleLine,
    title: "Document Verification",
    desc: "Bring hardcopy documents to the school office for quick verification and confirmation.",
  },
  {
    step: "04",
    icon: RiUserSmileLine,
    title: "Welcome to Joyland",
    desc: "Complete enrollment and begin your child's rewarding academic journey with us.",
  },
];

const faqs = [
  {
    q: "Which classes are offered at Kid's Joyland Smart English School?",
    a: "We offer English-medium education from Pre-Nursery and Nursery through LKG, UKG, and Classes 1 to 10.",
  },
  {
    q: "What is the medium of instruction?",
    a: "All academic instruction is delivered in English, with strong emphasis on spoken confidence, comprehension, and reading skills from the early years.",
  },
  {
    q: "What are the school office hours for admissions?",
    a: "Our campus office in Lal Building, Ghamaria, Jamshedpur is open Monday to Saturday from 8:00 AM to 7:00 PM. For document submission and verification, visiting between 9:00 AM and 4:00 PM is recommended.",
  },
  {
    q: "How can I apply for admission online?",
    a: "Click the \"Admissions Open\" button anywhere on the website, fill out Student Info, Parent Info, and Admission Details, and submit. You will receive a reference Application ID immediately to share at the school office.",
  },
  {
    q: "How do I reach the admissions helpline?",
    a: "You can call us directly on +91 79034 95153 or +91 87972 88121, or email kidsjoyland17@gmail.com. You can also submit the enquiry form below and our team will respond within 24 hours.",
  },
];

export default function AdmissionsInfo({ onOpenAdmission }) {
  const [openIdx, setOpenIdx] = useState(0);

  return (
    <section
      id="admissions"
      className="bg-slate-50 py-16 sm:py-20 lg:py-24 border-b border-slate-200/60"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Admissions 4-Step Process */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-royal-100/80 text-royal-700 text-xs font-semibold uppercase tracking-[0.12em] mb-3">
            Admissions Process
          </span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-[42px] leading-[1.15] text-royal-950">
            Simple <span className="text-royal-700">4-Step</span> Enrollment
          </h2>
          <p className="mt-3 text-[15px] text-slate-600 leading-relaxed">
            Joining Kid&apos;s Joyland is straightforward and welcoming for
            families.
          </p>
        </div>

        <div className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {/* Desktop connector line */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-11 left-[12%] right-[12%] h-0.5 bg-gradient-to-r from-royal-100 via-royal-300 to-royal-100 z-0"
          />

          {steps.map((s) => {
            const Icon = s.icon;
            return (
              <div
                key={s.step}
                className="relative z-10 bg-white rounded-2xl p-6 border border-slate-200/80 shadow-card hover:shadow-soft hover:border-royal-200 transition-all text-center lg:text-left"
              >
                <div className="inline-flex lg:flex items-center justify-between w-auto lg:w-full mb-4 gap-3">
                  <div className="w-11 h-11 rounded-xl bg-royal-700 text-white flex items-center justify-center shadow-sm">
                    <Icon className="text-xl" />
                  </div>
                  <span className="font-display text-xs font-bold px-2.5 py-1 rounded-full bg-royal-50 text-royal-700">
                    Step {s.step}
                  </span>
                </div>
                <h3 className="font-display font-bold text-lg text-royal-950">
                  {s.title}
                </h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                  {s.desc}
                </p>
              </div>
            );
          })}
        </div>

        <div className="mt-9 flex flex-wrap items-center justify-center gap-3.5">
          {onOpenAdmission && (
            <button
              type="button"
              onClick={onOpenAdmission}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-royal-700 hover:bg-royal-800 text-white text-sm font-semibold shadow-sm transition-all group"
            >
              <span>Start Online Application</span>
              <RiArrowRightLine className="group-hover:translate-x-0.5 transition-transform" />
            </button>
          )}
          <a
            href="tel:+917903495153"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-white border border-slate-200 text-royal-900 text-sm font-semibold hover:bg-royal-50 hover:border-royal-300 transition-all"
          >
            <RiPhoneLine className="text-royal-600" />
            <span>Call +91 79034 95153</span>
          </a>
        </div>

        {/* FAQ Accordion */}
        <div className="mt-20 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-5">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-royal-100/80 text-royal-700 text-xs font-semibold uppercase tracking-[0.12em] mb-3">
              Common Questions
            </span>
            <h3 className="font-display font-bold text-2xl sm:text-3xl text-royal-950 leading-tight">
              Frequently Asked Questions
            </h3>
            <p className="mt-3 text-sm sm:text-[15px] text-slate-600 leading-relaxed">
              Quick answers to the most common questions from parents exploring
              admissions at Kid&apos;s Joyland.
            </p>
            <a
              href="#contact"
              className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-royal-700 hover:text-royal-900 transition-colors"
            >
              <span>Have another question? Ask our office</span>
              <RiArrowRightLine />
            </a>
          </div>

          <div className="lg:col-span-7 space-y-3">
            {faqs.map((item, idx) => {
              const isOpen = openIdx === idx;
              return (
                <div
                  key={item.q}
                  className={`rounded-xl bg-white border transition-all ${
                    isOpen
                      ? "border-royal-200 shadow-card"
                      : "border-slate-200/80 hover:border-slate-300"
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                    className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left"
                  >
                    <span className="font-display font-semibold text-[15px] sm:text-base text-royal-950">
                      {item.q}
                    </span>
                    <RiArrowDownSLine
                      className={`text-xl text-royal-600 shrink-0 transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-5 text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-3">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
