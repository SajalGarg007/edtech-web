import { useNavigate } from 'react-router-dom';
import { format } from 'date-fns';

const CourseCard = ({ course }) => {
  const navigate = useNavigate();

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    try {
      return format(new Date(dateString), 'MMM dd, yyyy');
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

  const courseId = course.id ? String(course.id) : null;

  if (!courseId) {
    return null;
  }

  const handleClick = () => {
    navigate(`/courses/${courseId}`, { state: { course } });
  };

  return (
    <div
      onClick={handleClick}
      className="bg-white rounded-lg shadow-md p-6 border border-gray-200 hover:shadow-lg transition-shadow cursor-pointer"
    >
      <div className="flex justify-between items-start mb-4">
        <div className="flex-1">
          <h3 className="text-xl font-semibold text-gray-900 mb-2">{course.title}</h3>
          <span
            className={`inline-block px-2 py-1 text-xs font-semibold rounded ${getCategoryColor(
              course.category
            )}`}
          >
            {course.category}
          </span>
        </div>
        <div className="flex flex-col gap-2">
          {course.isFree && (
            <span className="px-2 py-1 text-xs font-semibold rounded bg-green-100 text-green-800">
              Free
            </span>
          )}
          <span
            className={`px-2 py-1 text-xs font-semibold rounded ${
              course.mode === 'ONLINE'
                ? 'bg-blue-100 text-blue-800'
                : 'bg-orange-100 text-orange-800'
            }`}
          >
            {course.mode === 'ONLINE' ? 'Online' : 'In-Person'}
          </span>
        </div>
      </div>

      {course.description && (
        <p className="text-gray-600 text-sm mb-4 line-clamp-2">{course.description}</p>
      )}

      <div className="space-y-2 mb-4 text-sm text-gray-600">
        <div className="flex items-center">
          <span className="font-medium">Start Date:</span>
          <span className="ml-2">{formatDate(course.startDate)}</span>
        </div>
        {course.endDate && (
          <div className="flex items-center">
            <span className="font-medium">End Date:</span>
            <span className="ml-2">{formatDate(course.endDate)}</span>
          </div>
        )}
        {course.mode === 'IN_PERSON' && course.address && (
          <div className="flex items-center">
            <span className="font-medium">Location:</span>
            <span className="ml-2">
              {course.address}, {course.pinCode}
            </span>
          </div>
        )}
        <div className="flex items-center">
          <span className="font-medium">Price:</span>
          <span className="ml-2">
            {course.isFree ? (
              <span className="text-green-600 font-semibold">Free</span>
            ) : (
              `₹${course.priceAmount || 0}`
            )}
          </span>
        </div>
        {course.scheduleInfo && (
          <div className="flex items-center">
            <span className="font-medium">Schedule:</span>
            <span className="ml-2">{course.scheduleInfo}</span>
          </div>
        )}
      </div>

      <div className="pt-4 border-t">
        <button className="w-full px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 transition-colors">
          View Details
        </button>
      </div>
    </div>
  );
};

export default CourseCard;

