# 📚 BookVault — Your Digital Bookstore

![BookVault Logo](public/favicon.svg)

## 🔗 Links

- **Live Demo:** https://your-username.github.io/bookvault
- **Repository:** https://github.com/your-username/bookvault

---

## 📖 Project Overview

BookVault is a modern, fully-featured digital bookstore built with **React + Vite + Tailwind CSS**. It was created as a JavaScript-focused assignment to demonstrate real logic — not just UI — including CRUD operations, advanced array methods, string utilities, object manipulation, and theme persistence.

---

## ✨ Key Features

- 📝 **Full CRUD** — Add, Edit, Delete, and Toggle stock for books
- 🔍 **Smart Search** — Search by title, author, category, or description
- 🧰 **6 Filters** — Category, price range, rating, stock status, featured, and sort
- 🌙 **Dark/Light Mode** — Theme toggle with `localStorage` persistence
- 📦 **Array Methods** — `filter`, `map`, `sort`, `reduce`, `find`, `every`, `some`, `includes`
- 🔤 **String Methods** — 13 string utilities: `toLowerCase`, `trim`, `includes`, `slice`, `padStart`, `replace`, `split`, `charAt`, `repeat`, `indexOf`, `concat`, `startsWith`, `toUpperCase`
- 🏗️ **Object Manipulation** — `Object.assign`, `Object.keys`, `Object.values`, `Object.entries`, `Object.freeze`, spread operator, destructuring
- 📱 **Fully Responsive** — Works on mobile, tablet, and desktop
- 🗂️ **Modular Structure** — Organized per assignment guidelines

---

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| React 18 | UI components & state management |
| Vite | Build tool & dev server |
| Tailwind CSS | Styling |
| React Router v6 | Client-side routing |
| localStorage | Theme persistence |
| JavaScript ES6+ | Array, string, object methods |

---

## 🗂️ Project Structure

```
project/
├── index.html
├── public/
│   └── favicon.svg
└── src/
    ├── App.jsx
    ├── main.jsx
    ├── index.css
    ├── database/
    │   └── booksData.js          ← Array of book objects (12 books)
    ├── constants/
    │   └── themeConstants.js     ← Theme key, getStoredTheme, applyTheme
    ├── utils/
    │   ├── stringUtils.js        ← 13 string method utilities
    │   └── objectUtils.js        ← Object CRUD helpers
    ├── context/
    │   ├── ThemeContext.jsx       ← Global theme state + localStorage
    │   └── BooksContext.jsx      ← Global CRUD state
    ├── layout/
    │   └── MainLayout.jsx        ← Navbar + Footer wrapper
    ├── components/
    │   ├── Navbar.jsx             ← With theme toggle button
    │   ├── Footer.jsx
    │   └── BookCard.jsx           ← Reusable book display card
    └── pages/
        ├── home/
        │   └── Home.jsx           ← Landing page
        ├── books/
        │   └── Books.jsx          ← CRUD + Search + Filter page
        ├── about/
        │   └── About.jsx
        ├── contact/
        │   └── Contact.jsx
        ├── signin/
        │   └── SignIn.jsx
        └── signup/
            └── SignUp.jsx
```

---

## 🧠 JavaScript Logic Summary

### Array Methods Used (Task 3)
```js
arr.filter()   // 6 filters: search, category, price, rating, stock, featured
arr.sort()     // Sort by price, rating, title, date
arr.map()      // Transform book list for display
arr.reduce()   // Compute total value, max id, stats
arr.find()     // Get single book by id
arr.some()     // Check if any book is featured
arr.every()    // Check if all filtered books are in stock
arr.includes() // Check if category exists in filtered list
```

### String Methods Used (Task 6)
```js
str.toLowerCase()   // Normalize search input
str.toUpperCase()   // Format category labels
str.trim()          // Clean user inputs
str.includes()      // Search within fields
str.startsWith()    // Alphabetical filter
str.replace()       // Highlight search terms
str.split() / join()// Format author names
str.slice()         // Truncate descriptions
str.padStart()      // Format book IDs (#001)
str.charAt()        // Title case formatting
str.repeat()        // Generate star ratings
str.indexOf()       // Find word position
str.concat()        // Build book labels
```

### Object Methods Used (Task 5)
```js
Object.assign()     // Create new book with defaults
Object.keys()       // Get book property names
Object.values()     // Get book property values
Object.entries()    // Display key-value pairs
Object.freeze()     // Immutable book snapshot
Spread operator     // Update book immutably
Destructuring       // Remove fields from object
```

---

## 🚀 How to Run

```bash
# 1. Clone the repository
git clone https://github.com/your-username/bookvault.git
cd bookvault/project

# 2. Install dependencies
npm install

# 3. Start dev server
npm run dev

# 4. Open in browser
# http://localhost:5173
```

### Build for Production
```bash
npm run build
npm run preview
```

### Deploy to GitHub Pages
```bash
# Add to vite.config.js: base: '/bookvault/'
npm run build
# Push the dist/ folder to gh-pages branch
```

---

## 📸 Screenshots

> *(Add screenshots of each page here after running the project)*

- **Home Page** — Hero, featured books, categories, stats
- **Books Page** — CRUD table, search bar, 6 filters sidebar
- **About Page** — Team, tech stack, live stats
- **Contact Page** — Form with validation
- **Sign In Page** — Login form
- **Sign Up Page** — Registration form with validation

---

## 👨‍💻 Author

**Your Name**
- GitHub: [@your-username](https://github.com/your-username)
- Email: your@email.com

---

*Built with ❤️ for the JavaScript Fundamentals Assignment*
