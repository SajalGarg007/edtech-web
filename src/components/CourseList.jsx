import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { format } from 'date-fns';
import apiService from '../services/api';

const CourseList = ({ courses, onUpdate }) => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState({});
  const [deleteConfirm, setDeleteConfirm] = useState(null);

  const handlePublish = async (courseId) => {
    if (!courseId) {
      alert('Course ID is missing. Cannot publish course.');
      return;
    }
    // Ensure courseId is a string
    const uuid = String(courseId);
    setLoading({ ...loading, [uuid]: 'publish' });
    try {
      await apiService.courses.publish(uuid);
      // Refresh the course list to get updated isPublished status
      if (onUpdate) {
        await onUpdate();
      }
    } catch (error) {
      alert('Failed to publish course: ' + (error.response?.data?.message || error.message));
    } finally {
      setLoading({ ...loading, [uuid]: null });
    }
  };

  const handleUnpublish = async (courseId) => {
    if (!courseId) {
      alert('Course ID is missing. Cannot unpublish course.');
      return;
    }
    // Ensure courseId is a string
    const uuid = String(courseId);
    setLoading({ ...loading, [uuid]: 'unpublish' });
    try {
      await apiService.courses.unpublish(uuid);
      // Refresh the course list to get updated isPublished status
      await onUpdate();
    } catch (error) {
      alert('Failed to unpublish course: ' + (error.response?.data?.message || error.message));
    } finally {
      setLoading({ ...loading, [uuid]: null });
    }
  };

  const handleDelete = async (courseId) => {
    if (!courseId) {
      alert('Course ID is missing. Cannot delete course.');
      return;
    }
    // Ensure courseId is a string
    const uuid = String(courseId);
    setLoading({ ...loading, [uuid]: 'delete' });
    try {
      await apiService.courses.delete(uuid);
      onUpdate();
      setDeleteConfirm(null);
    } catch (error) {
      alert('Failed to delete course: ' + (error.response?.data?.message || error.message));
    } finally {
      setLoading({ ...loading, [uuid]: null });
    }
  };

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

  if (!courses || courses.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500 text-lg">No courses found. Create your first course to get started!</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {deleteConfirm && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 max-w-md w-full mx-4">
            <h3 className="text-lg font-medium text-gray-900 mb-4">Confirm Delete</h3>
            <p className="text-gray-600 mb-6">
              Are you sure you want to delete "{deleteConfirm.title}"? This action cannot be undone.
            </p>
            <div className="flex justify-end space-x-3">
              <button
                onClick={() => setDeleteConfirm(null)}
                className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                onClick={() => handleDelete(deleteConfirm.id)}
                disabled={loading[deleteConfirm.id] === 'delete'}
                className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 disabled:opacity-50"
              >
                {loading[deleteConfirm.id] === 'delete' ? 'Deleting...' : 'Delete'}
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {courses.map((course) => {
          // Get UUID id from CourseDTO - ensure it's a string
          const courseId = course.id ? String(course.id) : null;
          
          // Safety check - ensure courseId exists
          if (!courseId) {
            return null;
          }
          
          return (
            <div
              key={courseId}
              className="bg-white rounded-lg shadow-md p-6 border border-gray-200 hover:shadow-lg transition-shadow"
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
              <span
                className={`px-2 py-1 text-xs font-semibold rounded ${
                  course.isPublished
                    ? 'bg-green-100 text-green-800'
                    : 'bg-gray-100 text-gray-800'
                }`}
              >
                {course.isPublished ? 'Published' : 'Draft'}
              </span>
            </div>

            {course.description && (
              <p className="text-gray-600 text-sm mb-4 line-clamp-2">{course.description}</p>
            )}

            <div className="space-y-2 mb-4 text-sm text-gray-600">
              <div className="flex items-center">
                <span className="font-medium">Mode:</span>
                <span className="ml-2">{course.mode === 'ONLINE' ? 'Online' : 'In-Person'}</span>
              </div>
              {course.mode === 'IN_PERSON' && course.address && (
                <div className="flex items-center">
                  <span className="font-medium">Location:</span>
                  <span className="ml-2">{course.address}, {course.pinCode}</span>
                </div>
              )}
              <div className="flex items-center">
                <span className="font-medium">Start:</span>
                <span className="ml-2">{formatDate(course.startDate)}</span>
              </div>
              {course.endDate && (
                <div className="flex items-center">
                  <span className="font-medium">End:</span>
                  <span className="ml-2">{formatDate(course.endDate)}</span>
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
            </div>

            <div className="flex flex-wrap gap-2 mt-4">
              <button
                onClick={() => navigate(`/courses/${courseId}/edit`)}
                className="flex-1 px-3 py-2 text-sm bg-indigo-600 text-white rounded-md hover:bg-indigo-700"
              >
                Edit
              </button>
              {course.isPublished ? (
                <button
                  onClick={() => handleUnpublish(courseId)}
                  disabled={loading[courseId] === 'unpublish'}
                  className="flex-1 px-3 py-2 text-sm bg-yellow-600 text-white rounded-md hover:bg-yellow-700 disabled:opacity-50"
                >
                  {loading[courseId] === 'unpublish' ? 'Unpublishing...' : 'Unpublish'}
                </button>
              ) : (
                <button
                  onClick={() => handlePublish(courseId)}
                  disabled={loading[courseId] === 'publish'}
                  className="flex-1 px-3 py-2 text-sm bg-green-600 text-white rounded-md hover:bg-green-700 disabled:opacity-50"
                >
                  {loading[courseId] === 'publish' ? 'Publishing...' : 'Publish'}
                </button>
              )}
              <button
                onClick={() => setDeleteConfirm({ id: courseId, title: course.title })}
                disabled={loading[courseId]}
                className="flex-1 px-3 py-2 text-sm bg-red-600 text-white rounded-md hover:bg-red-700 disabled:opacity-50"
              >
                Delete
              </button>
            </div>
          </div>
          );
        })}
      </div>
    </div>
  );
};

export default CourseList;

