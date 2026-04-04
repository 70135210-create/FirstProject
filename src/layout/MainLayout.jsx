import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useTheme } from "../context/ThemeContext";

export default function MainLayout({ children }) {
  const { isDark } = useTheme();
  return (
    <div
      className="min-h-screen flex flex-col"
      style={{ background: isDark ? "#0f0f1a" : "#ffffff", color: isDark ? "#f9fafb" : "#111827" }}
    >
      <Navbar />
      <main className="flex-1 pt-16">{children}</main>
      <Footer />
    </div>
  );
}
