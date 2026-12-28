import React from "react";
import UserCard from "./UserCard";

function UserList({ users, onSelectUser, isDarkMode }) {
  const gridStyle = {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
    gap: "20px",
    marginTop: "20px",
  };

  return (
    <div style={gridStyle}>
      {users.map((user) => (
        <UserCard
          key={user.id}
          user={user}
          onSelectUser={onSelectUser}
          isDarkMode={isDarkMode}
        />
      ))}
    </div>
  );
}

export default UserList;