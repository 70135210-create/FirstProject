import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { useTheme } from "../context/ThemeContext";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();
  const { isDark, toggleTheme } = useTheme();

  const navLinks = [
    { to: "/", label: "Home" },
    { to: "/books", label: "Books" },
    { to: "/about", label: "About" },
    { to: "/contact", label: "Contact" },
  ];

  const authLinks = [
    { to: "/signin", label: "Sign In" },
    { to: "/signup", label: "Sign Up" },
  ];

  return (
    <nav
      style={{
        background: isDark ? "rgba(15,15,26,0.95)" : "rgba(255,255,255,0.95)",
        borderBottom: `1px solid ${isDark ? "#2d2d4e" : "#e5e7eb"}`,
      }}
      className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md shadow-sm"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-9 h-9 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
              <span className="text-white font-black text-sm">B</span>
            </div>
            <span className="font-bold text-xl tracking-tight" style={{ fontFamily: "'Syne', sans-serif", color: isDark ? "#f9fafb" : "#111827" }}>
              Book<span className="text-indigo-500">Vault</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map(({ to, label }) => (
              <Link
                key={to}
                to={to}
                className="px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200"
                style={{
                  background: pathname === to ? "rgba(99,102,241,0.15)" : "transparent",
                  color: pathname === to ? "#6366f1" : isDark ? "#9ca3af" : "#6b7280",
                }}
              >
                {label}
              </Link>
            ))}
          </div>

          {/* Right side: Theme Toggle + Auth */}
          <div className="hidden md:flex items-center gap-3">
            {/* Theme Toggle Button */}
            <button
              onClick={toggleTheme}
              className="w-10 h-10 rounded-xl flex items-center justify-center transition-all"
              style={{
                background: isDark ? "#1a1a2e" : "#f3f4f6",
                border: `1px solid ${isDark ? "#2d2d4e" : "#e5e7eb"}`,
              }}
              title="Toggle theme"
            >
              <span className="text-base">{isDark ? "☀️" : "🌙"}</span>
            </button>

            <Link
              to="/signin"
              className="px-4 py-2 rounded-lg text-sm font-medium transition-all"
              style={{ color: isDark ? "#9ca3af" : "#6b7280" }}
            >
              Sign In
            </Link>
            <Link
              to="/signup"
              className="px-5 py-2 bg-gradient-to-r from-indigo-500 to-purple-600 text-white text-sm font-semibold rounded-lg hover:from-indigo-400 hover:to-purple-500 transition-all shadow-lg"
            >
              Sign Up
            </Link>
          </div>

          {/* Mobile: theme + burger */}
          <div className="md:hidden flex items-center gap-2">
            <button
              onClick={toggleTheme}
              className="w-9 h-9 rounded-lg flex items-center justify-center"
              style={{ background: isDark ? "#1a1a2e" : "#f3f4f6" }}
            >
              <span>{isDark ? "☀️" : "🌙"}</span>
            </button>
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="p-2 rounded-lg transition-colors"
              style={{ color: isDark ? "#9ca3af" : "#6b7280" }}
            >
              {menuOpen ? (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div
          style={{ background: isDark ? "#0f0f1a" : "#ffffff", borderTop: `1px solid ${isDark ? "#2d2d4e" : "#e5e7eb"}` }}
          className="md:hidden px-4 py-4 flex flex-col gap-2"
        >
          {[...navLinks, ...authLinks].map(({ to, label }) => (
            <Link
              key={to}
              to={to}
              onClick={() => setMenuOpen(false)}
              className="px-4 py-2 rounded-lg text-sm font-medium transition-colors"
              style={{
                background: pathname === to ? "rgba(99,102,241,0.15)" : "transparent",
                color: pathname === to ? "#6366f1" : isDark ? "#9ca3af" : "#6b7280",
              }}
            >
              {label}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
}
