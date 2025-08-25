import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./Pages/Login";
import Register from "./Pages/Register";
import Home from "./Pages/Home";
import ForgotPassword from "./Pages/ForgotPassword";
import ExcelDashboard from "./Pages/ExcelDashboard";
import AdminDashboard from "./Pages/AdminDashboard";
import Account from "./Pages/Account";
import History from "./Pages/History";
import About from "./Pages/About";
import ResetPassword from "./Pages/ResetPassword";



export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/home" element={<Home />} />
        <Route path="/dashboard" element={<ExcelDashboard />} />
        <Route path="/history" element={<History />} />
        <Route path="/account" element={<Account />} />
        <Route path="/reset-password" element={<ResetPassword />} />

        
<Route path="/admin" element={<AdminDashboard />} />
        <Route path="/about" element={<About />} />
      </Routes>
    </Router>
  );
}
