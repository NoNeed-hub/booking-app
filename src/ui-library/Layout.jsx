import React from "react";

function Layout({ header, sidebar, children, footer, isDarkMode = false }) {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        minHeight: "520px",
        borderRadius: "10px",
        overflow: "hidden",
        border: isDarkMode ? "1px solid #333" : "1px solid #dcdcdc",
        backgroundColor: isDarkMode ? "#171717" : "#fafafa",
        color: isDarkMode ? "#ffffff" : "#111111",
        textAlign: "left",
      }}
    >
      {header && (
        <header
          style={{
            padding: "14px 20px",
            borderBottom: isDarkMode ? "1px solid #2e2e2e" : "1px solid #e2e2e2",
            backgroundColor: isDarkMode ? "#212121" : "#ffffff",
          }}
        >
          {header}
        </header>
      )}

      <div style={{ display: "flex", flex: 1, flexWrap: "wrap" }}>
        {sidebar && (
          <aside
            style={{
              width: "210px",
              minWidth: "180px",
              padding: "16px",
              borderRight: isDarkMode ? "1px solid #2e2e2e" : "1px solid #e2e2e2",
              backgroundColor: isDarkMode ? "#1b1b1b" : "#f1f3f5",
            }}
          >
            {sidebar}
          </aside>
        )}

        <main style={{ flex: 1, padding: "20px", minWidth: "240px" }}>{children}</main>
      </div>

      {footer && (
        <footer
          style={{
            padding: "12px 20px",
            borderTop: isDarkMode ? "1px solid #2e2e2e" : "1px solid #e2e2e2",
            backgroundColor: isDarkMode ? "#212121" : "#ffffff",
            fontSize: "13px",
            opacity: 0.85,
          }}
        >
          {footer}
        </footer>
      )}
    </div>
  );
}

export default Layout;