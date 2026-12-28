import { useState } from "react";
import Button from "./Button";

function QuantitySelector({ initialValue = 1, min = 1, max = 8, onChange }) {
  const [quantity, setQuantity] = useState(initialValue);

  const handleDecrease = () => {
    if (quantity > min) {
      const newQty = quantity - 1;
      setQuantity(newQty);
      if (onChange) onChange(newQty);
    }
  };

  const handleIncrease = () => {
    if (quantity < max) {
      const newQty = quantity + 1;
      setQuantity(newQty);
      if (onChange) onChange(newQty);
    }
  };

  const containerStyle = {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: "8px",
    margin: "15px 0",
  };

  const controlsStyle = {
    display: "flex",
    alignItems: "center",
    gap: "15px",
  };

  const textStyle = {
    fontSize: "16px",
    fontWeight: "bold",
    color: "#000000",
    minWidth: "30px",
    textAlign: "center",
  };

  const labelStyle = {
    fontSize: "14px",
    color: "#555555",
    fontWeight: "500",
  };

  return (
    <div style={containerStyle}>
      <span style={labelStyle}>Select Consultation Hours:</span>
      <div style={controlsStyle}>
        <Button text="-" variant="outline" isDisabled={quantity <= min} onClick={handleDecrease} />
        <span style={textStyle}>{quantity} {quantity === 1 ? "Hour" : "Hours"}</span>
        <Button text="+" variant="outline" isDisabled={quantity >= max} onClick={handleIncrease} />
      </div>
    </div>
  );
}

export default QuantitySelector;