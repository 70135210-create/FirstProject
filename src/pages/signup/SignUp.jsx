import { useState } from "react";
import { Link } from "react-router-dom";
import MainLayout from "../../layout/MainLayout";
import { useTheme } from "../../context/ThemeContext";
import { cleanInput, toTitleCase, validateAndClean } from "../../utils/stringUtils";

export default function SignUp() {
  const { isDark } = useTheme();
  const [form, setForm] = useState({ firstName: "", lastName: "", email: "", password: "", confirm: "", agree: false });
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(false);

  const validate = () => {
    const errs = {};
    const r1 = validateAndClean(form.firstName, "first name");
    if (!r1.valid) errs.firstName = r1.error;
    const r2 = validateAndClean(form.lastName, "last name");
    if (!r2.valid) errs.lastName = r2.error;
    const email = cleanInput(form.email).toLowerCase();
    if (!email || !email.includes("@") || !email.includes(".")) errs.email = "Enter a valid email address";
    if (!form.password || form.password.length < 8) errs.password = "Password must be at least 8 characters";
    if (form.password !== form.confirm) errs.confirm = "Passwords do not match";
    if (!form.agree) errs.agree = "You must accept the terms";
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

  const fullName = `${toTitleCase(cleanInput(form.firstName))} ${toTitleCase(cleanInput(form.lastName))}`.trim();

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
              Create account
            </h1>
            <p className="text-sm" style={{ color: isDark ? "#6b7280" : "#9ca3af" }}>Join BookVault and start your reading journey</p>
          </div>

          <div className="rounded-2xl p-8"
            style={{ background: isDark ? "#16213e" : "#ffffff", border: `1px solid ${isDark ? "#2d2d4e" : "#e5e7eb"}` }}>
            {success ? (
              <div className="text-center py-6">
                <span className="text-4xl block mb-3">🎉</span>
                <h3 className="text-lg font-black mb-2" style={{ color: isDark ? "#f9fafb" : "#111827" }}>Account created!</h3>
                <p className="text-sm mb-4" style={{ color: isDark ? "#6b7280" : "#9ca3af" }}>
                  Welcome, <strong className="text-indigo-500">{fullName}</strong>! Your BookVault account is ready.
                </p>
                <Link to="/signin" className="inline-block px-6 py-3 text-sm font-semibold rounded-xl text-white"
                  style={{ background: "linear-gradient(to right, #6366f1, #9333ea)" }}>
                  Sign In Now
                </Link>
              </div>
            ) : (
              <>
                <div className="flex flex-col gap-4">
                  <div className="grid grid-cols-2 gap-3">
                    {[
                      { key: "firstName", label: "First Name" },
                      { key: "lastName", label: "Last Name" },
                    ].map(({ key, label }) => (
                      <div key={key}>
                        <label className="text-xs font-semibold mb-1.5 block" style={{ color: isDark ? "#9ca3af" : "#6b7280" }}>{label}</label>
                        <input
                          type="text"
                          style={{ ...inputStyle, borderColor: errors[key] ? "#ef4444" : inputStyle.borderColor }}
                          placeholder={label}
                          value={form[key]}
                          onChange={(e) => { setForm({ ...form, [key]: e.target.value }); setErrors({ ...errors, [key]: "" }); }}
                        />
                        {errors[key] && <p className="text-xs mt-1" style={{ color: "#ef4444" }}>{errors[key]}</p>}
                      </div>
                    ))}
                  </div>

                  {[
                    { key: "email", label: "Email Address", type: "email", placeholder: "you@example.com" },
                    { key: "password", label: "Password", type: "password", placeholder: "Min. 8 characters" },
                    { key: "confirm", label: "Confirm Password", type: "password", placeholder: "Repeat password" },
                  ].map(({ key, label, type, placeholder }) => (
                    <div key={key}>
                      <label className="text-xs font-semibold mb-1.5 block" style={{ color: isDark ? "#9ca3af" : "#6b7280" }}>{label}</label>
                      <input
                        type={type}
                        style={{ ...inputStyle, borderColor: errors[key] ? "#ef4444" : inputStyle.borderColor }}
                        placeholder={placeholder}
                        value={form[key]}
                        onChange={(e) => { setForm({ ...form, [key]: e.target.value }); setErrors({ ...errors, [key]: "" }); }}
                      />
                      {errors[key] && <p className="text-xs mt-1" style={{ color: "#ef4444" }}>{errors[key]}</p>}
                    </div>
                  ))}

                  <div>
                    <label className="flex items-start gap-2 cursor-pointer">
                      <input type="checkbox" className="mt-0.5" checked={form.agree}
                        onChange={(e) => { setForm({ ...form, agree: e.target.checked }); setErrors({ ...errors, agree: "" }); }} />
                      <span className="text-xs leading-relaxed" style={{ color: isDark ? "#9ca3af" : "#6b7280" }}>
                        I agree to the{" "}
                        <a href="#" className="text-indigo-500 hover:underline">Terms of Service</a> and{" "}
                        <a href="#" className="text-indigo-500 hover:underline">Privacy Policy</a>
                      </span>
                    </label>
                    {errors.agree && <p className="text-xs mt-1" style={{ color: "#ef4444" }}>{errors.agree}</p>}
                  </div>
                </div>

                <button onClick={handleSubmit}
                  className="w-full mt-5 py-3 text-white font-semibold rounded-xl text-sm transition-all shadow-lg"
                  style={{ background: "linear-gradient(to right, #6366f1, #9333ea)" }}>
                  Create Account →
                </button>

                <p className="text-center text-sm mt-5" style={{ color: isDark ? "#6b7280" : "#9ca3af" }}>
                  Already have an account?{" "}
                  <Link to="/signin" className="text-indigo-500 font-semibold hover:text-indigo-400">Sign In</Link>
                </p>
              </>
            )}
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
