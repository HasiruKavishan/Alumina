import { useState } from "react";
import {
  Eye,
  EyeOff,
  Mail,
  Lock,
  ArrowRight,
  Sparkles,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [focusedField, setFocusedField] = useState<string | null>(null);
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    await new Promise((r) => {
      setTimeout(() => {
        navigate('/dashboard');
      }, 1800)
    });
    setIsLoading(false);
  };

  return (
    <div className="min-h-screen bg-[#0a0a0f] flex items-center justify-center p-4 relative overflow-hidden">

      {/* Ambient background blobs */}
      <div className="absolute top-[-20%] left-[-10%] w-[600px] h-[600px] rounded-full bg-violet-600/10 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-20%] right-[-10%] w-[500px] h-[500px] rounded-full bg-indigo-500/10 blur-[120px] pointer-events-none" />
      <div className="absolute top-[40%] left-[50%] w-[300px] h-[300px] rounded-full bg-fuchsia-600/8 blur-[100px] pointer-events-none" />

      {/* Subtle grid overlay */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />

      {/* Card */}
      <div className="relative w-full max-w-md">

        {/* Glowing border effect */}
        <div className="absolute -inset-[1px] rounded-2xl bg-gradient-to-br from-violet-500/30 via-transparent to-indigo-500/20 pointer-events-none" />

        <div className="relative bg-[#0f0f1a]/90 backdrop-blur-xl rounded-2xl border border-white/[0.06] shadow-2xl shadow-black/50 p-8">

          {/* Header */}
          <div className="mb-8">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-violet-500/25">
                <Sparkles size={16} className="text-white" />
              </div>
              <span className="text-white/90 font-semibold tracking-wide text-sm">
                Alumina
              </span>
            </div>

            <h1 className="text-[28px] font-bold text-white leading-tight tracking-tight">
              Welcome back
            </h1>
            <p className="text-white/40 text-sm mt-1.5 font-normal">
              Sign in to continue to your workspace
            </p>
          </div>

          {/* Social login buttons */}
          <div className="grid grid-cols-2 gap-3 mb-6">
            <button
              type="button"
              className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/[0.08] text-white/70 text-sm font-medium hover:bg-white/[0.08] hover:border-white/[0.14] hover:text-white transition-all duration-200 active:scale-[0.98]"
            >
              GitHub
            </button>
            <button
              type="button"
              className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/[0.08] text-white/70 text-sm font-medium hover:bg-white/[0.08] hover:border-white/[0.14] hover:text-white transition-all duration-200 active:scale-[0.98]"
            >
              Google
            </button>
          </div>

          {/* Divider */}
          <div className="flex items-center gap-3 mb-6">
            <div className="flex-1 h-px bg-white/[0.07]" />
            <span className="text-white/25 text-xs font-medium">
              or continue with email
            </span>
            <div className="flex-1 h-px bg-white/[0.07]" />
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">

            {/* Email field */}
            <div className="space-y-1.5">
              <label className="block text-xs font-medium text-white/50 tracking-wide uppercase">
                Email address
              </label>
              <div
                className={`flex items-center gap-3 px-4 py-3 rounded-xl border transition-all duration-200 ${
                  focusedField === "email"
                    ? "bg-violet-500/[0.06] border-violet-500/40 shadow-[0_0_0_3px_rgba(139,92,246,0.08)]"
                    : "bg-white/[0.03] border-white/[0.07] hover:border-white/[0.12]"
                }`}
              >
                <Mail
                  size={16}
                  className={`shrink-0 transition-colors duration-200 ${
                    focusedField === "email"
                      ? "text-violet-400"
                      : "text-white/25"
                  }`}
                />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  onFocus={() => setFocusedField("email")}
                  onBlur={() => setFocusedField(null)}
                  placeholder="you@example.com"
                  className="flex-1 bg-transparent text-white text-sm placeholder-white/20 outline-none"
                  required
                />
              </div>
            </div>

            {/* Password field */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <label className="block text-xs font-medium text-white/50 tracking-wide uppercase">
                  Password
                </label>
                <a
                  href="#"
                  className="text-xs text-violet-400/80 hover:text-violet-300 transition-colors duration-150"
                >
                  Forgot password?
                </a>
              </div>
              <div
                className={`flex items-center gap-3 px-4 py-3 rounded-xl border transition-all duration-200 ${
                  focusedField === "password"
                    ? "bg-violet-500/[0.06] border-violet-500/40 shadow-[0_0_0_3px_rgba(139,92,246,0.08)]"
                    : "bg-white/[0.03] border-white/[0.07] hover:border-white/[0.12]"
                }`}
              >
                <Lock
                  size={16}
                  className={`shrink-0 transition-colors duration-200 ${
                    focusedField === "password"
                      ? "text-violet-400"
                      : "text-white/25"
                  }`}
                />
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  onFocus={() => setFocusedField("password")}
                  onBlur={() => setFocusedField(null)}
                  placeholder="••••••••••••"
                  className="flex-1 bg-transparent text-white text-sm placeholder-white/20 outline-none"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="shrink-0 text-white/25 hover:text-white/60 transition-colors duration-150"
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            {/* Remember me */}
            <div className="flex items-center gap-2.5 pt-1">
              <button
                type="button"
                className="w-4 h-4 rounded border border-white/[0.15] bg-white/[0.04] flex items-center justify-center hover:border-violet-500/50 transition-colors duration-150"
              >
                <div className="w-2 h-2 rounded-sm bg-violet-500 opacity-0" />
              </button>
              <span className="text-xs text-white/35">
                Remember me for 30 days
              </span>
            </div>

            {/* Submit button */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full mt-2 relative flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-sm text-white overflow-hidden transition-all duration-200 active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed group"
              style={{
                background: isLoading
                  ? "linear-gradient(135deg, #7c3aed, #4f46e5)"
                  : "linear-gradient(135deg, #8b5cf6, #6366f1)",
                boxShadow: "0 4px 24px rgba(139, 92, 246, 0.3)",
              }}
            >
              {/* Shimmer on hover */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-in-out pointer-events-none" />

              {isLoading ? (
                <>
                  <svg
                    className="animate-spin h-4 w-4 text-white/70"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    />
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8v8H4z"
                    />
                  </svg>
                  <span>Signing in…</span>
                </>
              ) : (
                <>
                  <span>Sign in</span>
                  <ArrowRight
                    size={16}
                    className="group-hover:translate-x-0.5 transition-transform duration-200"
                  />
                </>
              )}
            </button>
          </form>

          {/* Footer */}
          <p className="mt-6 text-center text-xs text-white/30">
            Don't have an account?{" "}
            <a
              href="#"
              className="text-violet-400/80 hover:text-violet-300 font-medium transition-colors duration-150"
            >
              Create one free
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}