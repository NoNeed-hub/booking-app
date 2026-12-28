import React, { createContext, useContext, useState, Children } from "react";

const AccordionContext = createContext(null);
const AccordionItemContext = createContext(null);

function Accordion({ children, allowMultiple = false, isDarkMode = false }) {
  const [openIndexes, setOpenIndexes] = useState([]);

  const toggleIndex = (index) => {
    setOpenIndexes((prev) => {
      const exists = prev.includes(index);
      if (allowMultiple) {
        return exists ? prev.filter((i) => i !== index) : [...prev, index];
      }
      return exists ? [] : [index];
    });
  };

  return (
    <AccordionContext.Provider value={{ openIndexes, toggleIndex, isDarkMode }}>
      <div
        style={{
          border: isDarkMode ? "1px solid #333" : "1px solid #ddd",
          borderRadius: "8px",
          overflow: "hidden",
        }}
      >
        {Children.map(children, (child, index) =>
          React.isValidElement(child) ? React.cloneElement(child, { itemIndex: index }) : child
        )}
      </div>
    </AccordionContext.Provider>
  );
}

function AccordionItem({ children, itemIndex }) {
  const { openIndexes, toggleIndex, isDarkMode } = useContext(AccordionContext);
  const isOpen = openIndexes.includes(itemIndex);

  return (
    <AccordionItemContext.Provider value={{ isOpen, onToggle: () => toggleIndex(itemIndex) }}>
      <div
        style={{
          borderBottom: isDarkMode ? "1px solid #333" : "1px solid #ddd",
          backgroundColor: isDarkMode ? "#1c1c1c" : "#ffffff",
        }}
      >
        {children}
      </div>
    </AccordionItemContext.Provider>
  );
}

function AccordionTitle({ children }) {
  const { isOpen, onToggle } = useContext(AccordionItemContext);
  const { isDarkMode } = useContext(AccordionContext);

  return (
    <button
      type="button"
      onClick={onToggle}
      style={{
        width: "100%",
        padding: "12px 16px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        backgroundColor: isDarkMode ? "#242424" : "#f8f9fa",
        color: isDarkMode ? "#ffffff" : "#111111",
        border: "none",
        cursor: "pointer",
        fontWeight: "600",
        textAlign: "left",
      }}
    >
      <span>{children}</span>
      <span>{isOpen ? "−" : "+"}</span>
    </button>
  );
}

function AccordionContent({ children }) {
  const { isOpen, isDarkMode } = useContext(AccordionItemContext);
  if (!isOpen) return null;

  return (
    <div
      style={{
        padding: "12px 16px",
        backgroundColor: isDarkMode ? "#191919" : "#ffffff",
        color: isDarkMode ? "#e0e0e0" : "#333333",
        fontSize: "14px",
      }}
    >
      {children}
    </div>
  );
}

Accordion.Item = AccordionItem;
Accordion.Title = AccordionTitle;
Accordion.Content = AccordionContent;

export default Accordion;