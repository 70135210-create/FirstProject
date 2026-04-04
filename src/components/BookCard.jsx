import { useTheme } from "../context/ThemeContext";
import { truncateText, formatBookId, starsFromRating, buildBookLabel } from "../utils/stringUtils";

export default function BookCard({ book, onEdit, onDelete, onToggleStock, compact = false }) {
  const { isDark } = useTheme();

  const cardStyle = {
    background: isDark ? "#16213e" : "#ffffff",
    border: `1px solid ${isDark ? "#2d2d4e" : "#e5e7eb"}`,
    borderRadius: "16px",
    transition: "all 0.2s ease",
  };

  const categoryColors = {
    Technology: { bg: "rgba(99,102,241,0.1)", color: "#6366f1" },
    "Self-Help": { bg: "rgba(16,185,129,0.1)", color: "#10b981" },
    History: { bg: "rgba(245,158,11,0.1)", color: "#f59e0b" },
    Design: { bg: "rgba(236,72,153,0.1)", color: "#ec4899" },
    Psychology: { bg: "rgba(139,92,246,0.1)", color: "#8b5cf6" },
    Finance: { bg: "rgba(20,184,166,0.1)", color: "#14b8a6" },
    Fiction: { bg: "rgba(249,115,22,0.1)", color: "#f97316" },
  };

  const catStyle = categoryColors[book.category] || { bg: "rgba(107,114,128,0.1)", color: "#6b7280" };

  return (
    <div style={cardStyle} className="p-5 hover:-translate-y-1 hover:shadow-lg cursor-pointer group">
      {/* Top Row */}
      <div className="flex items-start justify-between mb-3">
        <span className="text-xs font-mono" style={{ color: isDark ? "#4b5563" : "#9ca3af" }}>
          {formatBookId(book.id)}
        </span>
        <div className="flex gap-2 items-center">
          <span
            className="text-xs font-semibold px-2.5 py-1 rounded-full"
            style={{ background: catStyle.bg, color: catStyle.color }}
          >
            {book.category}
          </span>
          {!book.inStock && (
            <span className="text-xs px-2 py-1 rounded-full" style={{ background: "rgba(239,68,68,0.1)", color: "#ef4444" }}>
              Out of Stock
            </span>
          )}
        </div>
      </div>

      {/* Book Cover Placeholder */}
      <div
        className="w-full h-28 rounded-xl mb-4 flex items-center justify-center text-3xl font-black"
        style={{ background: `${catStyle.bg}`, color: catStyle.color }}
      >
        📚
      </div>

      {/* Title + Author */}
      <h3 className="font-bold text-base mb-1 leading-tight" style={{ color: isDark ? "#f9fafb" : "#111827" }}>
        {book.title}
      </h3>
      <p className="text-xs mb-2" style={{ color: isDark ? "#6b7280" : "#9ca3af" }}>
        by {book.author}
      </p>

      {/* Stars + Rating */}
      <div className="flex items-center gap-2 mb-3">
        <span className="text-amber-400 text-sm">{starsFromRating(book.rating)}</span>
        <span className="text-xs font-semibold" style={{ color: isDark ? "#d1d5db" : "#374151" }}>
          {book.rating}
        </span>
      </div>

      {/* Description preview */}
      {!compact && (
        <p className="text-xs leading-relaxed mb-4" style={{ color: isDark ? "#6b7280" : "#9ca3af" }}>
          {truncateText(book.description, 90)}
        </p>
      )}

      {/* Price + Actions */}
      <div className="flex items-center justify-between mt-auto">
        <span className="text-lg font-black text-indigo-500">${book.price.toFixed(2)}</span>
        <div className="flex gap-2">
          {onToggleStock && (
            <button
              onClick={() => onToggleStock(book.id)}
              className="text-xs px-2 py-1 rounded-lg transition-all"
              style={{ background: book.inStock ? "rgba(16,185,129,0.1)" : "rgba(239,68,68,0.1)", color: book.inStock ? "#10b981" : "#ef4444" }}
              title="Toggle stock"
            >
              {book.inStock ? "✓" : "✗"}
            </button>
          )}
          {onEdit && (
            <button
              onClick={() => onEdit(book)}
              className="text-xs px-3 py-1 rounded-lg transition-all"
              style={{ background: isDark ? "#1a1a2e" : "#f3f4f6", color: isDark ? "#9ca3af" : "#6b7280" }}
            >
              Edit
            </button>
          )}
          {onDelete && (
            <button
              onClick={() => onDelete(book.id)}
              className="text-xs px-3 py-1 rounded-lg transition-all"
              style={{ background: "rgba(239,68,68,0.1)", color: "#ef4444" }}
            >
              Delete
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
