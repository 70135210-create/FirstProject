// src/utils/objectUtils.js
// Object CRUD Methods — Task 5

// Create a new book object with defaults
export const createBookObject = (formData, existingBooks) => {
  const maxId = existingBooks.reduce((max, b) => Math.max(max, b.id), 0);
  return Object.assign(
    {},
    {
      id: maxId + 1,
      inStock: true,
      featured: false,
      createdAt: new Date().toISOString().split("T")[0],
    },
    formData,
    {
      price: parseFloat(formData.price),
      rating: parseFloat(formData.rating),
      pages: parseInt(formData.pages),
    }
  );
};

// Update specific fields of a book object using Object spread
export const updateBookObject = (existingBook, updates) => ({
  ...existingBook,
  ...updates,
  price: updates.price !== undefined ? parseFloat(updates.price) : existingBook.price,
  rating: updates.rating !== undefined ? parseFloat(updates.rating) : existingBook.rating,
  pages: updates.pages !== undefined ? parseInt(updates.pages) : existingBook.pages,
});

// Delete a key from a book copy (Object destructuring + rest)
export const stripField = (book, fieldToRemove) => {
  const { [fieldToRemove]: _, ...rest } = book;
  return rest;
};

// Get all keys of a book
export const getBookKeys = (book) => Object.keys(book);

// Get all values of a book
export const getBookValues = (book) => Object.values(book);

// Get entries for display
export const getBookEntries = (book) => Object.entries(book);

// Check if a book has a property
export const bookHasField = (book, field) => Object.prototype.hasOwnProperty.call(book, field);

// Freeze a book to make it immutable (read-only snapshot)
export const freezeBook = (book) => Object.freeze({ ...book });

// Compute book statistics from array of books
export const computeStats = (books) => ({
  total: books.length,
  totalValue: books.reduce((sum, b) => sum + b.price, 0).toFixed(2),
  avgRating: books.length
    ? (books.reduce((sum, b) => sum + b.rating, 0) / books.length).toFixed(2)
    : "0.00",
  inStock: books.filter((b) => b.inStock).length,
  outOfStock: books.filter((b) => !b.inStock).length,
  categories: [...new Set(books.map((b) => b.category))].length,
  topRated: books.reduce((best, b) => (b.rating > (best?.rating || 0) ? b : best), null),
});
