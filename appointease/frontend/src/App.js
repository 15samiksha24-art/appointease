import { useState, useEffect } from "react";
import BookingForm from "./components/BookingForm";
import AdminPanel from "./components/AdminPanel";
import AdminLogin from "./components/AdminLogin";
import "./App.css";

export default function App() {
  const [view, setView] = useState("booking"); // "booking" | "admin"
  const [adminToken, setAdminToken] = useState(null);

  // Check if token exists on page load
  useEffect(() => {
    const token = localStorage.getItem("adminToken");
    if (token) setAdminToken(token);
  }, []);

  const handleLogin = (token) => setAdminToken(token);
  const handleLogout = () => {
    localStorage.removeItem("adminToken");
    setAdminToken(null);
    setView("booking");
  };

  const showAdmin = () => setView("admin");

  return (
    <div className="app">
      {/* Header */}
      <header className="app-header">
        <div className="header-inner">
          <div className="logo" onClick={() => setView("booking")}>
            <span>🏥</span>
            <span className="logo-text">AppointEase</span>
          </div>
          <nav className="header-nav">
            <button className={`nav-btn ${view==="booking"?"active":""}`} onClick={() => setView("booking")}>
              Book Appointment
            </button>
            <button className={`nav-btn ${view==="admin"?"active":""}`} onClick={showAdmin}>
              Admin Panel
            </button>
          </nav>
        </div>
      </header>

      {/* Page Content */}
      <main className="app-main">
        {view === "booking" && <BookingForm />}
        {view === "admin" && !adminToken && <AdminLogin onLogin={handleLogin} />}
        {view === "admin" && adminToken && <AdminPanel token={adminToken} onLogout={handleLogout} />}
      </main>

      {/* Footer */}
      <footer className="app-footer">
        <p>© 2024 AppointEase — Built with React + Node.js</p>
      </footer>
    </div>
  );
}
