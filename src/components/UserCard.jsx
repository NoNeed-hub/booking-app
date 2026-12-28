import React from "react";
import Button from "./Button";

function UserCard({ user, onSelectUser, isDarkMode }) {
  const cardStyle = {
    border: isDarkMode ? "1px solid #333" : "1px solid #e0e0e0",
    borderRadius: "10px",
    padding: "20px",
    backgroundColor: isDarkMode ? "#1e1e1e" : "#ffffff",
    color: isDarkMode ? "#ffffff" : "#000000",
    boxShadow: "0 4px 6px rgba(0,0,0,0.05)",
    textAlign: "left",
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
    gap: "10px",
  };

  return (
    <div style={cardStyle}>
      <div>
        <h3 style={{ margin: "0 0 5px 0", color: isDarkMode ? "#c084fc" : "#007bff" }}>
          {user.name}
        </h3>
        <p style={{ fontSize: "14px", opacity: 0.8, margin: "0 0 10px 0" }}>
          @{user.username}
        </p>
        <hr style={{ border: "0", borderTop: isDarkMode ? "1px solid #333" : "1px solid #eee", margin: "10px 0" }} />
        <p style={{ margin: "4px 0", fontSize: "14px" }}>
          <strong>Email:</strong> {user.email}
        </p>
        <p style={{ margin: "4px 0", fontSize: "14px" }}>
          <strong>Phone:</strong> {user.phone}
        </p>
        <p style={{ margin: "4px 0", fontSize: "14px" }}>
          <strong>Company:</strong> {user.company?.name}
        </p>
      </div>

      {onSelectUser && (
        <div style={{ marginTop: "10px" }}>
          <Button
            text="View Details & Posts"
            variant="outline"
            onClick={() => onSelectUser(user.id)}
          />
        </div>
      )}
    </div>
  );
}

export default UserCard;