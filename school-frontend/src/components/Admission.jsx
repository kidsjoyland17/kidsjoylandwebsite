import { useState } from "react";
import { CLASSES } from "@/constants/routes";
import {
  MdPerson,
  MdFamilyRestroom,
  MdSchool,
  MdCheck,
} from "react-icons/md";
import logo from "@/assets/logo.png";

const _now = new Date();
const currentYear = _now.getFullYear();
const nextYear = currentYear + 1;
const todayIso = `${_now.getFullYear()}-${String(_now.getMonth() + 1).padStart(2, "0")}-${String(_now.getDate()).padStart(2, "0")}`;

const classLabel = (cls) => (isNaN(Number(cls)) ? cls : `Class ${cls}`);

function SectionHeading({ icon, title, subtitle }) {
  return (
    <div className="flex items-center gap-3 pb-3 mb-5 border-b border-slate-100">
      <div className="w-9 h-9 rounded-lg bg-royal-50 text-royal-700 flex items-center justify-center shrink-0">
        {icon}
      </div>
      <div>
        <h2 className="font-display text-lg font-bold text-royal-950 leading-tight">
          {title}
        </h2>
        {subtitle && (
          <p className="text-xs text-slate-500 mt-0.5">{subtitle}</p>
        )}
      </div>
    </div>
  );
}

function Field({ label, children, full, error }) {
  return (
    <div className={full ? "sm:col-span-2" : ""}>
      <label className="block text-xs font-semibold text-royal-900 mb-1.5">
        {label} <span className="text-rose-500">*</span>
      </label>
      {children}
      {error && (
        <p className="text-xs text-rose-600 font-medium mt-1">{error}</p>
      )}
    </div>
  );
}

