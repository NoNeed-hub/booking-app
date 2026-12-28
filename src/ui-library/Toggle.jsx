import React, { createContext, useContext, useState } from "react";

const ToggleContext = createContext(null);

function Toggle({ children, defaultOpen = false, isDarkMode = false }) {
  const [isOpen, setIsOpen] = useState(defaultOpen);
  const toggle = () => setIsOpen((prev) => !prev);

  return (
    <ToggleContext.Provider value={{ isOpen, toggle, isDarkMode }}>
      <div style={{ margin: "10px 0" }}>{children}</div>
    </ToggleContext.Provider>
  );
}

function ToggleButton({ children, style = {} }) {
  const { isOpen, toggle, isDarkMode } = useContext(ToggleContext);

  return (
    <button
      type="button"
      onClick={toggle}
      style={{
        padding: "8px 14px",
        borderRadius: "6px",
        border: isDarkMode ? "1px solid #555" : "1px solid #ccc",
        backgroundColor: isDarkMode ? "#2b2b2b" : "#f1f3f5",
        color: isDarkMode ? "#ffffff" : "#111111",
        cursor: "pointer",
        fontWeight: "600",
        ...style,
      }}
    >
      {children || (isOpen ? "Hide Details" : "Show Details")}
    </button>
  );
}

function ToggleContent({ children, style = {} }) {
  const { isOpen, isDarkMode } = useContext(ToggleContext);
  if (!isOpen) return null;

  return (
    <div
      style={{
        marginTop: "10px",
        padding: "12px 16px",
        borderRadius: "8px",
        backgroundColor: isDarkMode ? "#232323" : "#f8f9fa",
        border: isDarkMode ? "1px solid #383838" : "1px solid #e2e8f0",
        ...style,
      }}
    >
      {children}
    </div>
  );
}

Toggle.Button = ToggleButton;
Toggle.Content = ToggleContent;

export default Toggle;