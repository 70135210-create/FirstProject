import { useState } from "react";
import { Link } from "react-router-dom";
import MainLayout from "../../layout/MainLayout";
import { useTheme } from "../../context/ThemeContext";
import { cleanInput, normalizeSearch } from "../../utils/stringUtils";

export default function SignIn() {
  const { isDark } = useTheme();
  const [form, setForm] = useState({ email: "", password: "", remember: false });
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(false);

  const validate = () => {
    const errs = {};
    const email = cleanInput(form.email).toLowerCase();
    if (!email || !email.includes("@") || !email.includes(".")) errs.email = "Enter a valid email";
    if (!form.password || form.password.length < 6) errs.password = "Password must be at least 6 characters";
    return errs;
  };

  const handleSubmit = () => {
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setSuccess(true);
  };

  const inputStyle = {
    background: isDark ? "#1a1a2e" : "#f9fafb",
    border: `1px solid ${isDark ? "#2d2d4e" : "#e5e7eb"}`,
    color: isDark ? "#f9fafb" : "#111827",
    borderRadius: "10px",
    padding: "11px 14px",
    width: "100%",
    fontSize: "14px",
  };

  return (
    <MainLayout>
      <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center px-4 py-16">
        <div className="w-full max-w-md">
          {/* Logo */}
          <div className="text-center mb-8">
            <div className="w-14 h-14 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
              <span className="text-white font-black text-xl">B</span>
            </div>
            <h1 className="text-3xl font-black mb-1" style={{ fontFamily: "'Syne', sans-serif", color: isDark ? "#f9fafb" : "#111827" }}>
              Welcome back
            </h1>
            <p className="text-sm" style={{ color: isDark ? "#6b7280" : "#9ca3af" }}>Sign in to your BookVault account</p>
          </div>

          <div className="rounded-2xl p-8"
            style={{ background: isDark ? "#16213e" : "#ffffff", border: `1px solid ${isDark ? "#2d2d4e" : "#e5e7eb"}` }}>
            {success ? (
              <div className="text-center py-6">
                <span className="text-4xl block mb-3">✅</span>
                <h3 className="text-lg font-black mb-2" style={{ color: isDark ? "#f9fafb" : "#111827" }}>Signed in successfully!</h3>
                <p className="text-sm" style={{ color: isDark ? "#6b7280" : "#9ca3af" }}>
                  Welcome back, <strong className="text-indigo-500">{normalizeSearch(cleanInput(form.email)).split("@")[0]}</strong>!
                </p>
              </div>
            ) : (
              <>
                <div className="flex flex-col gap-4">
                  <div>
                    <label className="text-xs font-semibold mb-1.5 block" style={{ color: isDark ? "#9ca3af" : "#6b7280" }}>
                      Email Address
                    </label>
                    <input
                      type="email"
                      style={{ ...inputStyle, borderColor: errors.email ? "#ef4444" : inputStyle.borderColor }}
                      placeholder="you@example.com"
                      value={form.email}
                      onChange={(e) => { setForm({ ...form, email: e.target.value }); setErrors({ ...errors, email: "" }); }}
                    />
                    {errors.email && <p className="text-xs mt-1" style={{ color: "#ef4444" }}>{errors.email}</p>}
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <label className="text-xs font-semibold" style={{ color: isDark ? "#9ca3af" : "#6b7280" }}>Password</label>
                      <a href="#" className="text-xs text-indigo-500 hover:text-indigo-400">Forgot password?</a>
                    </div>
                    <input
                      type="password"
                      style={{ ...inputStyle, borderColor: errors.password ? "#ef4444" : inputStyle.borderColor }}
                      placeholder="••••••••"
                      value={form.password}
                      onChange={(e) => { setForm({ ...form, password: e.target.value }); setErrors({ ...errors, password: "" }); }}
                    />
                    {errors.password && <p className="text-xs mt-1" style={{ color: "#ef4444" }}>{errors.password}</p>}
                  </div>

                  <label className="flex items-center gap-2 cursor-pointer">
                    <input type="checkbox" checked={form.remember} onChange={(e) => setForm({ ...form, remember: e.target.checked })} />
                    <span className="text-sm" style={{ color: isDark ? "#9ca3af" : "#6b7280" }}>Remember me</span>
                  </label>
                </div>

                <button onClick={handleSubmit}
                  className="w-full mt-5 py-3 text-white font-semibold rounded-xl text-sm transition-all shadow-lg"
                  style={{ background: "linear-gradient(to right, #6366f1, #9333ea)" }}>
                  Sign In →
                </button>

                <p className="text-center text-sm mt-5" style={{ color: isDark ? "#6b7280" : "#9ca3af" }}>
                  Don't have an account?{" "}
                  <Link to="/signup" className="text-indigo-500 font-semibold hover:text-indigo-400">Sign Up</Link>
                </p>
              </>
            )}
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
