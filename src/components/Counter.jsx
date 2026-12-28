import React from "react";
import Button from "./Button";

function Counter({ count, onIncrement, onDecrement, isDarkMode }) {
  console.log("Counter component render 🔄");

  return (
    <div style={{ display: "flex", alignItems: "center", gap: "15px", margin: "20px 0", justifyContent: "center" }}>
      <Button text="-" variant="outline" onClick={onDecrement} />
      <span style={{ fontSize: "18px", fontWeight: "bold", color: isDarkMode ? "#fff" : "#000" }}>
        Counter: {count}
      </span>
      <Button text="+" variant="outline" onClick={onIncrement} />
    </div>
  );
}

export default Counter;