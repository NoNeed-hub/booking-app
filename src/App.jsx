import { useCallback, useEffect, useMemo, useState } from "react";
import {
  BrowserRouter,
  Navigate,
  NavLink,
  Route,
  Routes,
  useNavigate,
  useParams,
  useSearchParams,
} from "react-router-dom";
import { ThemeProvider, useTheme } from "./context/ThemeContext";
import { AuthProvider, useAuth } from "./context/AuthContext";
import { CartProvider, useCart } from "./context/CartContext";
import Container from "./components/Container";
import Logo from "./components/Logo";
import Button from "./components/Button";
import UserProfile from "./components/UserProfile";
import HeroSection from "./components/HeroSection";
import SectionHeader from "./components/SectionHeader";
import CategoryFilter from "./components/CategoryFilter";
import Card from "./components/Card";
import StatCard from "./components/StatCard";
import TestimonialCard from "./components/TestimonialCard";
import Modal from "./components/Modal";
import Footer from "./components/Footer";
import QuantitySelector from "./components/QuantitySelector";
import OfferBanner from "./components/OfferBanner";
import RegisterForm from "./components/RegisterForm";
import ProductCatalog from "./components/ProductCatalog";
import UsersPage from "./pages/UsersPage";
import UserDetailsPage from "./pages/UserDetailsPage";
import PatternsPage from "./pages/PatternsPage";

const INITIAL_DOCTORS = [
  {
    id: 1,
    title: "Dr. Ahmed Ali",
    category: "Dentistry",
    description: "Expert in Dental Surgery and Implants.",
    price: 50,
    status: "Available",
    score: 5,
    reviewsCount: 12,
  },
  {
    id: 2,
    title: "Dr. Sarah Smith",
    category: "Dermatology",
    description: "Specialist in Skin Care and Laser Treatment.",
    price: 70,
    status: "Available",
    score: 4,
    reviewsCount: 8,
  },
  {
    id: 3,
    title: "Dr. John Doe",
    category: "Cardiology",
    description: "Consultant in Cardiology and Heart Health.",
    price: 100,
    status: "Busy",
    score: 5,
    reviewsCount: 20,
  },
];

const NAV_ITEMS = [
  { to: "/", label: "Home", end: true },
  { to: "/catalog", label: "Catalog" },
  { to: "/users", label: "Users" },
  { to: "/favorites", label: "Favorites" },
  { to: "/register", label: "Register" },
  { to: "/patterns", label: "Patterns" },
];

const SOCIAL_LINKS = [
  { platform: "Twitter", url: "#" },
  { platform: "Instagram", url: "#" },
  { platform: "LinkedIn", url: "#" },
];

const CATEGORIES = ["All", "Dentistry", "Dermatology", "Cardiology", "Favorites"];

function ProtectedRoute({ children }) {
  const { isAuthenticated } = useAuth();
  if (!isAuthenticated) {
    return <Navigate to="/register" replace />;
  }
  return children;
}

function DoctorDetailsPage({ doctors, favorites, onToggleFavorite, onBookDoctor }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isDarkMode } = useTheme();
  const doctor = doctors.find((d) => String(d.id) === String(id));

  useEffect(() => {
    document.title = doctor ? `Medical App — ${doctor.title}` : "Medical App — Not Found";
  }, [doctor]);

  if (!doctor) {
    return (
      <div style={{ padding: "24px 0" }}>
        <h2>Specialist not found</h2>
        <Button text="Back to Home" variant="outline" onClick={() => navigate("/")} />
      </div>
    );
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "14px", padding: "24px 0" }}>
      <Button text="Back" variant="outline" onClick={() => navigate(-1)} />
      <h2>{doctor.title}</h2>
      <p>
        Category: {doctor.category} | Status: {doctor.status} | Price: ${doctor.price}
      </p>
      <p style={{ color: isDarkMode ? "#cccccc" : "#444444" }}>{doctor.description}</p>
      <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
        <Button text="Book Appointment" variant="primary" onClick={() => onBookDoctor(doctor)} />
        <Button
          text={favorites.includes(doctor.id) ? "Remove Favorite" : "Add to Favorites"}
          variant="outline"
          onClick={() => onToggleFavorite(doctor.id)}
        />
      </div>
    </div>
  );
}

