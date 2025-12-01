import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import LoadingSpinner from '../components/ui/LoadingSpinner';

const ProtectedRoute = ({ children, requiredRoles = [] }) => {
  const { isAuthenticated, user, loading } = useAuth();
  const location = useLocation();


  console.log('ProtectedRoute 检查:', { 
    isAuthenticated, 
    user, 
    loading,
    path: location.pathname 
  });

  if (loading) {
    return <LoadingSpinner />;
  }

  if (!isAuthenticated) {
    console.log('用户未认证，重定向到登录页');
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  if (requiredRoles.length > 0 && user && !requiredRoles.includes(user.role)) {
    console.log('权限不足，重定向到首页');
    return <Navigate to="/" replace />;
  }

  return children;
};

export default ProtectedRoute;