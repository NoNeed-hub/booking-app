function Footer({ copyrightText, socialLinks }) {
  const footerStyle = {
    backgroundColor: "#333",
    color: "#fff",
    padding: "30px 20px",
    marginTop: "40px",
  };

  const containerStyle = {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    maxWidth: "1200px",
    margin: "0 auto",
  };

  const linksStyle = {
    display: "flex",
    gap: "15px",
    listStyle: "none",
    margin: 0,
    padding: 0,
  };

  const anchorStyle = {
    color: "#fff",
    textDecoration: "none",
  };

  return (
    <footer style={footerStyle}>
      <div style={containerStyle}>
        <p style={{ margin: 0, fontSize: "14px" }}>{copyrightText}</p>
        <ul style={linksStyle}>
          {socialLinks.map((link, index) => (
            <li key={index}>
              <a href={link.url} style={anchorStyle}>
                {link.platform}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}

export default Footer;