import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const Account = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState({ email: "", role: "", name: "" }); // add name if needed
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const token = localStorage.getItem("token");

  // Fetch user details on page load
  useEffect(() => {
    if (!token) {
      navigate("/login");
      return;
    }

    const fetchUser = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/auth/me", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setUser(res.data.user);
      } catch (err) {
        console.error("Fetch user error:", err);
      }
    };

    fetchUser();
  }, [token, navigate]);

  // Handle form submission
  const handleUpdate = async (e) => {
    e.preventDefault();
    setMessage("");

    try {
      const res = await axios.put(
        "http://localhost:5000/api/auth/update",
        { ...user, password: password || undefined },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setMessage(res.data.message || "Details updated successfully ✅");
      setPassword(""); // clear password after update
    } catch (err) {
      console.error("Update error:", err);
      setMessage(err.response?.data?.message || "Update failed ❌");
    }
  };

  return (
    <div style={{ textAlign: "center", padding: "50px" }}>
      <button
        onClick={() => navigate("/home")}
        style={{
          marginBottom: "20px",
          padding: "8px 14px",
          borderRadius: "6px",
          border: "none",
          background: "#007bff",
          color: "white",
          cursor: "pointer",
        }}
      >
        🔙 Back to Home
      </button>

      <h2>👤 My Account</h2>

      {message && <p style={{ color: "green" }}>{message}</p>}

      <form onSubmit={handleUpdate} style={{ maxWidth: "400px", margin: "0 auto" }}>
        <div style={{ marginBottom: "15px" }}>
          <label>Email:</label>
          <input
            type="email"
            value={user.email}
            onChange={(e) => setUser({ ...user, email: e.target.value })}
            required
            style={{ width: "100%", padding: "8px", marginTop: "5px" }}
          />
        </div>

        <div style={{ marginBottom: "15px" }}>
          <label>Name:</label>
          <input
            type="text"
            value={user.name || ""}
            onChange={(e) => setUser({ ...user, name: e.target.value })}
            style={{ width: "100%", padding: "8px", marginTop: "5px" }}
          />
        </div>

        <div style={{ marginBottom: "15px" }}>
          <label>New Password:</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Leave blank to keep current password"
            style={{ width: "100%", padding: "8px", marginTop: "5px" }}
          />
        </div>

        <button
          type="submit"
          style={{
            padding: "10px 20px",
            background: "#28a745",
            color: "white",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer",
          }}
        >
          💾 Save Changes
        </button>
      </form>
    </div>
  );
};

export default Account;
