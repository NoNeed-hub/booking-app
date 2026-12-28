import React from "react";

function Modal({ isOpen, onClose, children, isDarkMode = false }) {
  if (!isOpen) return null;

  return (
    <div
      onClick={onClose}
      style={{
        position: "fixed",
        inset: 0,
        backgroundColor: "rgba(0, 0, 0, 0.6)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 4000,
        padding: "16px",
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          position: "relative",
          width: "100%",
          maxWidth: "480px",
          borderRadius: "12px",
          padding: "24px",
          backgroundColor: isDarkMode ? "#1e1e1e" : "#ffffff",
          color: isDarkMode ? "#ffffff" : "#111111",
          border: isDarkMode ? "1px solid #383838" : "1px solid #e5e5e5",
          boxShadow: "0 12px 30px rgba(0, 0, 0, 0.3)",
          textAlign: "left",
        }}
      >
        <button
          onClick={onClose}
          aria-label="Close modal"
          style={{
            position: "absolute",
            top: "12px",
            right: "14px",
            background: "transparent",
            border: "none",
            fontSize: "20px",
            cursor: "pointer",
            color: isDarkMode ? "#bbbbbb" : "#555555",
          }}
        >
          ×
        </button>
        {children}
      </div>
    </div>
  );
}

export default Modal;