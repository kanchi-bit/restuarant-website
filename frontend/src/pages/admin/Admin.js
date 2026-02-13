import React, { useEffect, useState } from "react";
import "./Admin.css";

const Admin = () => {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);

  const [replyData, setReplyData] = useState({
    email: "",
    message: "",
  });

  const [showReplyBox, setShowReplyBox] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("adminToken");

    if (!token) {
      window.location.href = "/admin-login";
    }
  }, []);

  useEffect(() => {
    const fetchMessages = async () => {
      try {
        const res = await fetch("http://localhost:5000/api/contact");
        const data = await res.json();
        setMessages(data);
        setLoading(false);
      } catch (error) {
        setLoading(false);
      }
    };

    fetchMessages();
  }, []);

  const deleteMessage = async (id) => {
    if (!window.confirm("Delete this message?")) return;

    await fetch(`http://localhost:5000/api/contact/${id}`, {
      method: "DELETE",
    });

    setMessages(messages.filter((m) => m._id !== id));
  };

  const openReply = (email) => {
    setReplyData({ email, message: "" });
    setShowReplyBox(true);
  };

  const sendReply = async () => {
    const res = await fetch("http://localhost:5000/api/contact/reply", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(replyData),
    });

    if (res.ok) {
      alert("Reply sent successfully!");
      setShowReplyBox(false);
    } else {
      alert("Failed to send reply");
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("adminToken");
    window.location.href = "/admin-login";
  };

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <h1>Admin Dashboard</h1>
        <button className="logout-btn" onClick={handleLogout}>
          Logout
        </button>
      </div>

      <h2>Contact Messages</h2>

      {loading ? (
        <p>Loading messages...</p>
      ) : (
        <div className="message-grid">
          {messages.map((msg) => (
            <div key={msg._id} className="message-card">
              <h3>{msg.name}</h3>
              <p className="email">{msg.email}</p>
              <p className="text">{msg.message}</p>

              <div className="card-actions">
                <button
                  className="reply-btn"
                  onClick={() => openReply(msg.email)}
                >
                  Reply
                </button>

                <button
                  className="delete-btn"
                  onClick={() => deleteMessage(msg._id)}
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {showReplyBox && (
        <div className="reply-popup">
          <h3>Reply to: {replyData.email}</h3>

          <textarea
            rows="5"
            placeholder="Type your reply..."
            value={replyData.message}
            onChange={(e) =>
              setReplyData({ ...replyData, message: e.target.value })
            }
          ></textarea>

          <button className="send-btn" onClick={sendReply}>
            Send Reply
          </button>

          <button
            className="cancel-btn"
            onClick={() => setShowReplyBox(false)}
          >
            Cancel
          </button>
        </div>
      )}
    </div>
  );
};

export default Admin;
