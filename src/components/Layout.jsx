import { useEffect, useState } from "react";
import { NavLink, Outlet } from "react-router-dom";
import { useTheme } from "../context/ThemeContext";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";
import Container from "./Container";
import Logo from "./Logo";
import Button from "./Button";
import UserProfile from "./UserProfile";
import Footer from "./Footer";

const navLinks = [
  { to: "/", label: "Home", end: true },
  { to: "/catalog", label: "Catalog" },
  { to: "/users", label: "Users" },
  { to: "/favorites", label: "Favorites" },
  { to: "/register", label: "Register" },
  { to: "/patterns", label: "Patterns" },
];

const socialLinks = [
  { platform: "Twitter", url: "#" },
  { platform: "Instagram", url: "#" },
  { platform: "LinkedIn", url: "#" },
];

export default function Layout({ toastMessage, setToastMessage }) {
  const { isDarkMode, toggleTheme } = useTheme();
  const { user, isAuthenticated, login, logout } = useAuth();
  const { totalCount, totalPrice } = useCart();

  const [windowWidth, setWindowWidth] = useState(window.innerWidth);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight =
        document.documentElement.scrollHeight - document.documentElement.clientHeight;
      if (totalHeight <= 0) {
        setScrollProgress(0);
        return;
      }
      const progress = (window.scrollY / totalHeight) * 100;
      setScrollProgress(Math.min(100, Math.max(0, progress)));
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const appStyle = {
    backgroundColor: isDarkMode ? "#121212" : "#ffffff",
    color: isDarkMode ? "#ffffff" : "#000000",
    minHeight: "100vh",
    transition: "all 0.3s ease",
  };

  return (
    <div style={appStyle}>
      <div
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: `${scrollProgress}%`,
          height: "4px",
          backgroundColor: "#2ed573",
          zIndex: 3000,
          transition: "width 0.1s ease",
        }}
      />

      <header style={{ borderBottom: "1px solid #e0e0e0", padding: "15px 0" }}>
        <Container>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              flexWrap: "wrap",
              gap: "12px",
            }}
          >
            <Logo altText="Medical Logo" width="100px" />

            <nav aria-label="Primary Navigation" style={{ display: "flex", gap: "14px", flexWrap: "wrap" }}>
              {navLinks.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  style={({ isActive }) => ({
                    textDecoration: "none",
                    fontWeight: isActive ? "700" : "400",
                    color: isActive ? "#2ed573" : isDarkMode ? "#ffffff" : "#111111",
                    borderBottom: isActive ? "2px solid #2ed573" : "2px solid transparent",
                    paddingBottom: "4px",
                  })}
                >
                  {item.label}
                </NavLink>
              ))}
            </nav>

            <div style={{ display: "flex", alignItems: "center", gap: "12px", flexWrap: "wrap" }}>
              <span style={{ fontSize: "14px", fontWeight: "bold" }}>
                Cart: {totalCount} (${totalPrice})
              </span>
              <span style={{ fontSize: "12px", opacity: 0.7 }}>
                {windowWidth < 768 ? "Mobile" : "Desktop"}
              </span>
              <Button
                text={isDarkMode ? "Light Mode" : "Dark Mode"}
                variant="outline"
                onClick={toggleTheme}
              />
              {isAuthenticated ? (
                <>
                  <UserProfile user={user} isDarkMode={isDarkMode} />
                  <Button
                    text="Sign Out"
                    variant="outline"
                    onClick={() => {
                      logout();
                      setToastMessage("Signed out successfully");
                    }}
                  />
                </>
              ) : (
                <Button
                  text="Sign In"
                  variant="primary"
                  onClick={() => {
                    login({
                      name: "Saif Alboaesa",
                      role: "Patient",
                    });
                    setToastMessage("Welcome back, Saif!");
                  }}
                />
              )}
            </div>
          </div>
        </Container>
      </header>

      <main style={{ padding: "24px 0" }}>
        <Container>
          <Outlet />
        </Container>
      </main>

      {toastMessage && (
        <div
          role="status"
          style={{
            position: "fixed",
            bottom: "20px",
            right: "20px",
            backgroundColor: "#2ed573",
            color: "#ffffff",
            padding: "12px 20px",
            borderRadius: "8px",
            boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
            zIndex: 2000,
            fontWeight: "bold",
          }}
        >
          {toastMessage}
        </div>
      )}

      <Footer
        copyrightText="© 2026 Medical Booking App. All rights reserved."
        socialLinks={socialLinks}
      />
    </div>
  );
}