import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./AdminDashboard.css";
import AdminNavbar from "../../components/AdminNavbar";

const AdminDashboard = () => {
  const [stats, setStats] = useState({
    messages: 0,
    reservations: 0,
    orders: 0,
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const logout = () => {
    localStorage.removeItem("adminToken");
    window.location.href = "/admin/login";
  };

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const msgRes = await fetch("http://localhost:5000/api/contact");
        const messages = await msgRes.json();

        const resRes = await fetch("http://localhost:5000/api/reservations");
        const reservations = await resRes.json();

        const orderRes = await fetch("http://localhost:5000/api/orders");
        const orders = await orderRes.json();

        setStats({
          messages: messages.length || 0,
          reservations: reservations.length || 0,
          orders: orders.length || 0,
        });
      } catch (err) {
        setError("Failed to load dashboard stats");
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  return (
    <div className="admin-dashboard">
      <AdminNavbar />

      <div className="dashboard-header">
        <h2>Admin Dashboard</h2>
      </div>

      {error && <p className="error-msg">{error}</p>}

      {loading ? (
        <p className="loading-text">Loading dashboard...</p>
      ) : (
        <div className="dashboard-cards">

          <div className="dashboard-card reservation-card">
            <h3>Reservations</h3>
            <p className="count">{stats.reservations}</p>
            <Link to="/admin/reservations" className="card-btn">
              Manage
            </Link>
          </div>

          <div className="dashboard-card message-card">
            <h3>Messages</h3>
            <p className="count">{stats.messages}</p>
            <Link to="/admin/messages" className="card-btn">
              View
            </Link>
          </div>

          <div className="dashboard-card order-card">
            <h3>Orders</h3>
            <p className="count">{stats.orders}</p>
            <Link to="/admin/orders" className="card-btn">
              Manage
            </Link>
          </div>

        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
