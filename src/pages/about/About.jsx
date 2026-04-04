import MainLayout from "../../layout/MainLayout";
import { useTheme } from "../../context/ThemeContext";
import { useBooks } from "../../context/BooksContext";
import { computeStats } from "../../utils/objectUtils";

export default function About() {
  const { isDark } = useTheme();
  const { books } = useBooks();
  const stats = computeStats(books);

  const team = [
    { name: "Ahmad Raza", role: "Frontend Developer", avatar: "AR", desc: "Passionate about building clean, responsive UIs with React and Tailwind CSS." },
    { name: "Sara Khan", role: "UI/UX Designer", avatar: "SK", desc: "Creating beautiful user experiences that are accessible and intuitive." },
    { name: "Ali Hassan", role: "JavaScript Engineer", avatar: "AH", desc: "Deep expertise in vanilla JS, array methods, and data manipulation." },
  ];

  const techStack = [
    { name: "React 18", icon: "⚛️", desc: "UI library with hooks and context" },
    { name: "Vite", icon: "⚡", desc: "Lightning-fast build tool" },
    { name: "Tailwind CSS", icon: "🎨", desc: "Utility-first CSS framework" },
    { name: "React Router", icon: "🗺️", desc: "Client-side routing" },
    { name: "localStorage", icon: "💾", desc: "Theme persistence" },
    { name: "JavaScript ES6+", icon: "📜", desc: "Array, string, object methods" },
  ];

  const cardStyle = {
    background: isDark ? "#16213e" : "#f9fafb",
    border: `1px solid ${isDark ? "#2d2d4e" : "#e5e7eb"}`,
    borderRadius: "16px",
  };

  return (
    <MainLayout>
      {/* Hero */}
      <section className="py-20 px-6 text-center" style={{ background: isDark ? "#0f0f1a" : "#fafafa" }}>
        <div className="max-w-3xl mx-auto">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-medium mb-6"
            style={{ background: "rgba(99,102,241,0.1)", color: "#6366f1", border: "1px solid rgba(99,102,241,0.2)" }}>
            Our Story
          </span>
          <h1 className="text-5xl font-black mb-6" style={{ fontFamily: "'Syne', sans-serif", color: isDark ? "#f9fafb" : "#111827" }}>
            About <span className="text-indigo-500">BookVault</span>
          </h1>
          <p className="text-lg leading-relaxed" style={{ color: isDark ? "#9ca3af" : "#6b7280" }}>
            BookVault is a modern digital bookstore built as a JavaScript-focused assignment project. It demonstrates real CRUD operations, advanced array methods, string utilities, object manipulation, and theme toggling — all in a clean, production-quality React app.
          </p>
        </div>
      </section>

      {/* Live Stats */}
      <section className="max-w-7xl mx-auto px-6 py-12">
        <h2 className="text-2xl font-black mb-6 text-center" style={{ fontFamily: "'Syne', sans-serif", color: isDark ? "#f9fafb" : "#111827" }}>
          Live Platform Stats
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: "Total Books", value: stats.total },
            { label: "In Stock", value: stats.inStock },
            { label: "Categories", value: stats.categories },
            { label: "Avg Rating", value: `${stats.avgRating}★` },
          ].map(({ label, value }) => (
            <div key={label} style={cardStyle} className="p-6 text-center">
              <p className="text-3xl font-black text-indigo-500">{value}</p>
              <p className="text-sm mt-2" style={{ color: isDark ? "#6b7280" : "#9ca3af" }}>{label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Mission */}
      <section className="max-w-7xl mx-auto px-6 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div style={cardStyle} className="p-8">
            <span className="text-3xl mb-4 block">🎯</span>
            <h3 className="text-xl font-black mb-3" style={{ color: isDark ? "#f9fafb" : "#111827" }}>Our Mission</h3>
            <p className="text-sm leading-relaxed" style={{ color: isDark ? "#6b7280" : "#9ca3af" }}>
              To demonstrate that real JavaScript logic — not just UI — powers great web applications. Every feature in BookVault is backed by meaningful code: array methods, string utilities, object CRUD, and localStorage persistence.
            </p>
          </div>
          <div style={cardStyle} className="p-8">
            <span className="text-3xl mb-4 block">📚</span>
            <h3 className="text-xl font-black mb-3" style={{ color: isDark ? "#f9fafb" : "#111827" }}>What We Built</h3>
            <p className="text-sm leading-relaxed" style={{ color: isDark ? "#6b7280" : "#9ca3af" }}>
              A fully functional bookstore with Create, Read, Update, and Delete operations. Search across multiple fields using string methods. Filter by 6 criteria using array methods. Sort by price, rating, title, and date. Toggle between dark and light themes with localStorage persistence.
            </p>
          </div>
        </div>
      </section>

      {/* Tech Stack */}
      <section className="max-w-7xl mx-auto px-6 py-10">
        <h2 className="text-2xl font-black mb-2" style={{ fontFamily: "'Syne', sans-serif", color: isDark ? "#f9fafb" : "#111827" }}>
          Technologies Used
        </h2>
        <p className="mb-8 text-sm" style={{ color: isDark ? "#6b7280" : "#9ca3af" }}>Modern stack for a modern bookstore</p>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {techStack.map(({ name, icon, desc }) => (
            <div key={name} style={cardStyle} className="p-5 text-center hover:-translate-y-1 transition-transform">
              <span className="text-2xl block mb-2">{icon}</span>
              <p className="text-sm font-bold mb-1" style={{ color: isDark ? "#f9fafb" : "#111827" }}>{name}</p>
              <p className="text-xs" style={{ color: isDark ? "#4b5563" : "#9ca3af" }}>{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Team */}
      <section className="max-w-7xl mx-auto px-6 py-10 mb-10">
        <h2 className="text-2xl font-black mb-2" style={{ fontFamily: "'Syne', sans-serif", color: isDark ? "#f9fafb" : "#111827" }}>
          Meet the Team
        </h2>
        <p className="mb-8 text-sm" style={{ color: isDark ? "#6b7280" : "#9ca3af" }}>The people behind BookVault</p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {team.map(({ name, role, avatar, desc }) => (
            <div key={name} style={cardStyle} className="p-7">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white text-lg font-black mb-4">
                {avatar}
              </div>
              <h3 className="font-bold text-base mb-1" style={{ color: isDark ? "#f9fafb" : "#111827" }}>{name}</h3>
              <p className="text-xs mb-3 text-indigo-500 font-semibold">{role}</p>
              <p className="text-sm leading-relaxed" style={{ color: isDark ? "#6b7280" : "#9ca3af" }}>{desc}</p>
            </div>
          ))}
        </div>
      </section>
    </MainLayout>
  );
}
