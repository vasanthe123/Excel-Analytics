import React from "react";
import { useNavigate } from "react-router-dom";

const About = () => {
  const navigate = useNavigate();

  return (
    <div style={{ textAlign: "center", padding: "50px", lineHeight: "1.6" }}>
      <button onClick={() => navigate("/home")} style={{ marginBottom: "20px" }}>🔙 Back to Home</button>
      <h2>ℹ️ About Excel Analytics</h2>
      <p>
        Excel Analytics is a powerful platform that helps users upload Excel files,
        visualize data with charts, and gain insights effortlessly.
      </p>
      <p>
        🚀 Features include secure login, data history, interactive dashboards, and
        smart data visualization.
      </p>
      <p>
        👨‍💻 Developed as a MERN stack project with modern UI/UX for a smooth experience.
      </p>
    </div>
  );
};

export default About;
