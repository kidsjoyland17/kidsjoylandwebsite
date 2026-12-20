import { useState } from "react";
import { CLASSES } from "@/constants/routes";
import {
  MdPerson,
  MdFamilyRestroom,
  MdSchool,
  MdCheck,
} from "react-icons/md";

// Same palette as Hero / Navbar / About / Gallery / Contact / Footer
const NAVY   = "#1F2A44";
const INK    = "#2B2A4C";
const GREEN  = "#3DBE6B";
const ORANGE = "#E8571F";
const DESK   = "#FFD84A";
const RED    = "#D93A2B";
const FONT   = "'Fredoka', 'Baloo 2', 'Comic Sans MS', system-ui, sans-serif";

const currentYear = new Date().getFullYear();
const nextYear    = currentYear + 1;

const classLabel = (cls) => (isNaN(Number(cls)) ? cls : `Class ${cls}`);

function SectionHeading({ icon, title, color }) {
  return (
    <div className="ad-sec-head">
      <div className="ad-sec-ic" style={{ background: color }}>
        {icon}
      </div>
      <h2>{title}</h2>
      <div className="ad-sec-line" />
    </div>
  );
}

function Field({ label, children, full, error }) {
  return (
    <div className={full ? "ad-field ad-full" : "ad-field"}>
      <label className="ad-label">
        {label} <span className="ad-req">*</span>
      </label>
      {children}
      {error && <p className="ad-error">{error}</p>}
    </div>
  );
}

function SuccessModal({ email, applicationId, onClose }) {
  // Real reference number: the last 8 characters of the application's database id
  // (the same record the school sees in the admin panel). Falls back to nothing if
  // the server did not return one.
  const appId = applicationId ? String(applicationId).slice(-8).toUpperCase() : "";

  return (
    <div className="ad-backdrop">
      <div className="ad-modal">
        <div className="ad-modal-badge">
          <MdCheck size={38} />
        </div>
        <h2 className="ad-modal-title">Application Submitted!</h2>
        <p className="ad-modal-text">Your admission form has been sent successfully.</p>
        {email && (
          <p className="ad-modal-email">
            Our team will contact you using {email}
          </p>
        )}
        {appId && (
          <div className="ad-modal-id">
            <p>Application ID</p>
            <strong>ADM-{appId}</strong>
          </div>
        )}
        <p className="ad-modal-text" style={{ fontSize: 14 }}>
          Please visit school office with hardcopy documents.<br />
          <strong>Mon – Sat, 9:00 AM – 4:00 PM</strong>
        </p>
        <button onClick={onClose} className="ad-btn ad-btn-green" style={{ width: "100%", marginTop: 18 }}>
          Close
        </button>
      </div>
    </div>
  );
}

const emptyForm = {
  firstName: "", lastName: "", dob: "", gender: "",
  fatherName: "", motherName: "",
  email: "", phone: "",
  address: "", classApplying: "", year: "", admissionType: "",
};

const emptyErrors = Object.fromEntries(Object.keys(emptyForm).map((k) => [k, ""]));

