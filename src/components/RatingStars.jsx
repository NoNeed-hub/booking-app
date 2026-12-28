function RatingStars({ score, reviewsCount }) {
  const containerStyle = {
    display: "flex",
    alignItems: "center",
    gap: "5px",
    fontSize: "14px",
    color: "#666",
  };

  return (
    <div style={containerStyle}>
      <span style={{ color: "#ffc107" }}>
        {"★".repeat(score)}{"☆".repeat(5 - score)}
      </span>
      <span>({reviewsCount} Review)</span>
    </div>
  );
}

export default RatingStars;