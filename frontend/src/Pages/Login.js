import React, { useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import "../Styles/Form.css";

const Login = () => {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const res = await axios.post("http://localhost:5000/api/auth/login", formData);

      if (res.data.token) {
        localStorage.setItem("token", res.data.token);
        localStorage.setItem("role", res.data.user.role);
        navigate("/home"); // redirect everyone to home
      }
    } catch (err) {
      setError(err.response?.data?.message || "Login failed, try again.");
    }
  };

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        minHeight: "100vh",
        background: "linear-gradient(135deg, #6a11cb 0%, #2575fc 100%)",
        fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
      }}
    >
      <div
        style={{
          background: "#fff",
          padding: "40px 30px",
          borderRadius: "12px",
          boxShadow: "0 8px 20px rgba(0,0,0,0.2)",
          width: "350px",
          textAlign: "center",
        }}
      >
        <h2 style={{ marginBottom: "30px", color: "#333" }}>Login</h2>

        {error && (
          <p
            style={{
              background: "#ffdddd",
              color: "#ff4d4d",
              padding: "10px",
              borderRadius: "6px",
              marginBottom: "20px",
            }}
          >
            {error}
          </p>
        )}

        <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <input
            type="email"
            name="email"
            placeholder="Email"
            onChange={handleChange}
            required
            style={{
              padding: "12px 15px",
              borderRadius: "8px",
              border: "1px solid #ccc",
              fontSize: "16px",
            }}
          />
          <input
            type="password"
            name="password"
            placeholder="Password"
            onChange={handleChange}
            required
            style={{
              padding: "12px 15px",
              borderRadius: "8px",
              border: "1px solid #ccc",
              fontSize: "16px",
            }}
          />
          <button
            type="submit"
            style={{
              padding: "12px 15px",
              borderRadius: "8px",
              border: "none",
              background: "#2575fc",
              color: "#fff",
              fontSize: "16px",
              cursor: "pointer",
              transition: "background 0.3s",
            }}
            onMouseOver={(e) => (e.target.style.background = "#1a5dcc")}
            onMouseOut={(e) => (e.target.style.background = "#2575fc")}
          >
            Login
          </button>
        </form>

        <div style={{ marginTop: "25px", fontSize: "14px" }}>
          <p>
            New user? <Link to="/register" style={{ color: "#2575fc", textDecoration: "none" }}>Register</Link>
          </p>
          <p>
            Forgot password? <Link to="/forgot-password" style={{ color: "#2575fc", textDecoration: "none" }}>Click here</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
