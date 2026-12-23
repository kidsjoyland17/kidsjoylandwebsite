import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { RiCheckLine } from "react-icons/ri";
import api from "@/lib/api.js";
import { ROUTES } from "@/constants/routes";
import AuthShell from "@/components/shared/AuthShell";

function StepIndicator({ current }) {
  const steps = ["Email", "OTP", "Reset"];
  return (
    <div className="flex items-center justify-center mb-6">
      {steps.map((label, idx) => {
        const num = idx + 1;
        const done = num < current;
        const active = num === current;
        return (
          <div key={label} className="flex items-center">
            <div className="flex flex-col items-center gap-1">
              <div
                className={`w-7 h-7 rounded-full text-xs font-bold flex items-center justify-center transition-colors ${
                  done
                    ? "bg-emerald-600 text-white"
                    : active
                      ? "bg-royal-700 text-white ring-2 ring-royal-100"
                      : "bg-slate-100 text-slate-400"
                }`}
              >
                {done ? <RiCheckLine className="text-sm" /> : num}
              </div>
              <span
                className={`text-[10px] font-semibold uppercase tracking-wider ${
                  done
                    ? "text-emerald-600"
                    : active
                      ? "text-royal-700"
                      : "text-slate-400"
                }`}
              >
                {label}
              </span>
            </div>
            {idx < steps.length - 1 && (
              <div
                className={`w-12 h-0.5 mx-2 mb-4 rounded-full ${
                  num < current ? "bg-emerald-500" : "bg-slate-200"
                }`}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}

export default function ForgotPasswordPage() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");

  const handleRequestOTP = async (e) => {
    e.preventDefault();
    if (!email) return toast.error("Please enter your email.");
    try {
      setLoading(true);
      await api.post("/auth/forgot-password", { email });
      toast.success("OTP sent! Check your email.");
      setStep(2);
    } catch (err) {
      toast.error(err?.response?.data?.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOTP = async (e) => {
    e.preventDefault();
    if (otp.length !== 6) return toast.error("Enter the 6-digit OTP.");
    try {
      setLoading(true);
      const { data } = await api.post("/auth/verify-otp", { email, otp });
      toast.success("OTP verified!");
      navigate(ROUTES.RESET_PASSWORD, {
        state: { resetToken: data.data.resetToken, email },
      });
    } catch (err) {
      toast.error(err?.response?.data?.message || "Invalid or expired OTP.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthShell
      onBack={() => (step === 2 ? setStep(1) : navigate(ROUTES.LOGIN))}
      backLabel={step === 2 ? "Back" : "Back to Login"}
    >
      <div className="mb-5 text-center">
        <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-royal-600">
          Account Recovery
        </span>
        <h1 className="font-display text-2xl font-bold text-royal-950 mt-1">
          Forgot Password
        </h1>
      </div>

      <StepIndicator current={step} />

      {step === 1 ? (
        <form onSubmit={handleRequestOTP} className="space-y-4">
          <p className="text-sm text-slate-500 leading-relaxed">
            Enter your registered email address and we&apos;ll send you a 6-digit
            OTP.
          </p>
          <div>
            <label
              htmlFor="fp-email"
              className="block text-xs font-semibold text-royal-900 mb-1.5"
            >
              Email Address
            </label>
            <input
              id="fp-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@school.com"
              autoComplete="email"
              className="w-full px-4 py-2.5 rounded-lg border border-slate-200 bg-slate-50/70 text-sm text-royal-950 placeholder:text-slate-400 focus:outline-none focus:bg-white focus:border-royal-500 focus:ring-2 focus:ring-royal-100 transition-all"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 px-6 rounded-lg bg-royal-700 hover:bg-royal-800 disabled:opacity-60 text-white text-sm font-semibold shadow-sm transition-all"
          >
            {loading ? "Sending OTP…" : "Send OTP"}
          </button>
        </form>
      ) : (
        <form onSubmit={handleVerifyOTP} className="space-y-4">
          <p className="text-sm text-slate-500 leading-relaxed">
            Enter the 6-digit OTP sent to{" "}
            <strong className="text-royal-950">{email}</strong>. Valid for 10
            minutes.
          </p>
          <div>
            <label
              htmlFor="fp-otp"
              className="block text-xs font-semibold text-royal-900 mb-1.5"
            >
              One-Time Password
            </label>
            <input
              id="fp-otp"
              type="text"
              value={otp}
              maxLength={6}
              inputMode="numeric"
              onChange={(e) => setOtp(e.target.value.replace(/\D/g, ""))}
              placeholder="• • • • • •"
              className="w-full px-4 py-3 rounded-lg border border-slate-200 bg-slate-50/70 text-2xl font-mono font-bold text-center tracking-[0.4em] text-royal-950 placeholder:text-slate-300 focus:outline-none focus:bg-white focus:border-royal-500 focus:ring-2 focus:ring-royal-100 transition-all"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 px-6 rounded-lg bg-royal-700 hover:bg-royal-800 disabled:opacity-60 text-white text-sm font-semibold shadow-sm transition-all"
          >
            {loading ? "Verifying…" : "Verify OTP"}
          </button>
          <button
            type="button"
            onClick={handleRequestOTP}
            disabled={loading}
            className="w-full text-center text-xs font-semibold text-royal-600 hover:text-royal-800 transition-colors py-1"
          >
            Didn&apos;t receive it? Resend OTP
          </button>
        </form>
      )}
    </AuthShell>
  );
}
