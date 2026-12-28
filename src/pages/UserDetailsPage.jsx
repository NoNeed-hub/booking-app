import React from "react";
import { useFetch } from "../hooks/useFetch";
import Button from "../components/Button";

function UserDetailsPage({ userId, onBack, isDarkMode }) {
  const { data: user, loading: userLoading, error: userError } = useFetch(
    `https://jsonplaceholder.typicode.com/users/${userId}`
  );

  const { data: posts, loading: postsLoading } = useFetch(
    `https://jsonplaceholder.typicode.com/users/${userId}/posts`
  );

  if (userLoading) {
    return <div style={{ textAlign: "center", padding: "40px" }}>Loading user details... ⏳</div>;
  }

  if (userError) {
    return <div style={{ textAlign: "center", padding: "40px", color: "#ff4757" }}>Error loading user.</div>;
  }

  return (
    <div style={{ padding: "20px 0", textAlign: "left" }}>
      <Button text="← Back to Users List" variant="outline" onClick={onBack} />

      {user && (
        <div style={{
          marginTop: "20px",
          padding: "25px",
          borderRadius: "10px",
          backgroundColor: isDarkMode ? "#1e1e1e" : "#f9f9f9",
          border: isDarkMode ? "1px solid #333" : "1px solid #e0e0e0"
        }}>
          <h2>{user.name} (@{user.username})</h2>
          <p><strong>Email:</strong> {user.email}</p>
          <p><strong>Phone:</strong> {user.phone}</p>
          <p><strong>Website:</strong> {user.website}</p>
          <p><strong>Company:</strong> {user.company?.name} ({user.company?.catchPhrase})</p>
          <p><strong>City:</strong> {user.address?.city}</p>
        </div>
      )}

      <h3 style={{ marginTop: "30px" }}>User Posts</h3>
      {postsLoading ? (
        <p>Loading posts...</p>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: "15px", marginTop: "15px" }}>
          {posts && posts.map((post) => (
            <div key={post.id} style={{
              padding: "15px",
              borderRadius: "8px",
              backgroundColor: isDarkMode ? "#252525" : "#ffffff",
              border: isDarkMode ? "1px solid #333" : "1px solid #eee",
            }}>
              <h4 style={{ margin: "0 0 8px 0", color: isDarkMode ? "#c084fc" : "#007bff" }}>{post.title}</h4>
              <p style={{ margin: 0, fontSize: "14px", opacity: 0.9 }}>{post.body}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default UserDetailsPage;