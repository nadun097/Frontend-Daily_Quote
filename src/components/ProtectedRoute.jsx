import { useAuthContext } from "@asgardeo/auth-react";
import { Navigate } from "react-router-dom";

function ProtectedRoute({ children }) {
  const { state } = useAuthContext();

  if (state.isLoading) {
    return (
      <div className="spinner-wrap">
        <div className="spinner" />
      </div>
    );
  }

  if (!state.isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return children;
}

export default ProtectedRoute;
