import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { toast } from "react-toastify";
import { RiCheckLine, RiEyeLine, RiEyeOffLine } from "react-icons/ri";
import api from "@/lib/api.js";
import { ROUTES } from "@/constants/routes";
import AuthShell from "@/components/shared/AuthShell";

export default function ResetPasswordPage() {
  const navigate = useNavigate();
  const location = useLocation();

  const resetToken = location.state?.resetToken;
  const email = location.state?.email;

  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (!resetToken) {
      navigate(ROUTES.FORGOT_PASSWORD, { replace: true });
    }
  }, [resetToken, navigate]);

  if (!resetToken) return null;

  const handleReset = async (e) => {
    e.preventDefault();
    if (newPassword.length < 6) {
      return toast.error("Password must be at least 6 characters.");
    }
    if (newPassword !== confirmPassword) {
      return toast.error("Passwords do not match.");
    }
    try {
      setLoading(true);
      await api.post("/auth/reset-password", { resetToken, newPassword });
      setDone(true);
      toast.success("Password reset successfully!");
    } catch (err) {
      toast.error(
        err?.response?.data?.message || "Reset failed. Please start over."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthShell onBack={() => navigate(ROUTES.FORGOT_PASSWORD)} backLabel="Back">
      <div className="mb-5 text-center">
        <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-royal-600">
          Account Recovery
        </span>
        <h1 className="font-display text-2xl font-bold text-royal-950 mt-1">
          Set New Password
        </h1>
      </div>

      <div className="flex items-center justify-center mb-6">
        {["Email", "OTP", "Reset"].map((label, idx) => {
          const isComplete = idx < 2 || done;
          return (
            <div key={label} className="flex items-center">
              <div className="flex flex-col items-center gap-1">
                <div
                  className={`w-7 h-7 rounded-full text-xs font-bold flex items-center justify-center ${
                    isComplete
                      ? "bg-emerald-600 text-white"
                      : "bg-royal-700 text-white ring-2 ring-royal-100"
                  }`}
                >
                  {isComplete ? <RiCheckLine className="text-sm" /> : "3"}
                </div>
                <span
                  className={`text-[10px] font-semibold uppercase tracking-wider ${
                    isComplete ? "text-emerald-600" : "text-royal-700"
                  }`}
                >
                  {label}
                </span>
              </div>
              {idx < 2 && (
                <div className="w-12 h-0.5 mx-2 mb-4 rounded-full bg-emerald-500" />
              )}
            </div>
          );
        })}
      </div>

      {done ? (
        <div className="text-center py-4">
          <div className="w-14 h-14 rounded-full bg-emerald-50 text-emerald-600 border border-emerald-200 flex items-center justify-center mx-auto mb-4">
            <RiCheckLine className="text-3xl" />
          </div>
          <h2 className="font-display text-xl font-bold text-royal-950">
            Password Reset!
          </h2>
          <p className="text-sm text-slate-500 mt-1.5">
            Your password has been updated successfully.
          </p>
          <button
            type="button"
            onClick={() => navigate(ROUTES.LOGIN)}
            className="mt-6 w-full py-3 px-6 rounded-lg bg-royal-700 hover:bg-royal-800 text-white text-sm font-semibold shadow-sm transition-all"
          >
            Back to Login
          </button>
        </div>
      ) : (
        <form onSubmit={handleReset} className="space-y-4">
          <p className="text-sm text-slate-500 leading-relaxed">
            Setting password for{" "}
            <strong className="text-royal-950">{email}</strong>. Choose
            something strong.
          </p>

          <div>
            <label
              htmlFor="rp-new"
              className="block text-xs font-semibold text-royal-900 mb-1.5"
            >
              New Password
            </label>
            <div className="relative">
              <input
                id="rp-new"
                type={showPassword ? "text" : "password"}
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                placeholder="Min. 6 characters"
                className="w-full px-4 py-2.5 pr-11 rounded-lg border border-slate-200 bg-slate-50/70 text-sm text-royal-950 placeholder:text-slate-400 focus:outline-none focus:bg-white focus:border-royal-500 focus:ring-2 focus:ring-royal-100 transition-all"
              />
              <button
                type="button"
                onClick={() => setShowPassword((v) => !v)}
                aria-label={showPassword ? "Hide password" : "Show password"}
                tabIndex={-1}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-royal-700 transition-colors p-1"
              >
                {showPassword ? (
                  <RiEyeOffLine className="text-lg" />
                ) : (
                  <RiEyeLine className="text-lg" />
                )}
              </button>
            </div>
          </div>

          <div>
            <label
              htmlFor="rp-confirm"
              className="block text-xs font-semibold text-royal-900 mb-1.5"
            >
              Confirm Password
            </label>
            <input
              id="rp-confirm"
              type={showPassword ? "text" : "password"}
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="Re-enter password"
              className="w-full px-4 py-2.5 rounded-lg border border-slate-200 bg-slate-50/70 text-sm text-royal-950 placeholder:text-slate-400 focus:outline-none focus:bg-white focus:border-royal-500 focus:ring-2 focus:ring-royal-100 transition-all"
            />
          </div>

          {confirmPassword.length > 0 && (
            <p
              className={`text-xs font-medium -mt-1 ${
                newPassword === confirmPassword
                  ? "text-emerald-600"
                  : "text-rose-600"
              }`}
            >
              {newPassword === confirmPassword
                ? "✓ Passwords match"
                : "✗ Passwords do not match"}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 px-6 rounded-lg bg-royal-700 hover:bg-royal-800 disabled:opacity-60 text-white text-sm font-semibold shadow-sm transition-all"
          >
            {loading ? "Resetting…" : "Reset Password"}
          </button>
        </form>
      )}
    </AuthShell>
  );
}
