import { useState } from "react";
import MainLayout from "../../layout/MainLayout";
import { useTheme } from "../../context/ThemeContext";
import { cleanInput, validateAndClean, toTitleCase } from "../../utils/stringUtils";

export default function Contact() {
  const { isDark } = useTheme();
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const errs = {};
    const r1 = validateAndClean(form.name, "name");
    if (!r1.valid) errs.name = r1.error;
    if (!form.email.trim() || !form.email.includes("@")) errs.email = "Enter a valid email address";
    const r3 = validateAndClean(form.subject, "subject");
    if (!r3.valid) errs.subject = r3.error;
    const r4 = validateAndClean(form.message, "message");
    if (!r4.valid) errs.message = r4.error;
    return errs;
  };

  const handleSubmit = () => {
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setSubmitted(true);
  };

  const inputStyle = {
    background: isDark ? "#1a1a2e" : "#f9fafb",
    border: `1px solid ${isDark ? "#2d2d4e" : "#e5e7eb"}`,
    color: isDark ? "#f9fafb" : "#111827",
    borderRadius: "10px",
    padding: "10px 14px",
    width: "100%",
    fontSize: "14px",
  };

  const cardStyle = {
    background: isDark ? "#16213e" : "#f9fafb",
    border: `1px solid ${isDark ? "#2d2d4e" : "#e5e7eb"}`,
    borderRadius: "16px",
  };

  const contacts = [
    { icon: "📧", label: "Email", value: "hello@bookvault.app" },
    { icon: "📍", label: "Location", value: "Lahore, Pakistan" },
    { icon: "📞", label: "Phone", value: "+92 300 123 4567" },
    { icon: "🕐", label: "Hours", value: "Mon–Fri, 9am–6pm PKT" },
  ];

  return (
    <MainLayout>
      <section className="py-16 px-6 text-center" style={{ background: isDark ? "#0f0f1a" : "#fafafa" }}>
        <div className="max-w-2xl mx-auto">
          <h1 className="text-5xl font-black mb-4" style={{ fontFamily: "'Syne', sans-serif", color: isDark ? "#f9fafb" : "#111827" }}>
            Get in <span className="text-indigo-500">Touch</span>
          </h1>
          <p style={{ color: isDark ? "#9ca3af" : "#6b7280" }}>
            Have a question, suggestion, or just want to say hi? We'd love to hear from you.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 py-10 mb-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Contact Info */}
          <div className="flex flex-col gap-4">
            {contacts.map(({ icon, label, value }) => (
              <div key={label} style={cardStyle} className="p-5 flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center text-xl flex-shrink-0"
                  style={{ background: "rgba(99,102,241,0.1)" }}>
                  {icon}
                </div>
                <div>
                  <p className="text-xs font-semibold mb-0.5" style={{ color: isDark ? "#6b7280" : "#9ca3af" }}>{label}</p>
                  <p className="text-sm font-medium" style={{ color: isDark ? "#f9fafb" : "#111827" }}>{value}</p>
                </div>
              </div>
            ))}

            <div style={cardStyle} className="p-5 mt-2">
              <p className="text-sm font-bold mb-3" style={{ color: isDark ? "#f9fafb" : "#111827" }}>Follow Us</p>
              <div className="flex gap-3">
                {["Twitter", "GitHub", "LinkedIn", "Instagram"].map((s) => (
                  <a key={s} href="#"
                    className="w-9 h-9 rounded-lg flex items-center justify-center text-xs font-bold transition-all hover:text-indigo-500"
                    style={{ background: isDark ? "#0f0f1a" : "#e5e7eb", color: isDark ? "#9ca3af" : "#6b7280" }}>
                    {s[0]}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-2" style={cardStyle}>
            <div className="p-8">
              {submitted ? (
                <div className="text-center py-12">
                  <span className="text-5xl block mb-4">🎉</span>
                  <h3 className="text-2xl font-black mb-3" style={{ color: isDark ? "#f9fafb" : "#111827" }}>Message Sent!</h3>
                  <p className="text-sm mb-6" style={{ color: isDark ? "#9ca3af" : "#6b7280" }}>
                    Thanks, {toTitleCase(cleanInput(form.name))}! We'll get back to you within 24 hours.
                  </p>
                  <button onClick={() => { setForm({ name: "", email: "", subject: "", message: "" }); setSubmitted(false); }}
                    className="px-6 py-3 text-sm font-semibold rounded-xl text-white"
                    style={{ background: "linear-gradient(to right, #6366f1, #9333ea)" }}>
                    Send Another
                  </button>
                </div>
              ) : (
                <>
                  <h2 className="text-xl font-black mb-6" style={{ color: isDark ? "#f9fafb" : "#111827" }}>Send a Message</h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                    {[
                      { key: "name", label: "Your Name", span: 1 },
                      { key: "email", label: "Email Address", span: 1 },
                      { key: "subject", label: "Subject", span: 2 },
                    ].map(({ key, label, span }) => (
                      <div key={key} className={span === 2 ? "sm:col-span-2" : ""}>
                        <label className="text-xs font-semibold mb-1.5 block" style={{ color: isDark ? "#9ca3af" : "#6b7280" }}>{label}</label>
                        <input
                          style={{ ...inputStyle, borderColor: errors[key] ? "#ef4444" : inputStyle.borderColor }}
                          type={key === "email" ? "email" : "text"}
                          placeholder={label}
                          value={form[key]}
                          onChange={(e) => { setForm({ ...form, [key]: e.target.value }); setErrors({ ...errors, [key]: "" }); }}
                        />
                        {errors[key] && <p className="text-xs mt-1" style={{ color: "#ef4444" }}>{errors[key]}</p>}
                      </div>
                    ))}
                    <div className="sm:col-span-2">
                      <label className="text-xs font-semibold mb-1.5 block" style={{ color: isDark ? "#9ca3af" : "#6b7280" }}>Message</label>
                      <textarea
                        style={{ ...inputStyle, height: "120px", resize: "vertical", borderColor: errors.message ? "#ef4444" : inputStyle.borderColor }}
                        placeholder="Write your message..."
                        value={form.message}
                        onChange={(e) => { setForm({ ...form, message: e.target.value }); setErrors({ ...errors, message: "" }); }}
                      />
                      {errors.message && <p className="text-xs mt-1" style={{ color: "#ef4444" }}>{errors.message}</p>}
                    </div>
                  </div>
                  <button onClick={handleSubmit}
                    className="w-full py-3 text-white font-semibold rounded-xl text-sm transition-all"
                    style={{ background: "linear-gradient(to right, #6366f1, #9333ea)" }}>
                    Send Message →
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      </section>
    </MainLayout>
  );
}
