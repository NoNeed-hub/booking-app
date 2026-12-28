function Navigation({ navItems, isDarkMode, onNavigate }) {
  const navStyle = {
    display: "flex",
    gap: "20px",
    listStyle: "none",
    margin: 0,
    padding: 0,
  };

  const linkStyle = {
    textDecoration: "none",
    color: isDarkMode ? "#ffffff" : "#333333",
    fontWeight: "500",
    cursor: "pointer",
  };

  const handleClick = (e, link) => {
    e.preventDefault();
    if (onNavigate) {
      onNavigate(link);
    }
  };

  return (
    <nav>
      <ul style={navStyle}>
        {navItems.map((item) => (
          <li key={item.id}>
            <a
              href={item.link}
              style={linkStyle}
              onClick={(e) => handleClick(e, item.link)}
            >
              {item.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default Navigation;