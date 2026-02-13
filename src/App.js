// import { BrowserRouter, Routes, Route } from "react-router-dom";
// import Login from "./Login";
// import PatientDashboard from "./PatientDashboard";
// import DoctorDashboard from "./DoctorDashboard";
// import AdminDashboard from "./AdminDashboard";

// function App() {
//   return (
//     <BrowserRouter>
//       <Routes>
//         <Route path="/" element={<Login />} />
//         <Route path="/patient" element={<PatientDashboard />} />
//         <Route path="/doctor" element={<DoctorDashboard />} />
//         <Route path="/admin" element={<AdminDashboard />} />
//       </Routes>
//     </BrowserRouter>
//   );
// }
// export default App;
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./Login";
import PatientDashboard from "./dashboards/PatientDashboard";
import DoctorDashboard from "./dashboards/DoctorDashboard";
import AdminDashboard from "./dashboards/AdminDashboard";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/patient" element={<PatientDashboard />} />
        <Route path="/doctor" element={<DoctorDashboard />} />
        <Route path="/admin" element={<AdminDashboard />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
