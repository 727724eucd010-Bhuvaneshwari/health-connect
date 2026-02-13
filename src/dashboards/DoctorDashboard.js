import React from "react";

function DoctorDashboard() {
  return (
    <div className="page">
      <h1>Doctor Dashboard</h1>

      <h2>Appointments</h2>
      <p>Patient: John Doe – 10:00 AM</p>
      <p>Patient: Anitha – 11:30 AM</p>

      <button>View Patient Records</button>

      <h2>Prescriptions</h2>
      <button>Add New Prescription</button>
    </div>
  );
}

export default DoctorDashboard;
