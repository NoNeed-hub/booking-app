function StatCard({ title, value, change, isPositive }) {
  const cardStyle = {
    border: "1px solid #e0e0e0",
    borderRadius: "10px",
    padding: "20px",
    backgroundColor: "#fff",
    minWidth: "200px",
  };

  const valueStyle = {
    fontSize: "24px",
    fontWeight: "bold",
    margin: "10px 0",
  };

  const changeStyle = {
    fontSize: "14px",
    color: isPositive ? "#28a745" : "#dc3545",
  };

  return (
    <div style={cardStyle}>
      <h4 style={{ margin: 0, color: "#666" }}>{title}</h4>
      <div style={valueStyle}>{value}</div>
      <div style={changeStyle}>
        {isPositive ? "+" : ""}{change}% from last month
      </div>
    </div>
  );
}

export default StatCard;