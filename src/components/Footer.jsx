import { Link } from "react-router-dom";
import { useTheme } from "../context/ThemeContext";

export default function Footer() {
  const { isDark } = useTheme();

  return (
    <footer
      style={{
        background: isDark ? "#0f0f1a" : "#f9fafb",
        borderTop: `1px solid ${isDark ? "#2d2d4e" : "#e5e7eb"}`,
        color: isDark ? "#9ca3af" : "#6b7280",
      }}
      className="mt-20"
    >
      <div className="max-w-7xl mx-auto px-6 py-14">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-9 h-9 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center">
                <span className="text-white font-black text-sm">B</span>
              </div>
              <span className="font-bold text-xl" style={{ fontFamily: "'Syne', sans-serif", color: isDark ? "#f9fafb" : "#111827" }}>
                Book<span className="text-indigo-500">Vault</span>
              </span>
            </div>
            <p className="text-sm leading-relaxed max-w-xs">
              Your digital bookstore for discovering, managing, and exploring the world's best books. Built with ❤️ using React.
            </p>
            <div className="flex gap-3 mt-5">
              {["Twitter", "GitHub", "LinkedIn"].map((s) => (
                <a
                  key={s}
                  href="#"
                  className="w-9 h-9 rounded-lg flex items-center justify-center text-xs font-bold transition-all hover:text-indigo-500"
                  style={{ background: isDark ? "#1a1a2e" : "#e5e7eb" }}
                >
                  {s[0]}
                </a>
              ))}
            </div>
          </div>

          {/* Pages */}
          <div>
            <h3 className="font-semibold text-sm mb-4 uppercase tracking-widest" style={{ color: isDark ? "#f9fafb" : "#111827" }}>
              Pages
            </h3>
            <ul className="flex flex-col gap-3">
              {[
                { to: "/", label: "Home" },
                { to: "/books", label: "Books" },
                { to: "/about", label: "About Us" },
                { to: "/contact", label: "Contact" },
              ].map(({ to, label }) => (
                <li key={to}>
                  <Link to={to} className="text-sm transition-colors hover:text-indigo-500">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Account */}
          <div>
            <h3 className="font-semibold text-sm mb-4 uppercase tracking-widest" style={{ color: isDark ? "#f9fafb" : "#111827" }}>
              Account
            </h3>
            <ul className="flex flex-col gap-3">
              {[
                { to: "/signin", label: "Sign In" },
                { to: "/signup", label: "Sign Up" },
              ].map(({ to, label }) => (
                <li key={to}>
                  <Link to={to} className="text-sm transition-colors hover:text-indigo-500">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div
          className="mt-10 pt-6 flex flex-col md:flex-row items-center justify-between gap-4"
          style={{ borderTop: `1px solid ${isDark ? "#2d2d4e" : "#e5e7eb"}` }}
        >
          <p className="text-sm">© 2025 BookVault. All rights reserved.</p>
          <div className="flex gap-6">
            {["Privacy Policy", "Terms of Service", "Cookie Policy"].map((item) => (
              <a key={item} href="#" className="text-xs transition-colors hover:text-indigo-500">
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
