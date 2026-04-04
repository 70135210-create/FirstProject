import { useState, useMemo } from "react";
import MainLayout from "../../layout/MainLayout";
import { useTheme } from "../../context/ThemeContext";
import { useBooks } from "../../context/BooksContext";
import BookCard from "../../components/BookCard";
import { CATEGORIES } from "../../database/booksData";
import { computeStats } from "../../utils/objectUtils";
import {
  normalizeSearch,
  cleanInput,
  fieldContains,
  toTitleCase,
  formatBookId,
  starsFromRating,
  truncateText,
  validateAndClean,
} from "../../utils/stringUtils";

// ─── ADD / EDIT MODAL ────────────────────────────────────────────────────────
function BookModal({ book, onClose, onSave, isDark }) {
  const isEdit = !!book?.id;
  const empty = { title: "", author: "", category: "Technology", price: "", rating: "", pages: "", publisher: "", description: "", inStock: true, featured: false };
  const [form, setForm] = useState(isEdit ? { ...book, price: String(book.price), rating: String(book.rating), pages: String(book.pages) } : empty);
  const [errors, setErrors] = useState({});

  const validate = () => {
    const errs = {};
    const checks = [
      { field: "title", label: "Title" },
      { field: "author", label: "Author" },
      { field: "publisher", label: "Publisher" },
      { field: "description", label: "Description" },
    ];
    checks.forEach(({ field, label }) => {
      const r = validateAndClean(form[field], label);
      if (!r.valid) errs[field] = r.error;
    });
    if (!form.price || isNaN(form.price) || Number(form.price) <= 0) errs.price = "Enter a valid price";
    if (!form.rating || isNaN(form.rating) || Number(form.rating) < 1 || Number(form.rating) > 5) errs.rating = "Rating must be 1–5";
    if (!form.pages || isNaN(form.pages) || Number(form.pages) < 1) errs.pages = "Enter valid page count";
    return errs;
  };

  const handleSubmit = () => {
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    onSave({ ...form, title: toTitleCase(cleanInput(form.title)), author: toTitleCase(cleanInput(form.author)) });
    onClose();
  };

  const inputStyle = {
    background: isDark ? "#0f0f1a" : "#f9fafb",
    border: `1px solid ${isDark ? "#2d2d4e" : "#e5e7eb"}`,
    color: isDark ? "#f9fafb" : "#111827",
    borderRadius: "10px",
    padding: "8px 12px",
    width: "100%",
    fontSize: "14px",
  };

  const labelStyle = { fontSize: "12px", fontWeight: "500", marginBottom: "4px", display: "block", color: isDark ? "#9ca3af" : "#6b7280" };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ background: "rgba(0,0,0,0.6)" }}>
      <div className="w-full max-w-2xl rounded-2xl p-6 overflow-y-auto max-h-[90vh]"
        style={{ background: isDark ? "#16213e" : "#ffffff", border: `1px solid ${isDark ? "#2d2d4e" : "#e5e7eb"}` }}>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-black" style={{ fontFamily: "'Syne', sans-serif", color: isDark ? "#f9fafb" : "#111827" }}>
            {isEdit ? "Edit Book" : "Add New Book"}
          </h2>
          <button onClick={onClose} className="text-2xl leading-none" style={{ color: isDark ? "#6b7280" : "#9ca3af" }}>×</button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {[
            { key: "title", label: "Title", span: 2 },
            { key: "author", label: "Author" },
            { key: "publisher", label: "Publisher" },
            { key: "price", label: "Price ($)", type: "number" },
            { key: "rating", label: "Rating (1–5)", type: "number" },
            { key: "pages", label: "Pages", type: "number" },
          ].map(({ key, label, span, type }) => (
            <div key={key} className={span === 2 ? "sm:col-span-2" : ""}>
              <label style={labelStyle}>{label}</label>
              <input
                style={{ ...inputStyle, borderColor: errors[key] ? "#ef4444" : inputStyle.borderColor }}
                type={type || "text"}
                value={form[key]}
                onChange={(e) => setForm({ ...form, [key]: e.target.value })}
                placeholder={label}
              />
              {errors[key] && <p className="text-xs mt-1" style={{ color: "#ef4444" }}>{errors[key]}</p>}
            </div>
          ))}

          <div>
            <label style={labelStyle}>Category</label>
            <select style={inputStyle} value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
              {CATEGORIES.filter((c) => c !== "All").map((c) => <option key={c}>{c}</option>)}
            </select>
          </div>

          <div className="flex gap-6 items-center pt-5">
            {[["inStock", "In Stock"], ["featured", "Featured"]].map(([field, label]) => (
              <label key={field} className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" checked={form[field]} onChange={(e) => setForm({ ...form, [field]: e.target.checked })} />
                <span className="text-sm" style={{ color: isDark ? "#d1d5db" : "#374151" }}>{label}</span>
              </label>
            ))}
          </div>

          <div className="sm:col-span-2">
            <label style={labelStyle}>Description</label>
            <textarea
              style={{ ...inputStyle, height: "80px", resize: "vertical", borderColor: errors.description ? "#ef4444" : inputStyle.borderColor }}
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              placeholder="Book description..."
            />
            {errors.description && <p className="text-xs mt-1" style={{ color: "#ef4444" }}>{errors.description}</p>}
          </div>
        </div>

        <div className="flex gap-3 mt-6">
          <button onClick={onClose} className="flex-1 py-3 rounded-xl text-sm font-semibold transition-all"
            style={{ background: isDark ? "#1a1a2e" : "#f3f4f6", color: isDark ? "#9ca3af" : "#6b7280" }}>
            Cancel
          </button>
          <button onClick={handleSubmit} className="flex-1 py-3 rounded-xl text-sm font-semibold text-white transition-all"
            style={{ background: "linear-gradient(to right, #6366f1, #9333ea)" }}>
            {isEdit ? "Save Changes" : "Add Book"}
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── MAIN BOOKS PAGE ─────────────────────────────────────────────────────────
export default function Books() {
  const { isDark } = useTheme();
  const { books, addBook, updateBook, deleteBook, toggleStock } = useBooks();

  // Filter state
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sortBy, setSortBy] = useState("default");
  const [maxPrice, setMaxPrice] = useState(60);
  const [minRating, setMinRating] = useState(0);
  const [stockFilter, setStockFilter] = useState("all"); // all | inStock | outOfStock
  const [featuredOnly, setFeaturedOnly] = useState(false);

  // Modal state
  const [showModal, setShowModal] = useState(false);
  const [editingBook, setEditingBook] = useState(null);

  // ── SEARCH & FILTER (using all required array methods) ───────────────────
  const filtered = useMemo(() => {
    let result = books

      // arr.filter() — 1: keyword search using string methods
      .filter((b) => {
        if (!search.trim()) return true;
        const q = normalizeSearch(search);
        return (
          fieldContains(b.title, q) ||
          fieldContains(b.author, q) ||
          fieldContains(b.category, q) ||
          fieldContains(b.description, q)
        );
      })

      // arr.filter() — 2: category
      .filter((b) => category === "All" || b.category === category)

      // arr.filter() — 3: max price
      .filter((b) => b.price <= maxPrice)

      // arr.filter() — 4: min rating
      .filter((b) => b.rating >= minRating)

      // arr.filter() — 5: stock status
      .filter((b) => {
        if (stockFilter === "inStock") return b.inStock;
        if (stockFilter === "outOfStock") return !b.inStock;
        return true;
      })

      // arr.filter() — 6: featured
      .filter((b) => !featuredOnly || b.featured);

    // arr.sort() — sort by selected field
    return result.sort((a, b) => {
      if (sortBy === "price-asc") return a.price - b.price;
      if (sortBy === "price-desc") return b.price - a.price;
      if (sortBy === "rating") return b.rating - a.rating;
      if (sortBy === "title") return a.title.localeCompare(b.title);
      if (sortBy === "newest") return new Date(b.createdAt) - new Date(a.createdAt);
      return 0;
    });
  }, [books, search, category, maxPrice, minRating, stockFilter, featuredOnly, sortBy]);

  // arr.some() — check if any book is featured
  const hasFeatured = books.some((b) => b.featured);
  // arr.every() — check if all filtered results are in stock
  const allInStock = filtered.length > 0 && filtered.every((b) => b.inStock);
  // arr.find() — find most expensive
  const mostExpensive = books.reduce((a, b) => (a.price > b.price ? a : b), books[0]);
  // arr.map() + arr.reduce() — total value of filtered books
  const totalValue = filtered.map((b) => b.price).reduce((sum, p) => sum + p, 0);
  // arr.includes() — check if filtered has any Tech books
  const hasTech = filtered.map((b) => b.category).includes("Technology");

  const stats = computeStats(filtered);

  const handleSave = (formData) => {
    if (editingBook?.id) {
      updateBook(editingBook.id, formData);
    } else {
      addBook(formData);
    }
    setEditingBook(null);
  };

  const handleEdit = (book) => { setEditingBook(book); setShowModal(true); };
  const handleAdd = () => { setEditingBook(null); setShowModal(true); };
  const handleDelete = (id) => { if (window.confirm("Delete this book?")) deleteBook(id); };
  const resetFilters = () => { setSearch(""); setCategory("All"); setSortBy("default"); setMaxPrice(60); setMinRating(0); setStockFilter("all"); setFeaturedOnly(false); };

  const inputStyle = {
    background: isDark ? "#1a1a2e" : "#f3f4f6",
    border: `1px solid ${isDark ? "#2d2d4e" : "#e5e7eb"}`,
    color: isDark ? "#f9fafb" : "#111827",
    borderRadius: "10px",
    padding: "8px 12px",
    fontSize: "14px",
  };

  return (
    <MainLayout>
      {showModal && (
        <BookModal
          book={editingBook}
          onClose={() => { setShowModal(false); setEditingBook(null); }}
          onSave={handleSave}
          isDark={isDark}
        />
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
        {/* Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-4xl font-black mb-1" style={{ fontFamily: "'Syne', sans-serif", color: isDark ? "#f9fafb" : "#111827" }}>
              Book Collection
            </h1>
            <p style={{ color: isDark ? "#6b7280" : "#9ca3af" }}>
              Showing <strong style={{ color: "#6366f1" }}>{filtered.length}</strong> of {books.length} books
            </p>
          </div>
          <button
            onClick={handleAdd}
            className="px-5 py-2.5 text-white font-semibold rounded-xl text-sm transition-all shadow-lg flex items-center gap-2"
            style={{ background: "linear-gradient(to right, #6366f1, #9333ea)" }}
          >
            + Add Book
          </button>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8">
          {[
            { label: "Filtered Results", value: filtered.length },
            { label: "Total Value", value: `$${totalValue.toFixed(2)}` },
            { label: "Avg Rating", value: `${stats.avgRating}★` },
            { label: "In Stock", value: stats.inStock },
          ].map(({ label, value }) => (
            <div key={label} className="rounded-xl p-4 text-center"
              style={{ background: isDark ? "#16213e" : "#f9fafb", border: `1px solid ${isDark ? "#2d2d4e" : "#e5e7eb"}` }}>
              <p className="text-xl font-black text-indigo-500">{value}</p>
              <p className="text-xs mt-1" style={{ color: isDark ? "#6b7280" : "#9ca3af" }}>{label}</p>
            </div>
          ))}
        </div>

        {/* Array method badges */}
        <div className="flex flex-wrap gap-2 mb-6">
          {[
            { label: `${hasFeatured ? "✓" : "✗"} Featured Exist`, note: "arr.some()" },
            { label: `${allInStock ? "✓ All In Stock" : "✗ Mixed Stock"}`, note: "arr.every()" },
            { label: hasTech ? "✓ Has Tech" : "✗ No Tech", note: "arr.includes()" },
            { label: `Top: ${mostExpensive?.title?.split(" ")[0]}`, note: "arr.reduce()" },
          ].map(({ label, note }) => (
            <span key={note} className="text-xs px-3 py-1.5 rounded-full font-mono"
              style={{ background: "rgba(99,102,241,0.1)", color: "#6366f1", border: "1px solid rgba(99,102,241,0.2)" }}>
              {label} <span style={{ opacity: 0.6 }}>— {note}</span>
            </span>
          ))}
        </div>

        <div className="flex flex-col lg:flex-row gap-6">
          {/* ── FILTER SIDEBAR ─────────────────────────────────────────────── */}
          <aside className="w-full lg:w-64 flex-shrink-0">
            <div className="rounded-2xl p-5 sticky top-20"
              style={{ background: isDark ? "#16213e" : "#f9fafb", border: `1px solid ${isDark ? "#2d2d4e" : "#e5e7eb"}` }}>
              <div className="flex items-center justify-between mb-5">
                <h3 className="font-bold" style={{ color: isDark ? "#f9fafb" : "#111827" }}>Filters</h3>
                <button onClick={resetFilters} className="text-xs text-indigo-500 hover:text-indigo-400">Reset All</button>
              </div>

              {/* Search */}
              <div className="mb-5">
                <label className="text-xs font-semibold mb-2 block" style={{ color: isDark ? "#9ca3af" : "#6b7280" }}>
                  Search — <span className="font-mono">arr.filter()</span>
                </label>
                <input
                  style={{ ...inputStyle, width: "100%" }}
                  placeholder="Title, author, category..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>

              {/* Category */}
              <div className="mb-5">
                <label className="text-xs font-semibold mb-2 block" style={{ color: isDark ? "#9ca3af" : "#6b7280" }}>
                  Category — <span className="font-mono">arr.filter()</span>
                </label>
                <div className="flex flex-col gap-1">
                  {CATEGORIES.map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setCategory(cat)}
                      className="text-left text-sm px-3 py-1.5 rounded-lg transition-all"
                      style={{
                        background: category === cat ? "rgba(99,102,241,0.15)" : "transparent",
                        color: category === cat ? "#6366f1" : isDark ? "#9ca3af" : "#6b7280",
                        fontWeight: category === cat ? "600" : "400",
                      }}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              {/* Max Price */}
              <div className="mb-5">
                <label className="text-xs font-semibold mb-2 block" style={{ color: isDark ? "#9ca3af" : "#6b7280" }}>
                  Max Price — <span className="font-mono">arr.filter()</span>
                </label>
                <input type="range" min={5} max={60} step={1} value={maxPrice}
                  onChange={(e) => setMaxPrice(Number(e.target.value))} className="w-full" />
                <p className="text-xs mt-1 text-indigo-500 font-semibold">≤ ${maxPrice}</p>
              </div>

              {/* Min Rating */}
              <div className="mb-5">
                <label className="text-xs font-semibold mb-2 block" style={{ color: isDark ? "#9ca3af" : "#6b7280" }}>
                  Min Rating — <span className="font-mono">arr.filter()</span>
                </label>
                <input type="range" min={0} max={5} step={0.1} value={minRating}
                  onChange={(e) => setMinRating(Number(e.target.value))} className="w-full" />
                <p className="text-xs mt-1 text-amber-400 font-semibold">{minRating > 0 ? `≥ ${minRating}★` : "Any rating"}</p>
              </div>

              {/* Stock */}
              <div className="mb-5">
                <label className="text-xs font-semibold mb-2 block" style={{ color: isDark ? "#9ca3af" : "#6b7280" }}>
                  Stock Status — <span className="font-mono">arr.filter()</span>
                </label>
                <select style={{ ...inputStyle, width: "100%" }} value={stockFilter} onChange={(e) => setStockFilter(e.target.value)}>
                  <option value="all">All</option>
                  <option value="inStock">In Stock</option>
                  <option value="outOfStock">Out of Stock</option>
                </select>
              </div>

              {/* Featured */}
              <div className="mb-5">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" checked={featuredOnly} onChange={(e) => setFeaturedOnly(e.target.checked)} />
                  <span className="text-sm" style={{ color: isDark ? "#d1d5db" : "#374151" }}>
                    Featured only — <span className="font-mono text-xs text-indigo-400">arr.filter()</span>
                  </span>
                </label>
              </div>

              {/* Sort */}
              <div>
                <label className="text-xs font-semibold mb-2 block" style={{ color: isDark ? "#9ca3af" : "#6b7280" }}>
                  Sort By — <span className="font-mono">arr.sort()</span>
                </label>
                <select style={{ ...inputStyle, width: "100%" }} value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
                  <option value="default">Default</option>
                  <option value="price-asc">Price: Low → High</option>
                  <option value="price-desc">Price: High → Low</option>
                  <option value="rating">Highest Rated</option>
                  <option value="title">Title A–Z</option>
                  <option value="newest">Newest First</option>
                </select>
              </div>
            </div>
          </aside>

          {/* ── BOOKS GRID ─────────────────────────────────────────────────── */}
          <div className="flex-1">
            {filtered.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-24 text-center">
                <span className="text-5xl mb-4">📭</span>
                <h3 className="text-lg font-bold mb-2" style={{ color: isDark ? "#f9fafb" : "#111827" }}>No books found</h3>
                <p className="text-sm mb-4" style={{ color: isDark ? "#6b7280" : "#9ca3af" }}>Try adjusting your filters or search query.</p>
                <button onClick={resetFilters} className="px-4 py-2 text-sm font-semibold rounded-xl text-white" style={{ background: "linear-gradient(to right, #6366f1, #9333ea)" }}>
                  Reset Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
                {filtered.map((book) => (
                  <BookCard
                    key={book.id}
                    book={book}
                    onEdit={handleEdit}
                    onDelete={handleDelete}
                    onToggleStock={toggleStock}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
