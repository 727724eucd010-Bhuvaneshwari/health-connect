import { Navigate } from "react-router-dom";

function ProtectedRoute({ role, children }) {
  return localStorage.getItem("role") === role
    ? children
    : <Navigate to="/" />;
}

export default ProtectedRoute;
