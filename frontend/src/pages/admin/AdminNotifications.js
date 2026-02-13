import React, { useEffect, useState } from "react";
import "./Admin.css";
import AdminNavbar from "../../components/AdminNavbar";

const AdminNotifications = () => {
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    fetchNotifications();
  }, []);

  const fetchNotifications = async () => {
    const res = await fetch("http://localhost:5000/api/notifications");
    const data = await res.json();
    setNotifications(data);
  };

  const markRead = async (id) => {
    await fetch(`http://localhost:5000/api/notifications/${id}/read`, {
      method: "PUT"
    });

    fetchNotifications();
  };

  const deleteNoti = async (id) => {
    await fetch(`http://localhost:5000/api/notifications/${id}`, {
      method: "DELETE"
    });

    fetchNotifications();
  };

  return (
    <div className="admin-reservations">
      <AdminNavbar />
      <h2>Admin Notifications</h2>

      {notifications.length === 0 && (
        <p>No notifications</p>
      )}

      {notifications.map((n) => (
        <div
          key={n._id}
          className={`noti-box ${n.read ? "read" : "unread"}`}
        >
          <p>{n.message}</p>

          <small>
            {new Date(n.createdAt).toLocaleString()}
          </small>

          <div className="noti-actions">
            {!n.read && (
              <button onClick={() => markRead(n._id)}>
                Mark Read
              </button>
            )}

            <button onClick={() => deleteNoti(n._id)}>
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default AdminNotifications;
