// src/utils/stringUtils.js
// Utility functions using 10+ String Methods for search, display, and data cleaning

// 1. toUpperCase() — convert category to uppercase label
export const formatCategory = (str) => str.toUpperCase();

// 2. toLowerCase() — normalize search input for case-insensitive comparison
export const normalizeSearch = (str) => str.toLowerCase();

// 3. trim() — clean whitespace from user inputs
export const cleanInput = (str) => str.trim();

// 4. includes() — check if a field contains search keyword
export const fieldContains = (field, keyword) =>
  field.toLowerCase().includes(keyword.toLowerCase());

// 5. startsWith() — check if title starts with a letter (for alphabetical filter)
export const startsWithLetter = (str, letter) =>
  str.toLowerCase().startsWith(letter.toLowerCase());

// 6. replace() — highlight search term in text by wrapping in <mark>
export const highlightText = (text, keyword) => {
  if (!keyword.trim()) return text;
  const regex = new RegExp(`(${keyword})`, "gi");
  return text.replace(regex, "<mark>$1</mark>");
};

// 7. split() + join() — format author name: "firstname lastname" → "Lastname, F."
export const formatAuthorShort = (fullName) => {
  const parts = fullName.trim().split(" ");
  if (parts.length < 2) return fullName;
  return `${parts[parts.length - 1]}, ${parts[0][0]}.`;
};

// 8. slice() — truncate long descriptions for card previews
export const truncateText = (str, maxLen = 100) => {
  if (str.length <= maxLen) return str;
  return str.slice(0, maxLen).trimEnd() + "...";
};

// 9. padStart() — format book IDs with leading zeros: 1 → "#001"
export const formatBookId = (id) => `#${String(id).padStart(3, "0")}`;

// 10. charAt() + toUpperCase() — capitalize first letter of each word
export const toTitleCase = (str) =>
  str
    .split(" ")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(" ");

// 11. repeat() — generate star rating string
export const starsFromRating = (rating) => {
  const full = Math.floor(rating);
  return "★".repeat(full) + "☆".repeat(5 - full);
};

// 12. indexOf() — check if a word exists in text (returns position)
export const findWordPosition = (text, word) => text.toLowerCase().indexOf(word.toLowerCase());

// 13. concat() — build a formatted book label
export const buildBookLabel = (title, author) =>
  title.concat(" — by ", author);

// Validate & clean form input
export const validateAndClean = (value, fieldName) => {
  const cleaned = cleanInput(value);
  if (cleaned.length === 0) return { valid: false, error: `${toTitleCase(fieldName)} cannot be empty` };
  if (cleaned.length < 2) return { valid: false, error: `${toTitleCase(fieldName)} is too short` };
  return { valid: true, value: cleaned };
};
