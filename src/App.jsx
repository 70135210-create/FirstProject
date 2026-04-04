import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { ThemeProvider } from "./context/ThemeContext";
import { BooksProvider } from "./context/BooksContext";
import Home from "./pages/home/Home";
import About from "./pages/about/About";
import Contact from "./pages/contact/Contact";
import SignIn from "./pages/signin/SignIn";
import SignUp from "./pages/signup/SignUp";
import Books from "./pages/books/Books";

export default function App() {
  return (
    <ThemeProvider>
      <BooksProvider>
        <Router basename="/FirstProject">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/books" element={<Books />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/signin" element={<SignIn />} />
            <Route path="/signup" element={<SignUp />} />
          </Routes>
        </Router>
      </BooksProvider>
    </ThemeProvider>
  );
}
