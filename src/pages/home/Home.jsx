import { useState } from "react";
import { Link } from "react-router-dom";
import MainLayout from "../../layout/MainLayout";
import { useTheme } from "../../context/ThemeContext";
import { useBooks } from "../../context/BooksContext";
import BookCard from "../../components/BookCard";
import { computeStats } from "../../utils/objectUtils";

function Hero({ isDark }) {
  return (
    <section
      className="relative overflow-hidden py-24 px-6"
      style={{ background: isDark ? "#0f0f1a" : "#fafafa" }}
    >
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -left-40 w-96 h-96 rounded-full" style={{ background: "rgba(99,102,241,0.08)", filter: "blur(80px)" }} />
        <div className="absolute -bottom-40 -right-40 w-96 h-96 rounded-full" style={{ background: "rgba(168,85,247,0.08)", filter: "blur(80px)" }} />
      </div>
      <div className="max-w-7xl mx-auto text-center relative z-10">
        <span
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-medium mb-6"
          style={{ background: "rgba(99,102,241,0.1)", color: "#6366f1", border: "1px solid rgba(99,102,241,0.2)" }}
        >
          <span className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse" />
          12,000+ Books Available
        </span>
        <h1
          className="text-5xl md:text-7xl font-black leading-tight mb-6"
          style={{ fontFamily: "'Syne', sans-serif", color: isDark ? "#f9fafb" : "#111827" }}
        >
          Discover Your Next{" "}
          <span className="bg-gradient-to-r from-indigo-500 to-purple-600 bg-clip-text text-transparent">
            Great Read.
          </span>
        </h1>
        <p className="text-xl max-w-2xl mx-auto mb-10 leading-relaxed" style={{ color: isDark ? "#9ca3af" : "#6b7280" }}>
          BookVault is your all-in-one digital bookstore. Browse, search, filter, and manage books with a seamless modern experience.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            to="/books"
            className="px-8 py-4 bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-semibold rounded-xl text-sm hover:from-indigo-400 hover:to-purple-500 transition-all shadow-xl"
          >
            Browse Books →
          </Link>
          <Link
            to="/signup"
            className="px-8 py-4 font-semibold rounded-xl text-sm transition-all"
            style={{ background: isDark ? "#1a1a2e" : "#f3f4f6", border: `1px solid ${isDark ? "#2d2d4e" : "#e5e7eb"}`, color: isDark ? "#d1d5db" : "#374151" }}
          >
            Create Account
          </Link>
        </div>
        <div className="mt-16 grid grid-cols-3 gap-6 max-w-lg mx-auto">
          {[["12K+", "Books"], ["50K+", "Readers"], ["4.8★", "Avg Rating"]].map(([val, label]) => (
            <div key={label} className="text-center">
              <div className="text-3xl font-black" style={{ color: isDark ? "#f9fafb" : "#111827" }}>{val}</div>
              <div className="text-sm mt-1" style={{ color: isDark ? "#6b7280" : "#9ca3af" }}>{label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function StatsBar({ books, isDark }) {
  const stats = computeStats(books);
  const items = [
    { label: "Total Books", value: stats.total },
    { label: "In Stock", value: stats.inStock },
    { label: "Categories", value: stats.categories },
    { label: "Avg Rating", value: `${stats.avgRating}★` },
  ];
  return (
    <section className="max-w-7xl mx-auto px-6 py-8">
      <div
        className="grid grid-cols-2 md:grid-cols-4 gap-4 rounded-2xl p-6"
        style={{ background: isDark ? "#16213e" : "#f9fafb", border: `1px solid ${isDark ? "#2d2d4e" : "#e5e7eb"}` }}
      >
        {items.map(({ label, value }) => (
          <div key={label} className="text-center">
            <p className="text-2xl font-black text-indigo-500">{value}</p>
            <p className="text-sm mt-1" style={{ color: isDark ? "#6b7280" : "#9ca3af" }}>{label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function FeaturedBooks({ books, isDark }) {
  const featured = books.filter((b) => b.featured);
  return (
    <section className="max-w-7xl mx-auto px-6 py-10">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-3xl font-black mb-1" style={{ fontFamily: "'Syne', sans-serif", color: isDark ? "#f9fafb" : "#111827" }}>
            Featured Books
          </h2>
          <p style={{ color: isDark ? "#6b7280" : "#9ca3af" }}>Hand-picked titles our readers love</p>
        </div>
        <Link to="/books" className="text-sm font-semibold text-indigo-500 hover:text-indigo-400 transition-colors">
          View All →
        </Link>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {featured.map((book) => (
          <BookCard key={book.id} book={book} compact />
        ))}
      </div>
    </section>
  );
}

function Categories({ isDark }) {
  const cats = [
    { name: "Technology", icon: "💻", count: 5 },
    { name: "Self-Help", icon: "🌱", count: 2 },
    { name: "History", icon: "🏛️", count: 1 },
    { name: "Design", icon: "🎨", count: 1 },
    { name: "Psychology", icon: "🧠", count: 1 },
    { name: "Finance", icon: "💰", count: 1 },
    { name: "Fiction", icon: "📖", count: 1 },
  ];
  return (
    <section className="max-w-7xl mx-auto px-6 py-10">
      <h2 className="text-3xl font-black mb-2" style={{ fontFamily: "'Syne', sans-serif", color: isDark ? "#f9fafb" : "#111827" }}>
        Browse by Category
      </h2>
      <p className="mb-8" style={{ color: isDark ? "#6b7280" : "#9ca3af" }}>Find exactly what you're looking for</p>
      <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-7 gap-3">
        {cats.map(({ name, icon, count }) => (
          <Link
            key={name}
            to={`/books?category=${name}`}
            className="flex flex-col items-center gap-2 p-4 rounded-2xl transition-all hover:-translate-y-1"
            style={{ background: isDark ? "#16213e" : "#f9fafb", border: `1px solid ${isDark ? "#2d2d4e" : "#e5e7eb"}` }}
          >
            <span className="text-2xl">{icon}</span>
            <span className="text-xs font-semibold text-center" style={{ color: isDark ? "#d1d5db" : "#374151" }}>{name}</span>
            <span className="text-xs" style={{ color: isDark ? "#4b5563" : "#9ca3af" }}>{count} books</span>
          </Link>
        ))}
      </div>
    </section>
  );
}

function WhySection({ isDark }) {
  const features = [
    { icon: "🔍", title: "Smart Search", desc: "Search by title, author, or category with instant results." },
    { icon: "⚡", title: "5+ Filters", desc: "Filter by price, rating, stock, category and more." },
    { icon: "📝", title: "Full CRUD", desc: "Add, edit, delete, and manage your book collection." },
    { icon: "🌙", title: "Dark Mode", desc: "Theme preference saved automatically with localStorage." },
    { icon: "📱", title: "Responsive", desc: "Works beautifully on every screen size." },
    { icon: "⚙️", title: "Built with JS", desc: "Real array methods, string utils, and object manipulation." },
  ];
  return (
    <section className="max-w-7xl mx-auto px-6 py-16">
      <h2 className="text-3xl font-black mb-2 text-center" style={{ fontFamily: "'Syne', sans-serif", color: isDark ? "#f9fafb" : "#111827" }}>
        Why BookVault?
      </h2>
      <p className="text-center mb-10" style={{ color: isDark ? "#6b7280" : "#9ca3af" }}>Everything you need in one place</p>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {features.map(({ icon, title, desc }) => (
          <div
            key={title}
            className="p-6 rounded-2xl transition-all hover:-translate-y-1"
            style={{ background: isDark ? "#16213e" : "#f9fafb", border: `1px solid ${isDark ? "#2d2d4e" : "#e5e7eb"}` }}
          >
            <div
              className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl mb-4"
              style={{ background: "rgba(99,102,241,0.1)" }}
            >
              {icon}
            </div>
            <h3 className="font-bold mb-2" style={{ color: isDark ? "#f9fafb" : "#111827" }}>{title}</h3>
            <p className="text-sm leading-relaxed" style={{ color: isDark ? "#6b7280" : "#9ca3af" }}>{desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function CTA({ isDark }) {
  return (
    <section className="max-w-7xl mx-auto px-6 py-10 mb-10">
      <div
        className="rounded-2xl p-10 text-center"
        style={{ background: "linear-gradient(135deg, rgba(99,102,241,0.12), rgba(168,85,247,0.12))", border: "1px solid rgba(99,102,241,0.2)" }}
      >
        <h2 className="text-3xl font-black mb-3" style={{ fontFamily: "'Syne', sans-serif", color: isDark ? "#f9fafb" : "#111827" }}>
          Start Your Reading Journey
        </h2>
        <p className="mb-8 max-w-md mx-auto text-sm" style={{ color: isDark ? "#9ca3af" : "#6b7280" }}>
          Join thousands of readers who manage their book collections with BookVault.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link to="/signup" className="px-8 py-3 bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-semibold rounded-xl text-sm hover:from-indigo-400 hover:to-purple-500 transition-all shadow-lg">
            Get Started Free
          </Link>
          <Link to="/books" className="px-8 py-3 font-semibold rounded-xl text-sm transition-all"
            style={{ background: isDark ? "#1a1a2e" : "#ffffff", border: `1px solid ${isDark ? "#2d2d4e" : "#e5e7eb"}`, color: isDark ? "#d1d5db" : "#374151" }}>
            Browse Books
          </Link>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  const { isDark } = useTheme();
  const { books } = useBooks();
  return (
    <MainLayout>
      <Hero isDark={isDark} />
      <StatsBar books={books} isDark={isDark} />
      <FeaturedBooks books={books} isDark={isDark} />
      <Categories isDark={isDark} />
      <WhySection isDark={isDark} />
      <CTA isDark={isDark} />
    </MainLayout>
  );
}
