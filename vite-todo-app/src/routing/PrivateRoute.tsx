import { Navigate } from "react-router-dom";
import { isAuthenticated } from "../features/auth/repository/auth-repo";

interface PrivateRouteProps {
  children: React.ReactElement;
}

export function PrivateRoute({ children }: PrivateRouteProps) {
  return isAuthenticated() ? children : <Navigate to="/login" replace />;
}
