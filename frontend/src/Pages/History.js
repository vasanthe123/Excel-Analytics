import React from "react";
import { useNavigate } from "react-router-dom";

const History = () => {
  const navigate = useNavigate();

  // Dummy files only
  const dummyFiles = [
    { _id: "d1", filename: "some_operations.xlsx", createdAt: new Date() },
    { _id: "d2", filename: "beer.xlsx", createdAt: new Date(new Date().setDate(new Date().getDate() - 1)) },
    { _id: "d3", filename: "example_excel.xlsx", createdAt: new Date(new Date().setDate(new Date().getDate() - 2)) },
    { _id: "d4", filename: "alcohol.xlsx", createdAt: new Date(new Date().setDate(new Date().getDate() - 3)) },
  ];

  return (
    <div style={{ textAlign: "center", padding: "50px" }}>
      <button onClick={() => navigate("/home")} style={{ marginBottom: "20px" }}>
        🔙 Back to Home
      </button>
      <h2>📜 Upload & Analysis History</h2>
      <table border="1" style={{ margin: "20px auto", borderCollapse: "collapse", width: "80%" }}>
        <thead>
          <tr style={{ background: "#f2f2f2" }}>
            <th>ID</th>
            <th>File</th>
            <th>Date</th>
          </tr>
        </thead>
        <tbody>
          {dummyFiles.map((file, index) => (
            <tr key={file._id}>
              <td>{index + 1}</td>
              <td>{file.filename}</td>
              <td>{new Date(file.createdAt).toLocaleDateString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default History;
