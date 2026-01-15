import { Navigate } from 'react-router-dom';

const ProtectedRoute = ({ children, allowedRoles = [] }) => {
  const user = localStorage.getItem('user');
  
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  const userData = JSON.parse(user);
  
  if (allowedRoles.length > 0 && !allowedRoles.includes(userData.role)) {
    // Redirect to appropriate dashboard based on role
    const redirectPath = userData.role === 'farmer' ? '/farmer-dashboard' : '/buyer-dashboard';
    return <Navigate to={redirectPath} replace />;
  }

  return children;
};

export default ProtectedRoute;
