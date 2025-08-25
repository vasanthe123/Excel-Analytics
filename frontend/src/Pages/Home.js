import React from "react";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const navigate = useNavigate();
  const role = localStorage.getItem("role");

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    navigate("/login");
  };

  const bgStyle = {
    textAlign: "center",
    padding: "50px",
    minHeight: "100vh",
    color: "#fff",
    // Option 1: background color
    backgroundColor: "#1a1a2e",
    // Option 2: background image (uncomment below and comment backgroundColor to use image)
    // backgroundImage: 'url("/path/to/your/image.jpg")',
    // backgroundSize: "cover",
    // backgroundPosition: "center",
  };

  return (
    <div style={bgStyle}>
      {/* Header with Logout */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <h1>🏠 Welcome to Excel Analytics</h1>
        <button 
          onClick={handleLogout} 
          style={{
            background: "#ff4d4d",
            color: "white",
            border: "none",
            padding: "8px 14px",
            borderRadius: "6px",
            cursor: "pointer"
          }}
        >
          🚪 Logout
        </button>
      </div>

      <p>Select a section to continue:</p>

      <div
        style={{
          marginTop: "30px",
          display: "flex",
          flexDirection: "column",
          gap: "15px",
          alignItems: "center",
        }}
      >
        {role === "admin" && (
          <button onClick={() => navigate("/admin")} className="btn">🛠 Admin Dashboard</button>
        )}
        <button onClick={() => navigate("/dashboard")} className="btn">📊 Dashboard</button>
        <button onClick={() => navigate("/history")} className="btn">📜 History</button>
        <button onClick={() => navigate("/account")} className="btn">👤 Account</button>
        <button onClick={() => navigate("/about")} className="btn">ℹ️ About Us</button>
      </div>
    </div>
  );
};

export default Home;
