import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./Header"; // Imported directly from src
import Home from "./Home";     // Imported directly from src
import AboutUs from "./AboutUs"; // Imported directly from src
import Services from "./Services"; // Imported directly from src
import ContactUs from "./ContactUs"; // Imported directly from src
import Footer from "./Footer"; // Imported directly from src
import './App.css'; // Global styles for the app
import AdminDashboard from "./AdminDashboard";

function App() {
  return (
    <Router>
      <div className="app-layout" style={{ backgroundColor: "#020617", minHeight: "100vh", display: "flex", flexDirection: "column" }}>
        
        <Header />
        
        <main style={{ flexGrow: 1 }}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<AboutUs />} />
            <Route path="/services" element={<Services />} />
            <Route path="/contact" element={<ContactUs />} />
            <Route path="/admin" element={<AdminDashboard />} />
          </Routes>
        </main>

        <Footer />
      </div>
    </Router>
  );
}

export default App;