import React from "react";

function Card({ children, title, size = "medium", isDarkMode = false, style = {} }) {
  const sizeStyles = {
    small: { padding: "12px", maxWidth: "280px" },
    medium: { padding: "20px", maxWidth: "420px" },
    large: { padding: "28px", maxWidth: "100%" },
  };

  const cardStyle = {
    borderRadius: "10px",
    border: isDarkMode ? "1px solid #333" : "1px solid #e0e0e0",
    backgroundColor: isDarkMode ? "#1e1e1e" : "#ffffff",
    color: isDarkMode ? "#ffffff" : "#111111",
    boxShadow: isDarkMode ? "0 4px 12px rgba(0,0,0,0.35)" : "0 4px 10px rgba(0,0,0,0.06)",
    textAlign: "left",
    width: "100%",
    boxSizing: "border-box",
    ...sizeStyles[size],
    ...style,
  };

  return (
    <div style={cardStyle}>
      {title && (
        <h3 style={{ marginTop: 0, marginBottom: "12px", color: isDarkMode ? "#c084fc" : "#007bff" }}>
          {title}
        </h3>
      )}
      <div>{children}</div>
    </div>
  );
}

export default Card;