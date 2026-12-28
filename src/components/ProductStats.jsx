import React, { useMemo } from "react";

function ProductStats({ products, isDarkMode }) {
  // استخدام useMemo لحفظ العمليات الحسابية الثقيلة وعدم إعادتها إلا عند تغير المنتجات
  const stats = useMemo(() => {
    console.log("⚡ [Performance] Calculating heavy product statistics...");
    
    if (!products || products.length === 0) {
      return { count: 0, avgPrice: 0, avgRating: 0 };
    }

    const count = products.length;
    const totalPrice = products.reduce((sum, p) => sum + p.price, 0);
    const totalRating = products.reduce((sum, p) => sum + p.rating, 0);

    return {
      count,
      avgPrice: (totalPrice / count).toFixed(2),
      avgRating: (totalRating / count).toFixed(1),
    };
  }, [products]);

  const boxStyle = {
    display: "flex",
    justifyContent: "space-around",
    padding: "15px",
    borderRadius: "8px",
    backgroundColor: isDarkMode ? "#252525" : "#f1f2f6",
    margin: "20px 0",
    border: isDarkMode ? "1px solid #333" : "1px solid #dcdde1",
  };

  return (
    <div style={boxStyle}>
      <div>
        <strong>Total Products:</strong> {stats.count}
      </div>
      <div>
        <strong>Avg Price:</strong> ${stats.avgPrice}
      </div>
      <div>
        <strong>Avg Rating:</strong> ⭐ {stats.avgRating}
      </div>
    </div>
  );
}

export default ProductStats;