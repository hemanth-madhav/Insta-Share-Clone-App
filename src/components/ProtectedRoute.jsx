import { Navigate } from 'react-router-dom';
import { getJwtToken } from '../utils/auth';

export default function ProtectedRoute({ children }) {
  const token = getJwtToken();
  if (token === undefined) {
    return <Navigate to="/login" replace />;
  }
  return <>{children}</>;
}
