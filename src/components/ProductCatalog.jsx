import { useState, useMemo, useCallback } from "react";
import ProductItem from "./ProductItem";
import ProductStats from "./ProductStats";
import Counter from "./Counter";
import Button from "./Button";

// 1. مصفوفة الـ 20 منتجاً المطلوبة في الواجب
const INITIAL_PRODUCTS = [
  { id: 1, name: "Wireless Mouse", category: "Electronics", price: 25, rating: 4.5 },
  { id: 2, name: "Mechanical Keyboard", category: "Electronics", price: 75, rating: 4.8 },
  { id: 3, name: "Gaming Headset", category: "Electronics", price: 50, rating: 4.2 },
  { id: 4, name: "Full HD Monitor", category: "Electronics", price: 150, rating: 4.7 },
  { id: 5, name: "USB-C Hub", category: "Electronics", price: 30, rating: 4.0 },
  { id: 6, name: "Running Shoes", category: "Sports", price: 60, rating: 4.6 },
  { id: 7, name: "Yoga Mat", category: "Sports", price: 20, rating: 4.3 },
  { id: 8, name: "Dumbbells Set", category: "Sports", price: 90, rating: 4.9 },
  { id: 9, name: "Resistance Bands", category: "Sports", price: 15, rating: 4.1 },
  { id: 10, name: "Water Bottle", category: "Sports", price: 18, rating: 4.4 },
  { id: 11, name: "React Programming Book", category: "Books", price: 40, rating: 4.9 },
  { id: 12, name: "JavaScript Guide", category: "Books", price: 35, rating: 4.7 },
  { id: 13, name: "Clean Code", category: "Books", price: 45, rating: 4.8 },
  { id: 14, name: "Design Patterns", category: "Books", price: 55, rating: 4.6 },
  { id: 15, name: "CSS Secrets", category: "Books", price: 30, rating: 4.2 },
  { id: 16, name: "Office Desk Chair", category: "Home", price: 120, rating: 4.3 },
  { id: 17, name: "Desk Lamp", category: "Home", price: 25, rating: 4.5 },
  { id: 18, name: "Coffee Maker", category: "Home", price: 80, rating: 4.7 },
  { id: 19, name: "Air Purifier", category: "Home", price: 110, rating: 4.6 },
  { id: 20, name: "Storage Organizer", category: "Home", price: 22, rating: 4.1 },
];

function ProductCatalog({ isDarkMode, onAddToCartFromCatalog }) {
  const [products] = useState(INITIAL_PRODUCTS);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [sortBy, setSortBy] = useState("price-asc");
  const [counter, setCounter] = useState(0);

  // 2. استخدام useCallback لحفظ دالة إضافة المنتج للسلة لكي لا تُنشأ من جديد عند ريرندر الأب
  const handleAddToCart = useCallback((product) => {
    console.log(`Added to cart: ${product.name}`);
    if (onAddToCartFromCatalog) {
      onAddToCartFromCatalog(product);
    }
  }, [onAddToCartFromCatalog]);

  // 3. تصفية وترتيب المنتجات باستخدام useMemo
  const filteredProducts = useMemo(() => {
    console.log("🔍 Filtering and sorting products...");
    return products
      .filter((product) => {
        const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesCategory = selectedCategory === "All" || product.category === selectedCategory;
        return matchesSearch && matchesCategory;
      })
      .sort((a, b) => {
        if (sortBy === "price-asc") return a.price - b.price;
        if (sortBy === "price-desc") return b.price - a.price;
        if (sortBy === "rating") return b.rating - a.rating;
        return 0;
      });
  }, [products, searchQuery, selectedCategory, sortBy]);

  return (
    <div style={{ padding: "20px 0", textAlign: "left" }}>
      <h2>Product Catalog (Performance Optimization)</h2>

      {/* العداد المطلوب لاختبار عدم إعادة تصيير المنتجات عند تغير الأب */}
      <Counter
        count={counter}
        onIncrement={() => setCounter((c) => c + 1)}
        onDecrement={() => setCounter((c) => c - 1)}
        isDarkMode={isDarkMode}
      />

      {/* إحصائيات المنتجات (تعتمد على useMemo) */}
      <ProductStats products={filteredProducts} isDarkMode={isDarkMode} />

      {/* حقل البحث وعناصر التصفية */}
      <div style={{ display: "flex", gap: "15px", margin: "20px 0", flexWrap: "wrap" }}>
        <input
          type="text"
          placeholder="Search products by name..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          style={{
            flex: 1,
            padding: "10px",
            borderRadius: "6px",
            border: "1px solid #ccc",
            backgroundColor: isDarkMode ? "#2a2a2a" : "#fff",
            color: isDarkMode ? "#fff" : "#000",
          }}
        />

        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          style={{
            padding: "10px",
            borderRadius: "6px",
            border: "1px solid #ccc",
            backgroundColor: isDarkMode ? "#2a2a2a" : "#fff",
            color: isDarkMode ? "#fff" : "#000",
          }}
        >
          <option value="All">All Categories</option>
          <option value="Electronics">Electronics</option>
          <option value="Sports">Sports</option>
          <option value="Books">Books</option>
          <option value="Home">Home</option>
        </select>

        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          style={{
            padding: "10px",
            borderRadius: "6px",
            border: "1px solid #ccc",
            backgroundColor: isDarkMode ? "#2a2a2a" : "#fff",
            color: isDarkMode ? "#fff" : "#000",
          }}
        >
          <option value="price-asc">Price: Low to High</option>
          <option value="price-desc">Price: High to Low</option>
          <option value="rating">Highest Rating</option>
        </select>
      </div>

      {/* قائمة المنتجات (ProductList) */}
      <div style={{ display: "flex", gap: "20px", flexWrap: "wrap", justifyContent: "center" }}>
        {filteredProducts.length > 0 ? (
          filteredProducts.map((product) => (
            <ProductItem
              key={product.id}
              product={product}
              onAddToCart={handleAddToCart}
              isDarkMode={isDarkMode}
            />
          ))
        ) : (
          <p style={{ padding: "40px", color: "#888" }}>No products found.</p>
        )}
      </div>
    </div>
  );
}

export default ProductCatalog;