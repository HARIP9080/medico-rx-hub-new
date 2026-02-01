import { Navigate, useLocation } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { RootState } from '@/store';

interface ProtectedRouteProps {
  children: React.ReactNode;
  requiredRole?: 'user' | 'admin';
}

const ProtectedRoute = ({ children, requiredRole }: ProtectedRouteProps) => {
  const authState = useSelector((state: RootState) => state.auth);
  const { user, token } = authState;
  const location = useLocation();

  console.log('ProtectedRoute check:', {
    user,
    token,
    requiredRole,
    userRole: user?.role,
    hasToken: !!token,
    hasUser: !!user
  });

  // If no token, redirect to login
  if (!token) {
    console.log('No token found, redirecting to login');
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  // If no user data, redirect to login
  if (!user) {
    console.log('No user data found, redirecting to login');
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  // If role is required and user doesn't have the required role, redirect to unauthorized
  if (requiredRole && user.role !== requiredRole) {
    console.log(`User role ${user.role} doesn't match required role ${requiredRole}, redirecting to unauthorized`);
    return <Navigate to="/unauthorized" replace />;
  }

  // If user role is not set (shouldn't happen with our fixes, but just in case)
  if (!user.role) {
    console.log('User role not set, defaulting to user access');
    // For non-admin routes, allow access. For admin routes, redirect to unauthorized
    if (requiredRole === 'admin') {
      return <Navigate to="/unauthorized" replace />;
    }
  }

  return <>{children}</>;
};

export default ProtectedRoute;