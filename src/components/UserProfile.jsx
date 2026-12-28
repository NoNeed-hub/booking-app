function UserProfile({ user }) {
  const profileStyle = {
    display: "flex",
    alignItems: "center",
    gap: "10px",
  };

  const avatarStyle = {
    width: "40px",
    height: "40px",
    borderRadius: "50%",
    objectFit: "cover",
  };

  return (
    <div style={profileStyle}>
      <img src={user.avatarUrl} alt={user.name} style={avatarStyle} />
      <div>
        <h4 style={{ margin: 0, fontSize: "14px" }}>{user.name}</h4>
        <span style={{ fontSize: "12px", color: "#666" }}>{user.role}</span>
      </div>
    </div>
  );
}

export default UserProfile;