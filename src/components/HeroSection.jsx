import Button from "./Button";

function HeroSection({ heading, subheading, buttonText, onAction }) {
  const heroStyle = {
    backgroundColor: "#f8f9fa",
    padding: "40px 20px",
    textAlign: "center",
    borderRadius: "10px",
    margin: "20px 0",
  };

  return (
    <div style={heroStyle}>
      <h1 style={{ fontSize: "28px", color: "#333", marginBottom: "10px" }}>{heading}</h1>
      <p style={{ color: "#666", fontSize: "16px", marginBottom: "20px" }}>{subheading}</p>
      <Button text={buttonText} variant="primary" onClick={onAction} />
    </div>
  );
}

export default HeroSection;