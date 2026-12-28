function Logo({ src, altText, width = "120px", height = "auto" }) {
  return (
    <div className="logo-container">
      <img src={src} alt={altText} style={{ width: width, height: height }} />
    </div>
  );
}

export default Logo;