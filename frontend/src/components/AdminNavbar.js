import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import "./AdminNavbar.css";

const AdminNavbar = () => {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  const logout = () => {
    localStorage.removeItem("adminToken");
    window.location.href = "/admin/login";
  };

  return (
    <div className="admin-navbar">
      {/* LEFT */}
      <div className="admin-nav-left">
        <h3>Admin Panel</h3>
      </div>

      {/* RIGHT */}
      <div className="admin-nav-right">
        <Link
          to="/admin/dashboard"
          className={location.pathname.includes("dashboard") ? "active" : ""}
        >
          Dashboard
        </Link>

        <Link
          to="/admin/reservations"
          className={location.pathname.includes("reservations") ? "active" : ""}
        >
          Reservations
        </Link>

        <Link
          to="/admin/notifications"
          className={location.pathname.includes("notifications") ? "active" : ""}
        >
          Notifications
        </Link>

        {/* PROFILE */}
        <div className="profile-box" onClick={() => setOpen(!open)}>
          <div className="avatar">A</div>
          <span className="caret">▾</span>

          {open && (
            <div className="dropdown">
              <Link to="/admin/dashboard">Dashboard</Link>
              <Link to="/admin/notifications">Notifications</Link>
              <button onClick={logout}>Logout</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminNavbar;