function SuccessModal({ email, applicationId, onClose }) {
  const appId = applicationId
    ? String(applicationId).slice(-8).toUpperCase()
    : "";

  return (
    <div className="fixed inset-0 z-[10000] bg-royal-950/75 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl overflow-hidden border border-slate-100 animate-modal-enter">
        <div className="h-1.5 w-full bg-gradient-to-r from-royal-800 via-royal-500 to-royal-800" />
        <div className="p-7 sm:p-8 text-center">
          <div className="w-16 h-16 rounded-full bg-emerald-50 text-emerald-600 border border-emerald-200 flex items-center justify-center mx-auto mb-5">
            <MdCheck size={34} />
          </div>
          <h2 className="font-display text-2xl font-bold text-royal-950">
            Application Submitted!
          </h2>
          <p className="text-sm text-slate-600 mt-2 leading-relaxed">
            Your admission form has been received successfully.
          </p>
          {email && (
            <p className="text-xs font-semibold text-royal-700 mt-2 break-words">
              Our team will contact you using {email}
            </p>
          )}

          {appId && (
            <div className="mt-6 p-4 rounded-xl bg-royal-50 border border-royal-100">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-royal-600">
                Application ID
              </p>
              <strong className="font-display text-2xl font-bold text-royal-950 tracking-wider mt-1 block">
                ADM-{appId}
              </strong>
            </div>
          )}

          <p className="text-xs text-slate-500 mt-5 leading-relaxed">
            Please visit school office with hardcopy documents.
            <br />
            <strong className="text-royal-900">
              Mon – Sat, 9:00 AM – 4:00 PM
            </strong>
          </p>

          <button
            type="button"
            onClick={onClose}
            className="mt-6 w-full py-3 rounded-lg bg-royal-700 hover:bg-royal-800 text-white text-sm font-semibold transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

const emptyForm = {
  firstName: "",
  lastName: "",
  dob: "",
  gender: "",
  fatherName: "",
  motherName: "",
  email: "",
  phone: "",
  address: "",
  classApplying: "",
  year: "",
  admissionType: "",
};

const emptyErrors = Object.fromEntries(
  Object.keys(emptyForm).map((k) => [k, ""])
);

const getInputClass = (hasError) =>
  `w-full px-3.5 py-2.5 rounded-lg border text-sm text-royal-950 placeholder:text-slate-400 focus:outline-none focus:ring-2 transition-all ${
    hasError
      ? "border-rose-400 bg-rose-50/40 focus:border-rose-500 focus:ring-rose-200"
      : "border-slate-200 bg-slate-50/70 focus:bg-white focus:border-royal-500 focus:ring-royal-100"
  }`;

export default function Admission({ onClose }) {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [submittedEmail, setSubmittedEmail] = useState("");
  const [submittedId, setSubmittedId] = useState("");
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState(emptyErrors);
  const [serverError, setServerError] = useState("");

  const set = (key, val) => {
    setForm((f) => ({ ...f, [key]: val }));
    setErrors((e) => ({ ...e, [key]: "" }));
    setServerError("");
  };

  const validate = () => {
    const e = { ...emptyErrors };
    let ok = true;

    if (!form.firstName.trim()) {
      e.firstName = "First name is required";
      ok = false;
    }
    if (!form.lastName.trim()) {
      e.lastName = "Last name is required";
      ok = false;
    }
    if (!form.dob) {
      e.dob = "Date of birth is required";
      ok = false;
    }
    if (!form.gender) {
      e.gender = "Gender is required";
      ok = false;
    }
    if (!form.fatherName.trim()) {
      e.fatherName = "Father's name is required";
      ok = false;
    }
    if (!form.motherName.trim()) {
      e.motherName = "Mother's name is required";
      ok = false;
    }
    if (!form.phone.trim()) {
      e.phone = "Phone number is required";
      ok = false;
    } else if (!/^\d{10}$/.test(form.phone.trim())) {
      e.phone = "Must be exactly 10 digits";
      ok = false;
    }
    if (!form.email.trim()) {
      e.email = "Email is required";
      ok = false;
    } else if (!/\S+@\S+\.\S+/.test(form.email)) {
      e.email = "Enter a valid email address";
      ok = false;
    }
    if (!form.address.trim()) {
      e.address = "Address is required";
      ok = false;
    }
    if (!form.classApplying) {
      e.classApplying = "Please select a class";
      ok = false;
    }
    if (!form.year) {
      e.year = "Academic year is required";
      ok = false;
    }
    if (!form.admissionType) {
      e.admissionType = "Admission type is required";
      ok = false;
    }

    setErrors(e);
    return ok;
  };

  const handleSubmit = async () => {
    if (!validate()) return;

    setLoading(true);
    setServerError("");
    try {
      const formData = new FormData();
      formData.append(
        "childName",
        `${form.firstName.trim()} ${form.lastName.trim()}`
      );
      formData.append("applyingFor", form.classApplying);
      formData.append("childDob", form.dob);
      formData.append("childGender", form.gender);
      formData.append("fatherName", form.fatherName.trim());
      formData.append("motherName", form.motherName.trim());
      formData.append("parentPhone", form.phone.trim());
      formData.append("parentEmail", form.email.trim());
      formData.append("address", form.address.trim());
      formData.append("admissionType", form.admissionType);
      formData.append("year", form.year);

      const res = await fetch(
        `${import.meta.env.VITE_BASE_URL || "http://localhost:5000/api"}/admission`,
        { method: "POST", body: formData }
      );
      const data = await res.json();

      if (!res.ok) {
        setServerError(data.message || "Submission failed. Please try again.");
        return;
      }

      setSubmittedEmail(form.email);
      setSubmittedId(data?.data?._id || "");
      setSubmitted(true);
      setForm(emptyForm);
      setErrors(emptyErrors);
    } catch (err) {
      setServerError("Network error: " + err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white text-slate-900 overflow-hidden">
      {submitted && (
        <SuccessModal
          email={submittedEmail}
          applicationId={submittedId}
          onClose={() => {
            setSubmitted(false);
            if (onClose) onClose();
          }}
        />
      )}

      {/* Royal Blue Header */}
      <div className="relative bg-gradient-to-r from-royal-900 via-royal-800 to-royal-700 text-white px-6 sm:px-8 pt-7 pb-6">
        <div className="flex items-center gap-4 pr-10">
          <img
            src={logo}
            alt="Kid's Joyland logo"
            width={48}
            height={48}
            className="w-12 h-12 rounded-full object-cover ring-2 ring-white/40 shrink-0 block"
          />
          <div>
            <span className="inline-block text-[10px] font-semibold uppercase tracking-[0.16em] text-accent-light mb-0.5">
              Admissions Open · {currentYear}–{nextYear}
            </span>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-white leading-tight">
              Admission Application
            </h1>
            <p className="text-xs text-blue-100 mt-0.5">
              All fields marked with <span className="text-accent-light">*</span>{" "}
              are required.
            </p>
          </div>
        </div>
      </div>

      {/* Form */}
      <div className="p-6 sm:p-8 space-y-7">
        {serverError && (
          <div className="rounded-lg border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700 font-medium">
            {serverError}
          </div>
        )}

        <section>
          <SectionHeading
            icon={<MdPerson size={20} />}
            title="Student Info"
            subtitle="Basic details of the student"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Field label="First Name" error={errors.firstName}>
              <input
                className={getInputClass(errors.firstName)}
                maxLength={58}
                placeholder="Enter first name"
                value={form.firstName}
                onChange={(e) => set("firstName", e.target.value)}
              />
            </Field>
            <Field label="Last Name" error={errors.lastName}>
              <input
                className={getInputClass(errors.lastName)}
                maxLength={58}
                placeholder="Enter last name"
                value={form.lastName}
                onChange={(e) => set("lastName", e.target.value)}
              />
            </Field>
            <Field label="Date of Birth" error={errors.dob}>
              <input
                type="date"
                max={todayIso}
                className={getInputClass(errors.dob)}
                value={form.dob}
                onChange={(e) => set("dob", e.target.value)}
              />
            </Field>
            <Field label="Gender" error={errors.gender}>
              <select
                className={getInputClass(errors.gender)}
                value={form.gender}
                onChange={(e) => set("gender", e.target.value)}
              >
                <option value="">Select gender</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
              </select>
            </Field>
          </div>
        </section>

        <section>
          <SectionHeading
            icon={<MdFamilyRestroom size={20} />}
            title="Parent Info"
            subtitle="Details for official school communication"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Field label="Father's Name" error={errors.fatherName}>
              <input
                className={getInputClass(errors.fatherName)}
                maxLength={120}
                placeholder="Enter father's name"
                value={form.fatherName}
                onChange={(e) => set("fatherName", e.target.value)}
              />
            </Field>
            <Field label="Mother's Name" error={errors.motherName}>
              <input
                className={getInputClass(errors.motherName)}
                maxLength={120}
                placeholder="Enter mother's name"
                value={form.motherName}
                onChange={(e) => set("motherName", e.target.value)}
              />
            </Field>
            <Field label="Phone Number" error={errors.phone}>
              <input
                className={getInputClass(errors.phone)}
                placeholder="10-digit mobile number"
                value={form.phone}
                maxLength={10}
                onChange={(e) =>
                  set("phone", e.target.value.replace(/\D/g, ""))
                }
              />
            </Field>
            <Field label="Email Address" error={errors.email}>
              <input
                type="email"
                maxLength={120}
                className={getInputClass(errors.email)}
                placeholder="Enter email address"
                value={form.email}
                onChange={(e) => set("email", e.target.value)}
              />
            </Field>
            <Field label="Home Address" full error={errors.address}>
              <input
                className={getInputClass(errors.address)}
                maxLength={500}
                placeholder="Enter full address"
                value={form.address}
                onChange={(e) => set("address", e.target.value)}
              />
            </Field>
          </div>
        </section>

        <section>
          <SectionHeading
            icon={<MdSchool size={20} />}
            title="Admission Details"
            subtitle="Preferred class and academic session"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Field label="Class Applying For" error={errors.classApplying}>
              <select
                className={getInputClass(errors.classApplying)}
                value={form.classApplying}
                onChange={(e) => set("classApplying", e.target.value)}
              >
                <option value="">Select class</option>
                {CLASSES.map((c) => (
                  <option key={c} value={c}>
                    {classLabel(c)}
                  </option>
                ))}
              </select>
            </Field>
            <Field label="Academic Year" error={errors.year}>
              <select
                className={getInputClass(errors.year)}
                value={form.year}
                onChange={(e) => set("year", e.target.value)}
              >
                <option value="">Select year</option>
                <option value={`${currentYear}-${nextYear}`}>
                  {currentYear}–{nextYear}
                </option>
                <option value={`${nextYear}-${nextYear + 1}`}>
                  {nextYear}–{nextYear + 1}
                </option>
              </select>
            </Field>
            <Field label="Admission Type" full error={errors.admissionType}>
              <select
                className={getInputClass(errors.admissionType)}
                value={form.admissionType}
                onChange={(e) => set("admissionType", e.target.value)}
              >
                <option value="">Select admission type</option>
                <option value="New">New Admission</option>
                <option value="Transfer">Transfer</option>
                <option value="Re-admission">Re-admission</option>
              </select>
            </Field>
          </div>
        </section>

        <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row items-center gap-3 sm:justify-end">
          <button
            type="button"
            onClick={onClose}
            disabled={loading}
            className="w-full sm:w-auto px-6 py-3 rounded-lg border border-slate-200 text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-colors disabled:opacity-60"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleSubmit}
            disabled={loading}
            className="w-full sm:w-auto px-8 py-3 rounded-lg bg-royal-700 hover:bg-royal-800 text-white text-sm font-semibold shadow-sm transition-colors disabled:opacity-60"
          >
            {loading ? "Submitting…" : "Submit Application"}
          </button>
        </div>
      </div>
    </div>
  );
}
