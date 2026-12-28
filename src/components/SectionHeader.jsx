function SectionHeader({ title, subtitle, align = "left" }) {
  const headerStyle = {
    textAlign: align,
    margin: "30px 0 20px 0",
  };

  return (
    <div style={headerStyle}>
      <h2 style={{ fontSize: "24px", color: "#333", margin: "0 0 5px 0" }}>{title}</h2>
      {subtitle && <p style={{ color: "#666", fontSize: "14px", margin: 0 }}>{subtitle}</p>}
    </div>
  );
}

export default SectionHeader;