export default function Admission({ onClose }) {
  const [submitted,      setSubmitted]      = useState(false);
  const [loading,        setLoading]        = useState(false);
  const [submittedEmail, setSubmittedEmail] = useState("");
  const [submittedId,    setSubmittedId]    = useState("");
  const [form,           setForm]           = useState(emptyForm);
  const [errors,         setErrors]         = useState(emptyErrors);
  const [serverError,    setServerError]    = useState("");

  const set = (key, val) => {
    setForm((f) => ({ ...f, [key]: val }));
    setErrors((e) => ({ ...e, [key]: "" }));
    setServerError("");
  };

  const validate = () => {
    const e = { ...emptyErrors };
    let ok = true;

    if (!form.firstName.trim())    { e.firstName    = "First name is required";           ok = false; }
    if (!form.lastName.trim())     { e.lastName     = "Last name is required";            ok = false; }
    if (!form.dob)                 { e.dob          = "Date of birth is required";        ok = false; }
    if (!form.gender)              { e.gender       = "Gender is required";               ok = false; }
    if (!form.fatherName.trim())   { e.fatherName   = "Father's name is required";       ok = false; }
    if (!form.motherName.trim())   { e.motherName   = "Mother's name is required";       ok = false; }
    if (!form.phone.trim())        { e.phone        = "Phone number is required";         ok = false; }
    else if (!/^\d{10}$/.test(form.phone.trim())) {
                                     e.phone        = "Must be exactly 10 digits";        ok = false; }
    if (!form.email.trim())        { e.email        = "Email is required";                ok = false; }
    else if (!/\S+@\S+\.\S+/.test(form.email)) {
                                     e.email        = "Enter a valid email address";      ok = false; }
    if (!form.address.trim())      { e.address      = "Address is required";              ok = false; }
    if (!form.classApplying)       { e.classApplying = "Please select a class";          ok = false; }
    if (!form.year)                { e.year         = "Academic year is required";        ok = false; }
    if (!form.admissionType)       { e.admissionType = "Admission type is required";     ok = false; }

    setErrors(e);
    return ok;
  };

  const handleSubmit = async () => {
    if (!validate()) return;

    setLoading(true);
    setServerError("");
    try {
      const formData = new FormData();
      formData.append("childName",     `${form.firstName.trim()} ${form.lastName.trim()}`);
      formData.append("applyingFor",   form.classApplying);
      formData.append("childDob",      form.dob);
      formData.append("childGender",   form.gender);
      formData.append("fatherName",    form.fatherName.trim());
      formData.append("motherName",    form.motherName.trim());
      formData.append("parentPhone",   form.phone.trim());
      formData.append("parentEmail",   form.email.trim());
      formData.append("address",       form.address.trim());
      formData.append("admissionType", form.admissionType);
      formData.append("year",          form.year);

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

  const cls = (base, key) => `${base} ${errors[key] ? "ad-invalid" : ""}`;

  return (
    <div className="ad-root" style={{ fontFamily: FONT }}>
      {submitted && (
        <SuccessModal email={submittedEmail} applicationId={submittedId} onClose={() => setSubmitted(false)} />
      )}

      <div className="ad-wrap">
        <div className="ad-head">
          <div className="ad-tag">Admissions Open</div>
          <h1 className="ad-title">
            Admission{" "}
            <span className="ad-hl">
              Application
              <svg viewBox="0 0 260 14" preserveAspectRatio="none" aria-hidden="true">
                <path d="M2 8 Q40 2 70 8 T140 7 T200 8 T258 5" fill="none" stroke={ORANGE} strokeWidth="4" strokeLinecap="round" />
              </svg>
            </span>
          </h1>
          <p className="ad-note">All fields marked <span className="ad-req">*</span> are required</p>
        </div>

        <div className="ad-card">
          <div className="ad-holes" aria-hidden="true">
            {Array.from({ length: 6 }, (_, i) => <span key={i} />)}
          </div>

          {serverError && (
            <div className="ad-server-error">{serverError}</div>
          )}

          {/* STUDENT INFO */}
          <div className="ad-section">
            <SectionHeading icon={<MdPerson size={20} />} title="Student Info" color={ORANGE} />
            <div className="ad-grid">
              <Field label="First Name" error={errors.firstName}>
                <input
                  className={cls("ad-input", "firstName")}
                  placeholder="Enter first name"
                  value={form.firstName}
                  onChange={(e) => set("firstName", e.target.value)}
                />
              </Field>
              <Field label="Last Name" error={errors.lastName}>
                <input
                  className={cls("ad-input", "lastName")}
                  placeholder="Enter last name"
                  value={form.lastName}
                  onChange={(e) => set("lastName", e.target.value)}
                />
              </Field>
              <Field label="Date of Birth" error={errors.dob}>
                <input
                  type="date"
                  className={cls("ad-input", "dob")}
                  value={form.dob}
                  onChange={(e) => set("dob", e.target.value)}
                />
              </Field>
              <Field label="Gender" error={errors.gender}>
                <select
                  className={cls("ad-input ad-select", "gender")}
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
          </div>

          {/* PARENT INFO */}
          <div className="ad-section">
            <SectionHeading icon={<MdFamilyRestroom size={20} />} title="Parent Info" color={GREEN} />
            <div className="ad-grid">
              <Field label="Father's Name" error={errors.fatherName}>
                <input
                  className={cls("ad-input", "fatherName")}
                  placeholder="Enter father's name"
                  value={form.fatherName}
                  onChange={(e) => set("fatherName", e.target.value)}
                />
              </Field>
              <Field label="Mother's Name" error={errors.motherName}>
                <input
                  className={cls("ad-input", "motherName")}
                  placeholder="Enter mother's name"
                  value={form.motherName}
                  onChange={(e) => set("motherName", e.target.value)}
                />
              </Field>
              <Field label="Phone Number" error={errors.phone}>
                <input
                  className={cls("ad-input", "phone")}
                  placeholder="10-digit mobile number"
                  value={form.phone}
                  maxLength={10}
                  onChange={(e) => set("phone", e.target.value.replace(/\D/g, ""))}
                />
              </Field>
              <Field label="Email Address" error={errors.email}>
                <input
                  type="email"
                  className={cls("ad-input", "email")}
                  placeholder="Enter email address"
                  value={form.email}
                  onChange={(e) => set("email", e.target.value)}
                />
              </Field>
              <Field label="Home Address" full error={errors.address}>
                <input
                  className={cls("ad-input", "address")}
                  placeholder="Enter full address"
                  value={form.address}
                  onChange={(e) => set("address", e.target.value)}
                />
              </Field>
            </div>
          </div>

          {/* ADMISSION DETAILS */}
          <div className="ad-section">
            <SectionHeading icon={<MdSchool size={20} />} title="Admission Details" color="#3F8EFC" />
            <div className="ad-grid">
              <Field label="Class Applying For" error={errors.classApplying}>
                <select
                  className={cls("ad-input ad-select", "classApplying")}
                  value={form.classApplying}
                  onChange={(e) => set("classApplying", e.target.value)}
                >
                  <option value="">Select class</option>
                  {CLASSES.map((c) => (
                    <option key={c} value={c}>{classLabel(c)}</option>
                  ))}
                </select>
              </Field>
              <Field label="Academic Year" error={errors.year}>
                <select
                  className={cls("ad-input ad-select", "year")}
                  value={form.year}
                  onChange={(e) => set("year", e.target.value)}
                >
                  <option value="">Select year</option>
                  <option value={`${currentYear}-${nextYear}`}>{currentYear}–{nextYear}</option>
                  <option value={`${nextYear}-${nextYear + 1}`}>{nextYear}–{nextYear + 1}</option>
                </select>
              </Field>
              <Field label="Admission Type" full error={errors.admissionType}>
                <select
                  className={cls("ad-input ad-select", "admissionType")}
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
          </div>

          {/* SUBMIT */}
          <div className="ad-actions">
            <button
              onClick={handleSubmit}
              disabled={loading}
              className="ad-btn ad-btn-green"
            >
              {loading ? "Submitting…" : "Submit Application"}
            </button>
            <button
              onClick={onClose}
              disabled={loading}
              className="ad-btn ad-btn-white"
            >
              Cancel
            </button>
          </div>

        </div>
      </div>

      <style>{`

        .ad-root {
          width: 100%; background: ${DESK}; color: ${NAVY};
          padding: 28px 14px 36px; box-sizing: border-box;
        }
        .ad-wrap { width: 100%; max-width: 780px; margin: 0 auto; }

        /* header */
        .ad-head { text-align: center; margin-bottom: 30px; }
        .ad-tag {
          display: inline-block; background: ${ORANGE}; color: #fff;
          border: 2.5px solid ${INK}; border-radius: 30px; padding: 4px 18px;
          font-size: 14px; font-weight: 600; letter-spacing: 0.5px;
          transform: rotate(-2deg); margin-bottom: 14px; box-shadow: 0 3px 0 ${INK};
        }
        .ad-title {
          font-family: ${FONT}; font-weight: 700; color: ${NAVY};
          font-size: clamp(28px, 5vw, 46px); line-height: 1.15; margin: 0 0 12px;
        }
        .ad-hl { position: relative; display: inline-block; color: ${ORANGE}; }
        .ad-hl svg { position: absolute; left: 0; bottom: -8px; width: 100%; height: 12px; }
        .ad-note { font-size: 15px; font-weight: 500; color: ${INK}; margin: 0; }
        .ad-req { color: ${RED}; font-weight: 700; }

        /* notebook-paper card */
        .ad-card {
          position: relative;
          background: repeating-linear-gradient(#fff 0 31px, #D5E4F4 31px 32px);
          background-position: 0 14px;
          border: 3px solid ${INK}; border-radius: 24px; box-shadow: 8px 8px 0 ${INK};
          padding: 40px 32px 32px 64px;
        }
        .ad-card::before {
          content: ""; position: absolute; left: 40px; top: 0; bottom: 0; width: 2px; background: #F29A9A;
        }
        .ad-holes {
          position: absolute; top: -9px; left: 0; right: 0;
          display: flex; justify-content: space-around; padding: 0 28px;
        }
        .ad-holes span { width: 14px; height: 14px; border-radius: 50%; background: ${DESK}; border: 2.5px solid ${INK}; }

        .ad-server-error {
          background: #FFE9E6; color: ${RED}; border: 2.5px solid ${RED}; border-radius: 14px;
          padding: 12px 16px; font-size: 15px; font-weight: 500; margin-bottom: 24px;
        }

        /* sections */
        .ad-section { margin-bottom: 32px; }
        .ad-sec-head { display: flex; align-items: center; gap: 12px; margin-bottom: 18px; }
        .ad-sec-ic {
          width: 38px; height: 38px; border-radius: 50%; flex-shrink: 0; color: #fff;
          border: 3px solid ${INK}; box-shadow: 0 3px 0 ${INK};
          display: flex; align-items: center; justify-content: center;
        }
        .ad-sec-head h2 { font-family: ${FONT}; font-size: 20px; font-weight: 700; color: ${NAVY}; margin: 0; white-space: nowrap; }
        .ad-sec-line { flex: 1; height: 0; border-top: 2.5px dashed ${INK}; opacity: 0.35; }

        .ad-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 16px 18px; }
        .ad-field { min-width: 0; }
        .ad-full { grid-column: 1 / -1; }
        .ad-label { display: block; font-size: 14px; font-weight: 600; color: ${NAVY}; margin-bottom: 7px; }

        .ad-input {
          width: 100%; box-sizing: border-box; padding: 11px 16px;
          border: 2.5px solid ${INK}; border-radius: 14px; background: #fff; color: ${INK};
          font-family: ${FONT}; font-size: 15px; font-weight: 500; outline: none;
          transition: border-color 0.2s, box-shadow 0.2s;
        }
        .ad-input::placeholder { color: #9a9ab5; }
        .ad-input:focus { border-color: ${ORANGE}; box-shadow: 0 3px 0 ${ORANGE}; }
        .ad-invalid { border-color: ${RED}; background: #FFF7F5; }
        .ad-invalid:focus { border-color: ${RED}; box-shadow: 0 3px 0 ${RED}; }
        .ad-select {
          appearance: none; -webkit-appearance: none; cursor: pointer; padding-right: 42px;
          background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='14' height='9' viewBox='0 0 14 9'%3E%3Cpath d='M1.5 1.5 7 7l5.5-5.5' fill='none' stroke='%232B2A4C' stroke-width='2.5' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E");
          background-repeat: no-repeat; background-position: right 16px center;
        }
        .ad-error { font-size: 13px; font-weight: 500; color: ${RED}; margin: 6px 0 0; }

        /* buttons */
        .ad-actions { display: flex; gap: 16px; margin-top: 8px; }
        .ad-btn {
          flex: 1; padding: 12px 24px; border-radius: 50px; cursor: pointer;
          border: 3px solid ${INK}; box-shadow: 0 5px 0 ${INK};
          font-family: ${FONT}; font-weight: 600; font-size: 17px;
          transition: transform 0.2s;
        }
        .ad-btn:hover:not(:disabled) { transform: scale(1.03); }
        .ad-btn:disabled { opacity: 0.6; cursor: not-allowed; }
        .ad-btn-green { background: ${GREEN}; color: #fff; }
        .ad-btn-white { background: #fff; color: ${NAVY}; }

        /* success modal */
        .ad-backdrop {
          position: fixed; inset: 0; z-index: 10000;
          background: rgba(31, 42, 68, 0.85); backdrop-filter: blur(5px);
          display: flex; align-items: center; justify-content: center; padding: 16px;
        }
        .ad-modal {
          width: 100%; max-width: 400px; text-align: center; background: #fff;
          border: 4px solid ${INK}; border-radius: 26px; box-shadow: 8px 8px 0 ${DESK};
          padding: 32px 28px 28px; font-family: ${FONT};
        }
        .ad-modal-badge {
          width: 76px; height: 76px; border-radius: 50%; margin: 0 auto 16px;
          background: ${DESK}; border: 3.5px solid ${INK}; box-shadow: 0 5px 0 ${INK}; color: ${INK};
          display: flex; align-items: center; justify-content: center;
        }
        .ad-modal-title { font-family: ${FONT}; font-size: 26px; font-weight: 700; color: ${NAVY}; margin: 0 0 6px; }
        .ad-modal-text { font-size: 15px; font-weight: 500; color: #4A4A68; line-height: 1.6; margin: 0 0 6px; }
        .ad-modal-email { font-size: 14px; font-weight: 600; color: ${ORANGE}; margin: 0 0 16px; word-break: break-word; }
        .ad-modal-id {
          position: relative; background: #FFF3A3; color: ${INK}; margin: 18px auto 16px; max-width: 240px;
          padding: 16px 14px 12px; transform: rotate(-2deg); box-shadow: 3px 4px 0 rgba(43,42,76,0.25);
        }
        .ad-modal-id::before {
          content: ""; position: absolute; top: -7px; left: 50%; margin-left: -24px;
          width: 48px; height: 13px; background: rgba(255,255,255,0.75); border: 1px solid rgba(43,42,76,0.15);
        }
        .ad-modal-id p { font-size: 13px; font-weight: 500; margin: 0 0 2px; }
        .ad-modal-id strong { font-size: 22px; font-weight: 700; letter-spacing: 2px; }

        @media (max-width: 640px) {
          .ad-grid { grid-template-columns: 1fr; }
          .ad-card { padding: 36px 16px 24px 46px; box-shadow: 6px 6px 0 ${INK}; }
          .ad-card::before { left: 30px; }
          .ad-actions { flex-direction: column; }
          .ad-sec-head h2 { font-size: 18px; }
        }
        @media (prefers-reduced-motion: reduce) {
          .ad-btn, .ad-input { transition: none; }
        }
      `}</style>
    </div>
  );
}