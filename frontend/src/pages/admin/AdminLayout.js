import React from "react";
import "./Admin.css";

const AdminLayout = ({ title, children }) => {
  return (
    <div className="admin-layout">
      <h1 className="admin-title">{title}</h1>
      <div className="admin-content">{children}</div>
    </div>
  );
};

export default AdminLayout;
