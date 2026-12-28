function Badge({ label, colorScheme = "green" }) {
  const getBackgroundColor = () => {
    if (colorScheme === "green") return "#d4edda";
    if (colorScheme === "red") return "#f8d7da";
    if (colorScheme === "yellow") return "#fff3cd";
    return "#e2e3e5";
  };

  const getTextColor = () => {
    if (colorScheme === "green") return "#155724";
    if (colorScheme === "red") return "#721c24";
    if (colorScheme === "yellow") return "#856404";
    return "#383d41";
  };

  const badgeStyle = {
    backgroundColor: getBackgroundColor(),
    color: getTextColor(),
    padding: "4px 10px",
    borderRadius: "12px",
    fontSize: "12px",
    fontWeight: "bold",
    display: "inline-block",
  };

  return <span style={badgeStyle}>{label}</span>;
}

export default Badge;


