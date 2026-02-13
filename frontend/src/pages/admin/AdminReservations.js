import React, { useEffect, useState } from "react";
import "./AdminReservations.css";


const AdminReservations = () => {
  const [reservations, setReservations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");


  useEffect(() => {
    fetchReservations();
  }, []);

  const fetchReservations = async () => {
    try {
      setLoading(true);
      setError("");

      const token = localStorage.getItem("adminToken");

      const res = await fetch("http://localhost:5000/api/reservations", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (!res.ok) {
        throw new Error("Unauthorized or server error");
      }

      const data = await res.json();
      setReservations(data);
    } catch (error) {
      setError("Failed to load reservations");
      console.error("Error fetching reservations", error);
    } finally {
      setLoading(false);
    }
  };

  const updateStatus = async (id, status) => {
  try {
    const res = await fetch(`http://localhost:5000/api/reservations/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ status }),
    });

    if (res.ok) {
      setReservations((prev) =>
        prev.map((item) =>
          item._id === id ? { ...item, status } : item
        )
      );
    } else {
      alert("Failed to update status");
    }
  } catch (error) {
    console.error("Error updating status", error);
  }
};


  const deleteReservation = async (id) => {
    if (!window.confirm("Delete this reservation?")) return;

    try {
      const token = localStorage.getItem("adminToken");

      await fetch(`http://localhost:5000/api/reservations/${id}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      fetchReservations();
    } catch (error) {
      alert("Failed to delete reservation");
    }
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString();
  };

 const filteredReservations = reservations.filter((r) => {
  const matchesSearch =
    r.name.toLowerCase().includes(search.toLowerCase()) ||
    r.email.toLowerCase().includes(search.toLowerCase());

  const matchesStatus =
    statusFilter === "all" || r.status === statusFilter;

  return matchesSearch && matchesStatus;
});


  return (
    <div className="admin-reservations">
      <h2 className="admin-title">Manage Reservations</h2>

    <div className="admin-filters">
  <input
    type="text"
    className="search-box"
    placeholder="Search by name or email..."
    value={search}
    onChange={(e) => setSearch(e.target.value)}
  />

  <select
    className="status-filter"
    value={statusFilter}
    onChange={(e) => setStatusFilter(e.target.value)}
  >
    <option value="all">All</option>
    <option value="pending">Pending</option>
    <option value="approved">Approved</option>
    <option value="rejected">Rejected</option>
  </select>
</div>


      {loading && <p className="admin-info">Loading reservations...</p>}

      {error && <p className="error-msg">{error}</p>}

      {!loading && filteredReservations.length === 0 && (
        <p className="admin-info">No reservations found</p>
      )}

      {!loading && filteredReservations.length > 0 && (
        <div className="table-wrapper">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Date</th>
                <th>Time</th>
                <th>Guests</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredReservations.map((r) => (
                <tr key={r._id}>
                  <td>{r.name}</td>
                  <td>{r.email}</td>
                  <td>{r.phone}</td>
                  <td>{formatDate(r.date)}</td>
                  <td>{r.time}</td>
                  <td>{r.guests}</td>

                  <td>
                    <span className={`status ${r.status || "pending"}`}>
                      {r.status || "pending"}
                    </span>
                  </td>

                  <td className="action-cell">
                    <button
                      className="approve-btn"
                      onClick={() => updateStatus(r._id, "approved")}
                    >
                      Approve
                    </button>

                    <button
                      className="reject-btn"
                      onClick={() => updateStatus(r._id, "rejected")}
                    >
                      Reject
                    </button>

                    <button
                      className="delete-btn"
                      onClick={() => deleteReservation(r._id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default AdminReservations;

