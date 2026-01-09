import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const LandingPage = () => {
  const { isAuthenticated, user } = useAuth();

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-purple-50 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl w-full">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-gray-900 mb-4">
            Welcome to EdTech Platform
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            Discover and manage courses with ease
          </p>
        </div>

        <div className="bg-white rounded-lg shadow-xl p-8">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 mb-2">
              Get Started
            </h2>
            <p className="text-gray-600">
              Sign in to your account or create a new one to continue
            </p>
          </div>

          {isAuthenticated ? (
            <div className="text-center">
              <p className="text-gray-600 mb-6">
                Welcome back, {user?.name || user?.email}!
              </p>
              <div className="flex justify-center gap-4">
                {user?.userType === 'PROVIDER' ? (
                  <Link
                    to="/dashboard"
                    className="px-6 py-3 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors"
                  >
                    Go to Dashboard
                  </Link>
                ) : (
                  <Link
                    to="/courses/search"
                    className="px-6 py-3 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors"
                  >
                    Search Courses
                  </Link>
                )}
              </div>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 gap-6">
              {/* Sign In Card */}
              <div className="border-2 border-gray-200 rounded-lg p-6 hover:border-indigo-500 transition-colors">
                <div className="text-center">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    Already have an account?
                  </h3>
                  <p className="text-gray-600 mb-6">
                    Sign in to access your courses and dashboard
                  </p>
                  <Link
                    to="/login"
                    className="inline-block w-full px-6 py-3 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors"
                  >
                    Sign In
                  </Link>
                </div>
              </div>

              {/* Sign Up Card */}
              <div className="border-2 border-gray-200 rounded-lg p-6 hover:border-indigo-500 transition-colors">
                <div className="text-center">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    New to the platform?
                  </h3>
                  <p className="text-gray-600 mb-6">
                    Create an account to start your learning journey
                  </p>
                  <Link
                    to="/signup"
                    className="inline-block w-full px-6 py-3 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors"
                  >
                    Sign Up
                  </Link>
                </div>
              </div>
            </div>
          )}

          <div className="mt-8 text-center">
            <p className="text-sm text-gray-500">
              By continuing, you agree to our Terms of Service and Privacy Policy
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LandingPage;

