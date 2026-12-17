import { Navigate } from "react-router-dom";
import Container from "../layout/container";
import { useAuth } from "../../context/AuthContext";

// Only lets admins through. Logged-out users go to login, other users to their pantry.
export default function AdminRoute({ children }) {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <Container className="py-24 text-center text-slate-600">Loading...</Container>
    );
  }
  if (!user) return <Navigate to="/login" replace />;
  if (user.role !== "admin") return <Navigate to="/dashboard" replace />;
  return children;
}
