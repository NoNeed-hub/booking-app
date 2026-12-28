function Button({ text, variant = "primary", isDisabled = false, onClick, type = "button" }) {
  const getBackgroundColor = () => {
    if (isDisabled) return "#cccccc";
    if (variant === "primary") return "#007bff";
    if (variant === "secondary") return "#6c757d";
    return "transparent";
  };

  const getTextColor = () => {
    if (variant === "outline") return "#007bff";
    return "#ffffff";
  };

  const buttonStyle = {
    backgroundColor: getBackgroundColor(),
    color: getTextColor(),
    border: variant === "outline" ? "2px solid #007bff" : "none",
    padding: "10px 20px",
    borderRadius: "6px",
    cursor: isDisabled ? "not-allowed" : "pointer",
    fontSize: "16px",
    fontWeight: "bold",
  };

  return (
    <button type={type} style={buttonStyle} disabled={isDisabled} onClick={onClick}>
      {text}
    </button>
  );
}

export default Button;