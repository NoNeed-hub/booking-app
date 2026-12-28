import React, { createContext, useContext, useState, Children } from "react";

const TabsContext = createContext(null);

function Tabs({ children, defaultIndex = 0, isDarkMode = false }) {
  const [activeIndex, setActiveIndex] = useState(defaultIndex);

  return (
    <TabsContext.Provider value={{ activeIndex, setActiveIndex, isDarkMode }}>
      <div style={{ marginTop: "8px" }}>{children}</div>
    </TabsContext.Provider>
  );
}

function List({ children }) {
  const { isDarkMode } = useContext(TabsContext);
  return (
    <div
      role="tablist"
      style={{
        display: "flex",
        gap: "8px",
        borderBottom: isDarkMode ? "1px solid #333" : "1px solid #ddd",
        paddingBottom: "8px",
        marginBottom: "14px",
        flexWrap: "wrap",
      }}
    >
      {Children.map(children, (child, index) =>
        React.isValidElement(child) ? React.cloneElement(child, { index }) : child
      )}
    </div>
  );
}

function Tab({ children, index }) {
  const { activeIndex, setActiveIndex, isDarkMode } = useContext(TabsContext);
  const isActive = activeIndex === index;

  return (
    <button
      type="button"
      role="tab"
      aria-selected={isActive}
      onClick={() => setActiveIndex(index)}
      style={{
        padding: "8px 16px",
        borderRadius: "6px",
        border: "none",
        cursor: "pointer",
        fontWeight: isActive ? "700" : "400",
        backgroundColor: isActive
          ? "#007bff"
          : isDarkMode
          ? "#2a2a2a"
          : "#e9ecef",
        color: isActive ? "#ffffff" : isDarkMode ? "#dddddd" : "#222222",
      }}
    >
      {children}
    </button>
  );
}

function PanelsContainer({ children }) {
  return (
    <div>
      {Children.map(children, (child, index) =>
        React.isValidElement(child) ? React.cloneElement(child, { index }) : child
      )}
    </div>
  );
}

function Panel({ children, index }) {
  const { activeIndex, isDarkMode } = useContext(TabsContext);
  if (activeIndex !== index) return null;

  return (
    <div
      role="tabpanel"
      style={{
        padding: "14px",
        borderRadius: "8px",
        backgroundColor: isDarkMode ? "#252525" : "#f8f9fa",
        border: isDarkMode ? "1px solid #333" : "1px solid #e9ecef",
      }}
    >
      {children}
    </div>
  );
}

// دعم استخدام <Tabs.Panel> مباشرة كأبناء لـ <Tabs> أو داخل حاوية
function TabsWrapper({ children, defaultIndex = 0, isDarkMode = false }) {
  let panelCounter = 0;

  const enhancedChildren = Children.map(children, (child) => {
    if (!React.isValidElement(child)) return child;
    if (child.type === Panel) {
      const currentPanelIndex = panelCounter++;
      return React.cloneElement(child, { index: currentPanelIndex });
    }
    return child;
  });

  return (
    <Tabs defaultIndex={defaultIndex} isDarkMode={isDarkMode}>
      {enhancedChildren}
    </Tabs>
  );
}

TabsWrapper.List = List;
TabsWrapper.Tab = Tab;
TabsWrapper.Panel = Panel;
TabsWrapper.Panels = PanelsContainer;

export default TabsWrapper;