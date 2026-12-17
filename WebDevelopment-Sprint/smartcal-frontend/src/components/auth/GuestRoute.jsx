import { Navigate } from "react-router-dom";
import Container from "../layout/container";
import { useAuth } from "../../context/AuthContext";

// For pages meant for visitors (landing, login, register). Logged-in users go to their pantry.
export default function GuestRoute({ children }) {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <Container className="py-24 text-center text-slate-600">Loading...</Container>
    );
  }
  if (user) return <Navigate to="/dashboard" replace />;
  return children;
}
