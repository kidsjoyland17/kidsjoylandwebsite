import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import { toast } from "react-toastify";
import { ROUTES } from "@/constants/routes";
import { RiEyeLine, RiEyeOffLine, RiArrowRightLine } from "react-icons/ri";
import AuthShell from "@/components/shared/AuthShell";

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e) =>
    setForm((p) => ({ ...p, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.email || !form.password) {
      toast.error("Please fill in all fields.");
      return;
    }

    try {
      setLoading(true);
      const user = await login(form.email, form.password);
      toast.success(`Welcome, ${user.name}!`);
      if (user.role === "admin") {
        navigate(ROUTES.ADMIN_DASHBOARD);
      } else if (user.role === "teacher") {
        navigate(
          user.profileCompleted
            ? ROUTES.TEACHER_DASHBOARD
            : ROUTES.TEACHER_PROFILE
        );
      } else {
        navigate(ROUTES.HOME);
      }
    } catch (err) {
      toast.error(err?.response?.data?.message || "Invalid email or password.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthShell onBack={() => navigate(ROUTES.HOME)} backLabel="Back to Website">
      <div className="mb-6">
        <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-royal-600">
          Portal Access
        </span>
        <h1 className="font-display text-2xl sm:text-[28px] font-bold text-royal-950 mt-1">
          Sign in to your account
        </h1>
        <p className="text-sm text-slate-500 mt-1">
          Enter your school credentials to continue.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label
            htmlFor="login-email"
            className="block text-xs font-semibold text-royal-900 mb-1.5"
          >
            Email Address
          </label>
          <input
            id="login-email"
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            placeholder="you@school.com"
            autoComplete="email"
            className="w-full px-4 py-2.5 rounded-lg border border-slate-200 bg-slate-50/70 text-sm text-royal-950 placeholder:text-slate-400 focus:outline-none focus:bg-white focus:border-royal-500 focus:ring-2 focus:ring-royal-100 transition-all"
          />
        </div>

        <div>
          <div className="flex items-center justify-between mb-1.5">
            <label
              htmlFor="login-password"
              className="block text-xs font-semibold text-royal-900"
            >
              Password
            </label>
            <button
              type="button"
              onClick={() => navigate(ROUTES.FORGOT_PASSWORD)}
              className="text-xs font-semibold text-royal-600 hover:text-royal-800 transition-colors"
            >
              Forgot password?
            </button>
          </div>
          <div className="relative">
            <input
              id="login-password"
              name="password"
              type={showPassword ? "text" : "password"}
              value={form.password}
              onChange={handleChange}
              placeholder="••••••••"
              autoComplete="current-password"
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

        <button
          type="submit"
          disabled={loading}
          className="w-full mt-2 py-3 px-6 rounded-lg bg-royal-700 hover:bg-royal-800 disabled:opacity-60 disabled:cursor-not-allowed text-white text-sm font-semibold shadow-sm hover:shadow-md flex items-center justify-center gap-2 transition-all group"
        >
          <span>{loading ? "Signing in…" : "Sign In"}</span>
          {!loading && (
            <RiArrowRightLine className="text-base group-hover:translate-x-0.5 transition-transform" />
          )}
        </button>
      </form>
    </AuthShell>
  );
}