function HomePage({
  doctors,
  isLoading,
  fetchError,
  onRetry,
  favorites,
  onToggleFavorite,
  onBookDoctor,
  onOpenBookingModal,
  setToastMessage,
}) {
  const { isDarkMode } = useTheme();
  const navigate = useNavigate();
  const { cartItems, removeFromCart, updateQuantity, clearCart, totalPrice } = useCart();
  const [searchParams, setSearchParams] = useSearchParams();

  const selectedCategory = searchParams.get("category") || "All";
  const sortBy = searchParams.get("sort") || "price-asc";
  const initialQuery = searchParams.get("q") || "";

  const [searchInputValue, setSearchInputValue] = useState(initialQuery);
  const [debouncedSearchQuery, setDebouncedSearchQuery] = useState(initialQuery);
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    document.title = `Medical App — ${selectedCategory} Specialists`;
  }, [selectedCategory]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearchQuery(searchInputValue);
      setSearchParams((prev) => {
        const next = new URLSearchParams(prev);
        if (searchInputValue.trim()) next.set("q", searchInputValue.trim());
        else next.delete("q");
        return next;
      });
    }, 500);
    return () => clearTimeout(timer);
  }, [searchInputValue, setSearchParams]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [currentPage]);

  const filteredDoctors = useMemo(() => {
    return doctors
      .filter((doc) => {
        const matchesCategory =
          selectedCategory === "All"
            ? true
            : selectedCategory === "Favorites"
            ? favorites.includes(doc.id)
            : doc.category === selectedCategory;
        const matchesSearch = doc.title.toLowerCase().includes(debouncedSearchQuery.toLowerCase());
        return matchesCategory && matchesSearch;
      })
      .sort((a, b) => {
        if (sortBy === "price-asc") return a.price - b.price;
        if (sortBy === "price-desc") return b.price - a.price;
        if (sortBy === "rating") return b.score - a.score;
        return 0;
      });
  }, [doctors, selectedCategory, favorites, debouncedSearchQuery, sortBy]);

  return (
    <>
      <HeroSection
        heading="Find And Book The Best Doctors"
        subheading="Schedule your medical appointments easily and securely online."
        buttonText="Explore Catalog"
        onAction={() => {
          setToastMessage("Exploring catalog...");
          navigate("/catalog");
        }}
        isDarkMode={isDarkMode}
      />

      <OfferBanner isDarkMode={isDarkMode} />

      <div style={{ margin: "20px 0" }}>
        <label htmlFor="doctor-search" style={{ display: "block", marginBottom: "6px" }}>
          Search doctors by name
        </label>
        <input
          id="doctor-search"
          type="text"
          placeholder="Search doctors by name (with 500ms debounce)..."
          value={searchInputValue}
          onChange={(e) => setSearchInputValue(e.target.value)}
          style={{
            width: "100%",
            padding: "12px",
            borderRadius: "8px",
            border: "1px solid #ccc",
            fontSize: "16px",
            backgroundColor: isDarkMode ? "#1e1e1e" : "#ffffff",
            color: isDarkMode ? "#ffffff" : "#000000",
          }}
        />
      </div>

      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "12px" }}>
        <SectionHeader
          title="Our Medical Services"
          subtitle="Choose a category to filter specialists"
          align="left"
          isDarkMode={isDarkMode}
        />
        <select
          aria-label="Sort doctors"
          value={sortBy}
          onChange={(e) =>
            setSearchParams((prev) => {
              const next = new URLSearchParams(prev);
              next.set("sort", e.target.value);
              return next;
            })
          }
          style={{
            padding: "8px",
            borderRadius: "6px",
            border: "1px solid #ccc",
            backgroundColor: isDarkMode ? "#1e1e1e" : "#ffffff",
            color: isDarkMode ? "#ffffff" : "#000000",
          }}
        >
          <option value="price-asc">Price: Low to High</option>
          <option value="price-desc">Price: High to Low</option>
          <option value="rating">Highest Rating</option>
        </select>
      </div>

      <CategoryFilter
        categories={CATEGORIES}
        activeCategory={selectedCategory}
        onSelectCategory={(cat) =>
          setSearchParams((prev) => {
            const next = new URLSearchParams(prev);
            if (cat === "All") next.delete("category");
            else next.set("category", cat);
            return next;
          })
        }
      />

      <SectionHeader
        title="Available Specialists"
        subtitle="Book your appointment instantly"
        align="left"
        isDarkMode={isDarkMode}
      />

      {isLoading ? (
        <p role="status">Loading specialists...</p>
      ) : fetchError ? (
        <div style={{ padding: "16px 0" }}>
          <p style={{ color: "#e74c3c" }}>{fetchError}</p>
          <Button text="Retry" variant="outline" onClick={onRetry} />
        </div>
      ) : filteredDoctors.length === 0 ? (
        <p style={{ color: isDarkMode ? "#bbbbbb" : "#666", padding: "20px 0" }}>
          No doctors found in this category or favorites.
        </p>
      ) : (
        <div style={{ display: "flex", gap: "20px", flexWrap: "wrap" }}>
          {filteredDoctors.map((doc) => (
            <div key={doc.id} style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
              <Card
                title={doc.title}
                description={doc.description}
                price={doc.price}
                status={doc.status}
                score={doc.score}
                reviewsCount={doc.reviewsCount}
                onBook={() => onBookDoctor(doc)}
                isDarkMode={isDarkMode}
                isFavorite={favorites.includes(doc.id)}
                onToggleFavorite={() => onToggleFavorite(doc.id)}
              />
              <div style={{ display: "flex", gap: "8px" }}>
                <Button text="Details" variant="outline" onClick={() => navigate(`/doctors/${doc.id}`)} />
                <Button text="Hours Modal" variant="outline" onClick={onOpenBookingModal} />
              </div>
            </div>
          ))}
        </div>
      )}

      {cartItems.length > 0 && (
        <div
          style={{
            marginTop: "30px",
            padding: "20px",
            border: "1px solid #ccc",
            borderRadius: "8px",
            backgroundColor: isDarkMode ? "#1a1a1a" : "#f9f9f9",
          }}
        >
          <h3>Your Booking Cart</h3>
          <ul>
            {cartItems.map((item) => (
              <li
                key={item.id}
                style={{ display: "flex", justifyContent: "space-between", margin: "10px 0", alignItems: "center" }}
              >
                <span>
                  {item.title} (${item.price} x {item.quantity})
                </span>
                <div style={{ display: "flex", gap: "10px" }}>
                  <button type="button" onClick={() => updateQuantity(item.id, item.quantity - 1)}>
                    -
                  </button>
                  <span>{item.quantity}</span>
                  <button type="button" onClick={() => updateQuantity(item.id, item.quantity + 1)}>
                    +
                  </button>
                  <button type="button" onClick={() => removeFromCart(item.id)} style={{ color: "red" }}>
                    Remove
                  </button>
                </div>
              </li>
            ))}
          </ul>
          <p>
            <strong>Total Price: ${totalPrice}</strong>
          </p>
          <Button text="Clear Cart" variant="outline" onClick={clearCart} />
        </div>
      )}

      <div style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: "10px", margin: "30px 0" }}>
        <Button
          text="Previous"
          variant="outline"
          isDisabled={currentPage === 1}
          onClick={() => setCurrentPage((prev) => Math.max(1, prev - 1))}
        />
        <span style={{ color: isDarkMode ? "#ffffff" : "#000000" }}>Page {currentPage}</span>
        <Button text="Next" variant="outline" onClick={() => setCurrentPage((prev) => prev + 1)} />
      </div>

      <SectionHeader title="Clinic Statistics" subtitle="Overview of our platform performance" align="left" isDarkMode={isDarkMode} />
      <div style={{ display: "flex", gap: "20px", flexWrap: "wrap" }}>
        <StatCard title="Total Patients" value="1,250" change="12" isPositive isDarkMode={isDarkMode} />
        <StatCard title="Active Doctors" value="45" change="5" isPositive isDarkMode={isDarkMode} />
        <StatCard title="Successful Bookings" value="3,100" change="8" isPositive isDarkMode={isDarkMode} />
      </div>

      <SectionHeader title="Patient Testimonials" subtitle="What our patients say about us" align="left" isDarkMode={isDarkMode} />
      <div style={{ display: "flex", gap: "20px", flexWrap: "wrap" }}>
        <TestimonialCard
          authorName="Mohamed Khaled"
          authorRole="Regular Patient"
          text="The booking process was extremely smooth and the doctor was great!"
          date="October 10, 2026"
          isDarkMode={isDarkMode}
        />
        <TestimonialCard
          authorName="Laila Omar"
          authorRole="Patient"
          text="Very professional platform. Saved me a lot of time."
          date="October 8, 2026"
          isDarkMode={isDarkMode}
        />
      </div>
    </>
  );
}

