import React from "react";
import Button from "./Button";
import Badge from "./Badge";
import RatingStars from "./RatingStars";

// استخدام React.memo لتحسين الأداء ومنع إعادة التصيير بلا داعٍ
const ProductItem = React.memo(({ product, onAddToCart, isDarkMode }) => {
  // تتبع متى يتم إعادة تصيير هذا العنصر بالذات
  console.log(`ProductItem render: ${product.name}`);

  const cardStyle = {
    border: isDarkMode ? "1px solid #333" : "1px solid #e0e0e0",
    borderRadius: "10px",
    padding: "15px",
    width: "280px",
    backgroundColor: isDarkMode ? "#1e1e1e" : "#ffffff",
    color: isDarkMode ? "#ffffff" : "#000000",
    boxShadow: "0 4px 6px rgba(0,0,0,0.05)",
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
    textAlign: "left",
  };

  return (
    <div style={cardStyle}>
      <div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "10px" }}>
          <Badge label={product.category} colorScheme="green" />
          <span style={{ fontSize: "14px", fontWeight: "bold", color: "#2ed573" }}>
            ${product.price}
          </span>
        </div>

        <h3 style={{ margin: "10px 0 5px 0", fontSize: "18px" }}>{product.name}</h3>
        <RatingStars score={product.rating} reviewsCount={product.reviewsCount || 10} />
      </div>

      <div style={{ marginTop: "15px" }}>
        <Button
          text="Add to Cart"
          variant="primary"
          onClick={() => onAddToCart(product)}
        />
      </div>
    </div>
  );
});

ProductItem.displayName = "ProductItem";

export default ProductItem;