import React from "react";

function AdminDashboard() {
  return (
    <div className="page">
      <h1>Admin Dashboard</h1>

      <h2>User Management</h2>
      <p>✔ Patients: 120</p>
      <p>✔ Doctors: 25</p>

      <button>Add Doctor</button>
      <button>Remove User</button>

      <h2>System Status</h2>
      <p>All services running normally</p>
    </div>
  );
}

export default AdminDashboard;
