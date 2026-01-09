import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const ProtectedRoute = ({ children, requireProvider = false, requireLearner = false }) => {
  const { isAuthenticated, user, loading } = useAuth();

  // Show loading state while checking authentication
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600"></div>
          <p className="mt-2 text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  // Redirect to login if not authenticated
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  // Check if provider access is required
  if (requireProvider && user?.userType !== 'PROVIDER') {
    // Redirect to appropriate page based on user type
    if (user?.userType === 'LEARNER') {
      return <Navigate to="/courses/search" replace />;
    }
    return <Navigate to="/" replace />;
  }

  // Check if learner access is required
  if (requireLearner && user?.userType !== 'LEARNER') {
    // Redirect to appropriate page based on user type
    if (user?.userType === 'PROVIDER') {
      return <Navigate to="/dashboard" replace />;
    }
    return <Navigate to="/" replace />;
  }

  return children;
};

export default ProtectedRoute;

