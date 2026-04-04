// src/context/BooksContext.jsx
import { createContext, useContext, useState } from "react";
import { initialBooks } from "../database/booksData";
import { createBookObject, updateBookObject } from "../utils/objectUtils";

const BooksContext = createContext();

export function BooksProvider({ children }) {
  const [books, setBooks] = useState(initialBooks);

  // CREATE — add new book
  const addBook = (formData) => {
    const newBook = createBookObject(formData, books);
    setBooks((prev) => [...prev, newBook]);
    return newBook;
  };

  // READ — get single book by id
  const getBook = (id) => books.find((b) => b.id === id);

  // UPDATE — edit existing book
  const updateBook = (id, updates) => {
    setBooks((prev) =>
      prev.map((b) => (b.id === id ? updateBookObject(b, updates) : b))
    );
  };

  // DELETE — remove book
  const deleteBook = (id) => {
    setBooks((prev) => prev.filter((b) => b.id !== id));
  };

  // TOGGLE inStock
  const toggleStock = (id) => {
    setBooks((prev) =>
      prev.map((b) => (b.id === id ? { ...b, inStock: !b.inStock } : b))
    );
  };

  return (
    <BooksContext.Provider value={{ books, addBook, getBook, updateBook, deleteBook, toggleStock }}>
      {children}
    </BooksContext.Provider>
  );
}

export const useBooks = () => useContext(BooksContext);
