function Container({ children, maxWidth = "1200px" }) {
  const containerStyle = {
    maxWidth: maxWidth,
    margin: "0 auto",
    padding: "0 20px",
  };

  return <div style={containerStyle}>{children}</div>;
}

export default Container;
