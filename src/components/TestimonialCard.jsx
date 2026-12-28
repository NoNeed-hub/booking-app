function TestimonialCard({ authorName, authorRole, avatar, text, date, isDarkMode }) {
  const cardStyle = {
    border: "1px solid #e0e0e0",
    borderRadius: "10px",
    padding: "20px",
    backgroundColor: isDarkMode ? "#1e1e1e" : "#ffffff",
    color: isDarkMode ? "#ffffff" : "#000000",
    maxWidth: "350px",
  };

  const headerStyle = {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    marginBottom: "12px",
  };

  const avatarStyle = {
    width: "45px",
    height: "45px",
    borderRadius: "50%",
    objectFit: "cover",
  };

  return (
    <div style={cardStyle}>
      <div style={headerStyle}>
        <img src={avatar} alt={authorName} style={avatarStyle} />
        <div>
          <h4 style={{ margin: 0, fontSize: "15px", color: isDarkMode ? "#ffffff" : "#000000" }}>{authorName}</h4>
          <span style={{ fontSize: "12px", color: isDarkMode ? "#bbbbbb" : "#666" }}>{authorRole}</span>
        </div>
      </div>
      <p style={{ color: isDarkMode ? "#dddddd" : "#444", fontSize: "14px", lineHeight: "1.5", margin: "0 0 10px 0" }}>{text}</p>
      <span style={{ fontSize: "11px", color: isDarkMode ? "#888888" : "#999" }}>{date}</span>
    </div>
  );
}

export default TestimonialCard;