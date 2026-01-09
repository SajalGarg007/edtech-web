import { useState, useEffect } from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import { format } from 'date-fns';
import { useAuth } from '../context/AuthContext';

const CourseDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const { logout } = useAuth();
  const [course, setCourse] = useState(location.state?.course || null);
  const [loading, setLoading] = useState(!course);
  const [error, setError] = useState('');

  useEffect(() => {
    // Course data should be passed via navigation state from the search page
    // If not available, redirect back to search
    if (!course && id) {
      setError('Course details are not available. Please use the search page to find courses.');
      setLoading(false);
      // Redirect to search after a short delay
      setTimeout(() => {
        navigate('/courses/search');
      }, 2000);
    }
  }, [id, course, navigate]);

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    try {
      return format(new Date(dateString), 'MMMM dd, yyyy');
    } catch {
      return dateString;
    }
  };

  const getCategoryColor = (category) => {
    const colors = {
      YOGA: 'bg-purple-100 text-purple-800',
      CODING: 'bg-blue-100 text-blue-800',
      MUSIC: 'bg-pink-100 text-pink-800',
      FITNESS: 'bg-green-100 text-green-800',
      LANGUAGE: 'bg-yellow-100 text-yellow-800',
      BUSINESS: 'bg-indigo-100 text-indigo-800',
      ART: 'bg-red-100 text-red-800',
      COOKING: 'bg-orange-100 text-orange-800',
    };
    return colors[category] || 'bg-gray-100 text-gray-800';
  };

  const handleLogout = async () => {
    await logout();
    navigate('/login', { replace: true });
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600"></div>
          <p className="mt-2 text-gray-600">Loading course details...</p>
        </div>
      </div>
    );
  }

  if (error || !course) {
    return (
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="text-center">
              <p className="text-red-600 mb-4">{error || 'Course not found'}</p>
              <button
                onClick={() => navigate('/courses/search')}
                className="px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700"
              >
                Back to Search
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header with Logout */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <button
              onClick={() => navigate('/courses/search')}
              className="text-indigo-600 hover:text-indigo-800 flex items-center"
            >
              ← Back to Search
            </button>
            <button
              onClick={handleLogout}
              className="px-4 py-2 bg-gray-600 text-white rounded-md hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500"
            >
              Logout
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-lg shadow-md p-8">
          {/* Header */}
          <div className="mb-6">
            <div className="flex justify-between items-start mb-4">
              <div className="flex-1">
                <h1 className="text-3xl font-bold text-gray-900 mb-3">{course.title}</h1>
                <span
                  className={`inline-block px-3 py-1 text-sm font-semibold rounded ${getCategoryColor(
                    course.category
                  )}`}
                >
                  {course.category}
                </span>
              </div>
              <div className="flex flex-col gap-2">
                {course.isFree && (
                  <span className="px-3 py-1 text-sm font-semibold rounded bg-green-100 text-green-800">
                    Free
                  </span>
                )}
                <span
                  className={`px-3 py-1 text-sm font-semibold rounded ${
                    course.mode === 'ONLINE'
                      ? 'bg-blue-100 text-blue-800'
                      : 'bg-orange-100 text-orange-800'
                  }`}
                >
                  {course.mode === 'ONLINE' ? 'Online' : 'In-Person'}
                </span>
              </div>
            </div>
          </div>

          {/* Description */}
          {course.description && (
            <div className="mb-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-2">Description</h2>
              <p className="text-gray-600">{course.description}</p>
            </div>
          )}

          {/* Course Details Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            {/* Dates */}
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Schedule</h3>
              <div className="space-y-2 text-gray-600">
                <div>
                  <span className="font-medium">Start Date:</span>{' '}
                  <span>{formatDate(course.startDate)}</span>
                </div>
                {course.endDate && (
                  <div>
                    <span className="font-medium">End Date:</span>{' '}
                    <span>{formatDate(course.endDate)}</span>
                  </div>
                )}
                {course.scheduleInfo && (
                  <div>
                    <span className="font-medium">Schedule:</span>{' '}
                    <span>{course.scheduleInfo}</span>
                  </div>
                )}
              </div>
            </div>

            {/* Price & Capacity */}
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Pricing & Capacity</h3>
              <div className="space-y-2 text-gray-600">
                <div>
                  <span className="font-medium">Price:</span>{' '}
                  {course.isFree ? (
                    <span className="text-green-600 font-semibold">Free</span>
                  ) : (
                    <span>₹{course.priceAmount || 0}</span>
                  )}
                </div>
                {course.capacity && (
                  <div>
                    <span className="font-medium">Capacity:</span> <span>{course.capacity} students</span>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Location (for In-Person courses) */}
          {course.mode === 'IN_PERSON' && (course.address || course.pinCode) && (
            <div className="mb-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Location</h3>
              <div className="text-gray-600">
                {course.address && <p className="mb-1">{course.address}</p>}
                {course.pinCode && <p>PIN Code: {course.pinCode}</p>}
              </div>
            </div>
          )}

          {/* Action Buttons */}
          <div className="pt-6 border-t">
            <button
              onClick={() => navigate('/courses/search')}
              className="px-6 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700"
            >
              Search More Courses
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CourseDetailPage;

