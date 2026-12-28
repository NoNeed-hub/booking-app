import React, { useState, useMemo } from "react";
import { useFetch } from "../hooks/useFetch";
import { useDebounce } from "../hooks/useDebounce";
import UserList from "../components/UserList";
import Button from "../components/Button";

function UsersPage({ isDarkMode, onSelectUser }) {
  const API_URL = "https://jsonplaceholder.typicode.com/users";
  const { data: users, loading, error, refetch } = useFetch(API_URL);

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCompany, setSelectedCompany] = useState("All");

  // استخدام useDebounce لتأخير البحث 500ms
  const debouncedSearch = useDebounce(searchTerm, 500);

  // استخراج الشركات الفريدة للفلترة عبر select
  const companies = useMemo(() => {
    if (!users) return [];
    return [...new Set(users.map((u) => u.company?.name))];
  }, [users]);

  // تصفية المستخدمين حسب البحث والشركة
  const filteredUsers = useMemo(() => {
    if (!users) return [];
    return users.filter((user) => {
      const matchesSearch = user.name.toLowerCase().includes(debouncedSearch.toLowerCase());
      const matchesCompany = selectedCompany === "All" || user.company?.name === selectedCompany;
      return matchesSearch && matchesCompany;
    });
  }, [users, debouncedSearch, selectedCompany]);

  if (loading) {
    return <div style={{ textAlign: "center", padding: "50px", fontSize: "18px" }}>Loading users... ⏳</div>;
  }

  if (error) {
    return (
      <div style={{ textAlign: "center", padding: "50px", color: "#ff4757" }}>
        <h3>Error: {error}</h3>
        <p>Could not fetch users from the server.</p>
        <Button text="Retry Request" variant="primary" onClick={refetch} />
      </div>
    );
  }

  return (
    <div style={{ padding: "20px 0", textAlign: "left" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
        <h2>Users Catalog & API Integration</h2>
        <Button text="Refetch Data" variant="outline" onClick={refetch} />
      </div>

      <div style={{ display: "flex", gap: "15px", marginBottom: "20px", flexWrap: "wrap" }}>
        <input
          type="text"
          placeholder="Search user by name (with debounce)..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={{
            flex: 1,
            padding: "10px 12px",
            borderRadius: "6px",
            border: "1px solid #ccc",
            backgroundColor: isDarkMode ? "#2a2a2a" : "#fff",
            color: isDarkMode ? "#fff" : "#000",
            fontSize: "15px",
          }}
        />

        <select
          value={selectedCompany}
          onChange={(e) => setSelectedCompany(e.target.value)}
          style={{
            padding: "10px 12px",
            borderRadius: "6px",
            border: "1px solid #ccc",
            backgroundColor: isDarkMode ? "#2a2a2a" : "#fff",
            color: isDarkMode ? "#fff" : "#000",
            fontSize: "15px",
          }}
        >
          <option value="All">All Companies</option>
          {companies.map((comp) => (
            <option key={comp} value={comp}>{comp}</option>
          ))}
        </select>

        {searchTerm && (
          <Button text="Clear Search" variant="secondary" onClick={() => setSearchTerm("")} />
        )}
      </div>

      {filteredUsers.length > 0 ? (
        <UserList users={filteredUsers} onSelectUser={onSelectUser} isDarkMode={isDarkMode} />
      ) : (
        <div style={{ textAlign: "center", padding: "40px", color: "#888" }}>
          <p style={{ fontSize: "16px" }}>Users not found.</p>
          <div style={{ marginTop: "15px" }}>
            <Button text="Clear Search" variant="outline" onClick={() => setSearchTerm("")} />
          </div>
        </div>
      )}
    </div>
  );
}

export default UsersPage;