function MainContent() {
  const { isDarkMode, toggleTheme } = useTheme();
  const { user, isAuthenticated, login, logout } = useAuth();
  const { addToCart, totalCount, totalPrice } = useCart();
  const navigate = useNavigate();

  const [favorites, setFavorites] = useState(() => {
    try {
      const savedFavorites = localStorage.getItem("favorites");
      return savedFavorites ? JSON.parse(savedFavorites) : [];
    } catch {
      return [];
    }
  });

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState("");
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [doctors, setDoctors] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [fetchError, setFetchError] = useState(null);
  const [selectedUserId, setSelectedUserId] = useState(null);

  const loadDoctors = useCallback(() => {
    setIsLoading(true);
    setFetchError(null);
    const timer = setTimeout(() => {
      setDoctors(INITIAL_DOCTORS);
      setIsLoading(false);
    }, 300);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const cleanup = loadDoctors();
    return cleanup;
  }, [loadDoctors]);

  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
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

  useEffect(() => {
    if (!toastMessage) return;
    const timer = setTimeout(() => setToastMessage(""), 3000);
    return () => clearTimeout(timer);
  }, [toastMessage]);

  useEffect(() => {
    localStorage.setItem("favorites", JSON.stringify(favorites));
  }, [favorites]);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
    const handleChange = (e) => {
      console.log("OS Theme changed to dark:", e.matches);
    };
    mediaQuery.addEventListener("change", handleChange);
    return () => mediaQuery.removeEventListener("change", handleChange);
  }, []);

  const toggleFavorite = useCallback((doctorId) => {
    setFavorites((prev) => {
      const exists = prev.includes(doctorId);
      setToastMessage(exists ? "Removed from favorites" : "Added to favorites successfully!");
      return exists ? prev.filter((id) => id !== doctorId) : [...prev, doctorId];
    });
  }, []);

  const handleBookDoctor = useCallback(
    (doc) => {
      if (!isAuthenticated) {
        setToastMessage("Please sign in first to book an appointment!");
        return;
      }
      addToCart(doc);
      setToastMessage(`Added ${doc.title} to cart successfully!`);
    },
    [addToCart, isAuthenticated]
  );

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
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "12px" }}>
            <Logo altText="Medical Logo" width="100px" />
            <nav aria-label="Main Navigation" style={{ display: "flex", gap: "14px", flexWrap: "wrap" }}>
              {NAV_ITEMS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  onClick={() => setSelectedUserId(null)}
                  style={({ isActive }) => ({
                    textDecoration: "none",
                    fontWeight: isActive ? "700" : "400",
                    color: isActive ? "#2ed573" : isDarkMode ? "#ffffff" : "#111111",
                  })}
                >
                  {item.label}
                </NavLink>
              ))}
            </nav>
            <div style={{ display: "flex", alignItems: "center", gap: "12px", flexWrap: "wrap" }}>
              <span style={{ fontSize: "14px", fontWeight: "bold" }}>
                Cart: {totalCount} items (${totalPrice})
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
                    login({ name: "Saif Alboaesa", role: "Patient" });
                    setToastMessage("Welcome back, Saif!");
                    navigate("/");
                  }}
                />
              )}
            </div>
          </div>
        </Container>
      </header>

      <main>
        <Container>
          <Routes>
            <Route
              path="/"
              element={
                <HomePage
                  doctors={doctors}
                  isLoading={isLoading}
                  fetchError={fetchError}
                  onRetry={loadDoctors}
                  favorites={favorites}
                  onToggleFavorite={toggleFavorite}
                  onBookDoctor={handleBookDoctor}
                  onOpenBookingModal={() => setIsModalOpen(true)}
                  setToastMessage={setToastMessage}
                />
              }
            />
            <Route path="/doctors" element={<Navigate to="/" replace />} />
            <Route
              path="/doctors/:id"
              element={
                <DoctorDetailsPage
                  doctors={doctors}
                  favorites={favorites}
                  onToggleFavorite={toggleFavorite}
                  onBookDoctor={handleBookDoctor}
                />
              }
            />
            <Route path="/register" element={<RegisterForm isDarkMode={isDarkMode} />} />
            <Route
              path="/catalog"
              element={
                <ProductCatalog
                  isDarkMode={isDarkMode}
                  onAddToCartFromCatalog={(product) => {
                    addToCart({ id: `prod_${product.id}`, title: product.name, price: product.price });
                    setToastMessage(`Added ${product.name} to cart successfully!`);
                  }}
                />
              }
            />
            <Route
              path="/users"
              element={
                selectedUserId ? (
                  <UserDetailsPage
                    userId={selectedUserId}
                    onBack={() => setSelectedUserId(null)}
                    isDarkMode={isDarkMode}
                  />
                ) : (
                  <UsersPage isDarkMode={isDarkMode} onSelectUser={setSelectedUserId} />
                )
              }
            />
            <Route
              path="/favorites"
              element={
                <ProtectedRoute>
                  <div style={{ padding: "24px 0" }}>
                    <h2>Saved Specialists</h2>
                    {favorites.length === 0 ? (
                      <p>No favorites yet.</p>
                    ) : (
                      <ul>
                        {doctors
                          .filter((d) => favorites.includes(d.id))
                          .map((d) => (
                            <li key={d.id}>
                              {d.title} — ${d.price}
                            </li>
                          ))}
                      </ul>
                    )}
                  </div>
                </ProtectedRoute>
              }
            />
            <Route path="/patterns" element={<PatternsPage isDarkMode={isDarkMode} />} />
            <Route
              path="*"
              element={
                <div style={{ padding: "24px 0" }}>
                  <h2>404 — Page Not Found</h2>
                  <Button text="Go Home" variant="outline" onClick={() => navigate("/")} />
                </div>
              }
            />
          </Routes>
        </Container>
      </main>

      <Modal isOpen={isModalOpen} title="Book Appointment" onClose={() => setIsModalOpen(false)}>
        <p>Please select the number of consultation hours:</p>
        <div style={{ margin: "15px 0" }}>
          <QuantitySelector initialValue={1} min={1} max={8} onChange={(qty) => console.log("Selected quantity:", qty)} />
        </div>
        <Button
          text="Confirm Booking"
          variant="primary"
          onClick={() => {
            setToastMessage("Appointment booked successfully!");
            setIsModalOpen(false);
          }}
        />
      </Modal>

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

      <Footer copyrightText="© 2026 Medical Booking App. All rights reserved." socialLinks={SOCIAL_LINKS} />
    </div>
  );
}

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <CartProvider>
          <BrowserRouter>
            <MainContent />
          </BrowserRouter>
        </CartProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;