import React, { useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { Eye, EyeOff, Lock, User } from "lucide-react";
import logo from "../assets/kbc_logo.jpeg";
import { useAuth } from "../hooks/useAuth";

const LoginPage = () => {
  const { isAuthenticated, login } = useAuth();
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  if (isAuthenticated) return <Navigate to="/" replace />;

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      await login(username, password);
      navigate("/", { replace: true });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not log in.");
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-stone-100 flex items-center justify-center p-4 sm:p-8">
      <div className="w-full max-w-4xl bg-white rounded-2xl shadow-2xl overflow-hidden flex flex-col md:flex-row animate-fade-in-up">
        {/* Form panel */}
        <div className="flex-1 p-8 sm:p-12 flex flex-col justify-center min-w-0">
          <img src={logo} alt="Kingdom Believers Church" className="w-16 h-16 object-contain mb-6" />
          <h1 className="font-display text-2xl font-bold text-stone-900">Welcome back</h1>
          <p className="text-stone-500 text-sm mt-1.5 mb-8">
            Sign in to the Kingdom Believers Church admin portal.
          </p>

          <form onSubmit={onSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-stone-700 mb-1.5" htmlFor="username">
                Username
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  id="username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="kbc.admin"
                  autoComplete="username"
                  autoFocus
                  className="w-full rounded-lg border border-stone-200 bg-stone-50 pl-10 pr-4 py-2.5 text-sm text-stone-800 outline-none focus:border-red-500 focus:ring-2 focus:ring-red-500/15 transition-colors"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-stone-700 mb-1.5" htmlFor="password">
                Password
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  autoComplete="current-password"
                  className="w-full rounded-lg border border-stone-200 bg-stone-50 pl-10 pr-10 py-2.5 text-sm text-stone-800 outline-none focus:border-red-500 focus:ring-2 focus:ring-red-500/15 transition-colors"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  tabIndex={-1}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-600"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {error && (
              <div className="rounded-lg bg-red-50 border border-red-200 px-4 py-2.5 text-xs text-red-700">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="w-full bg-gradient-to-r from-amber-500 to-red-600 hover:opacity-90 disabled:opacity-60 text-white font-semibold text-sm rounded-lg py-3 transition-opacity mt-2"
            >
              {submitting ? "Signing in..." : "Sign in"}
            </button>
          </form>
        </div>

        {/* Brand panel */}
        <div className="flex-1 bg-gradient-to-br from-stone-900 via-stone-900 to-red-950 p-10 flex flex-col items-center justify-center text-center relative overflow-hidden min-w-0">
          <div
            className="absolute inset-0 opacity-10"
            style={{
              backgroundImage: "radial-gradient(circle, #f59e0b 1px, transparent 1px)",
              backgroundSize: "28px 28px",
            }}
          />
          <div className="relative z-10">
            <img src={logo} alt="" aria-hidden="true" className="w-28 h-28 object-contain mx-auto mb-6 opacity-95" />
            <h2 className="font-display text-xl sm:text-2xl font-bold text-white leading-snug mb-3">
              Manage the{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 to-amber-400">
                Building Pledge
              </span>{" "}
              drive
            </h2>
            <div className="w-12 h-0.5 bg-amber-400 mx-auto mb-4" />
            <p className="text-white/60 text-sm max-w-xs mx-auto leading-relaxed">
              Review every pledge submitted toward our new home, track totals,
              and follow up with givers.
            </p>
          </div>
          <p className="absolute bottom-6 text-white/30 text-xs tracking-wide z-10">
            Kingdom Believers Church
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
