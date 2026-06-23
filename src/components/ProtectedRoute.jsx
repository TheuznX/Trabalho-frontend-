import { Navigate } from 'react-router-dom';

export default function ProtectedRoute({ children, isLogged }) {
  return isLogged ? children : <Navigate to="/login" replace />;
}