import { Navigate } from "react-router-dom";
import Container from "../layout/container";
import { useAuth } from "../../context/AuthContext";

// Only lets logged-in users through; everyone else goes to the login page.
export default function ProtectedRoute({ children }) {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <Container className="py-24 text-center text-slate-600">Loading...</Container>
    );
  }
  if (!user) return <Navigate to="/login" replace />;
  return children;
}
