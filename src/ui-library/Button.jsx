import React from "react";

function Button({ children, variant = "primary", disabled = false, onClick, type = "button", style = {} }) {
  const variants = {
    primary: {
      backgroundColor: "#007bff",
      color: "#ffffff",
      border: "1px solid #007bff",
    },
    secondary: {
      backgroundColor: "#6c757d",
      color: "#ffffff",
      border: "1px solid #6c757d",
    },
    danger: {
      backgroundColor: "#dc3545",
      color: "#ffffff",
      border: "1px solid #dc3545",
    },
  };

  const chosen = variants[variant] || variants.primary;

  const btnStyle = {
    padding: "9px 16px",
    borderRadius: "6px",
    fontSize: "14px",
    fontWeight: "600",
    cursor: disabled ? "not-allowed" : "pointer",
    opacity: disabled ? 0.55 : 1,
    transition: "all 0.2s ease",
    ...chosen,
    ...style,
  };

  return (
    <button type={type} disabled={disabled} onClick={onClick} style={btnStyle}>
      {children}
    </button>
  );
}

export default Button;