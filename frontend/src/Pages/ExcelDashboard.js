import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { Bar, Line, Pie } from "react-chartjs-2";
import * as XLSX from "xlsx";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  PointElement,
  LineElement,
  ArcElement,
} from "chart.js";
import "../App.css";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  PointElement,
  LineElement,
  ArcElement
);

const ExcelDashboard = () => {
  const [file, setFile] = useState(null);
  const [chartData, setChartData] = useState([]);
  const [columns, setColumns] = useState([]);
  const [xAxis, setXAxis] = useState("");
  const [yAxis, setYAxis] = useState("");
  const [chartType, setChartType] = useState("bar");

  const navigate = useNavigate();

const handleUpload = async () => {
  if (!file) return alert("Select a file first!");
  const formData = new FormData();
  formData.append("file", file);

  try {
    const token = localStorage.getItem("token"); // get JWT token
    const res = await axios.post(
      "http://localhost:5000/api/files/upload",
      formData,
      { headers: { Authorization: `Bearer ${token}` } } // send token
    );

    const data = res.data.data; 
    setChartData(data);

    if (data.length > 0) {
      setColumns(Object.keys(data[0])); 
      setXAxis(Object.keys(data[0])[0]); 
      setYAxis(Object.keys(data[0])[1]); 
    }
  } catch (err) {
    console.error("Upload error:", err);
    alert("Upload failed. Try again.");
  }
};

  const getChartDataset = () => {
    if (!chartData || !xAxis || !yAxis) return null;
    const labels = chartData.map((row) => row[xAxis]);
    const data = chartData.map((row) => parseFloat(row[yAxis]));
    return {
      labels,
      datasets: [
        {
          label: yAxis,
          data,
          backgroundColor: "rgba(75,192,192,0.6)",
          borderColor: "rgba(75,192,192,1)",
          borderWidth: 1,
        },
      ],
    };
  };

  const handleDownloadPNG = () => {
    const canvas = document.querySelector("canvas");
    if (!canvas) return;
    const url = canvas.toDataURL("image/png");
    const link = document.createElement("a");
    link.href = url;
    link.download = "chart.png";
    link.click();
  };

  const handleDownloadExcel = () => {
    const ws = XLSX.utils.json_to_sheet(chartData);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Sheet1");
    XLSX.writeFile(wb, "Excel_Analysis.xlsx");
  };

  return (
    <div className="container" style={{ height: "100vh", overflow: "hidden" }}>
      <button className="btn" onClick={() => navigate("/home")}>⬅ Back to Home</button>
      <h1 className="title">Excel Analytics Dashboard</h1>

      <div className="upload-section" style={{ marginBottom: "20px" }}>
        <input type="file" accept=".xls,.xlsx" onChange={(e) => setFile(e.target.files[0])} />
        <button onClick={handleUpload} className="btn">Upload</button>
      </div>

      {columns.length > 0 && (
        <div className="chart-options" style={{ marginBottom: "20px" }}>
          <label>
            X-axis: 
            <select value={xAxis} onChange={(e) => setXAxis(e.target.value)}>
              {columns.map((col) => <option key={col} value={col}>{col}</option>)}
            </select>
          </label>
          <label>
            Y-axis: 
            <select value={yAxis} onChange={(e) => setYAxis(e.target.value)}>
              {columns.map((col) => <option key={col} value={col}>{col}</option>)}
            </select>
          </label>
          <label>
            Chart Type:
            <select value={chartType} onChange={(e) => setChartType(e.target.value)}>
              <option value="bar">2D Bar</option>
              <option value="line">2D Line</option>
              <option value="pie">2D Pie</option>
              <option value="bar3d">3D Bar (placeholder)</option>
              <option value="line3d">3D Line (placeholder)</option>
            </select>
          </label>
        </div>
      )}

      {xAxis && yAxis && chartType !== "" && (
        <div 
          className="chart-block" 
          style={{ height: "60vh", width: "100%", display: "flex", justifyContent: "center", alignItems: "center" }}
        >
          {chartType === "bar" && <Bar data={getChartDataset()} options={{ maintainAspectRatio: false }} />}
          {chartType === "line" && <Line data={getChartDataset()} options={{ maintainAspectRatio: false }} />}
          {chartType === "pie" && <Pie data={getChartDataset()} options={{ maintainAspectRatio: false }} />}
        </div>
      )}

      {chartData.length > 0 && (
        <div className="download-buttons" style={{ marginTop: "10px" }}>
          <button onClick={handleDownloadPNG} className="btn">📥 Download Chart PNG</button>
          <button onClick={handleDownloadExcel} className="btn">📥 Download Excel</button>
        </div>
      )}
    </div>
  );
};

export default ExcelDashboard;  