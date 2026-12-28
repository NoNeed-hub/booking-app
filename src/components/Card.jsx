import Badge from "./Badge";
import RatingStars from "./RatingStars";
import Button from "./Button";

function Card({ title, description, imageUrl, price, status, score, reviewsCount, onBook, isDarkMode, isFavorite, onToggleFavorite }) {
  const cardStyle = {
    border: "1px solid #e0e0e0",
    borderRadius: "10px",
    padding: "15px",
    maxWidth: "300px",
    backgroundColor: isDarkMode ? "#1e1e1e" : "#ffffff",
    color: isDarkMode ? "#ffffff" : "#000000",
    boxShadow: "0 4px 6px rgba(0,0,0,0.05)",
    position: "relative",
  };

  const imgStyle = {
    width: "100%",
    height: "160px",
    objectFit: "cover",
    borderRadius: "8px",
  };

  const favoriteBtnStyle = {
    position: "absolute",
    top: "25px",
    right: "25px",
    backgroundColor: isDarkMode ? "rgba(0,0,0,0.6)" : "rgba(255,255,255,0.8)",
    border: "none",
    borderRadius: "50%",
    width: "35px",
    height: "35px",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "18px",
    color: isFavorite ? "#ff4757" : "#888888",
    transition: "all 0.2s ease",
  };

  return (
    <div style={cardStyle}>
      <div style={{ position: "relative" }}>
        <img src={imageUrl} alt={title} style={imgStyle} />
        <button
          style={favoriteBtnStyle}
          onClick={onToggleFavorite}
          title={isFavorite ? "Remove from Favorites" : "Add to Favorites"}
        >
          {isFavorite ? "❤️" : "🤍"}
        </button>
      </div>

      <div style={{ margin: "10px 0" }}>
        <Badge label={status} colorScheme={status === "Available" ? "green" : "red"} />
      </div>

      <h3 style={{ margin: "10px 0 5px 0", color: isDarkMode ? "#ffffff" : "#000000" }}>{title}</h3>
      <p style={{ color: isDarkMode ? "#bbbbbb" : "#666", fontSize: "14px", height: "40px" }}>{description}</p>
      <RatingStars score={score} reviewsCount={reviewsCount} />

      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "15px" }}>
        <span style={{ fontWeight: "bold", color: "#007bff" }}>Price: {price} $</span>
        <Button text="Book Now" variant="primary" onClick={onBook} />
      </div>
    </div>
  );
}

export default Card;