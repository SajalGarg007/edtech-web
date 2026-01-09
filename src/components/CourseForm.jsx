import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import apiService from '../services/api';

const CourseForm = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const isEditMode = !!id;
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(isEditMode);
  const [error, setError] = useState('');

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm({
    defaultValues: {
      isFree: false,
    },
  });

  const mode = watch('mode');
  const isFree = watch('isFree');

  // Fetch course data if in edit mode
  useEffect(() => {
    if (isEditMode) {
      const fetchCourse = async () => {
        setFetching(true);
        try {
          const response = await apiService.courses.getById(id);
          const course = response.data;
          
          // Set form values
          setValue('title', course.title || '');
          setValue('description', course.description || '');
          setValue('category', course.category || '');
          setValue('mode', course.mode || '');
          setValue('address', course.address || '');
          setValue('pinCode', course.pinCode || '');
          setValue('startDate', course.startDate || '');
          setValue('endDate', course.endDate || '');
          setValue('scheduleInfo', course.scheduleInfo || '');
          setValue('priceAmount', course.priceAmount || '');
          setValue('isFree', course.isFree || false);
          setValue('capacity', course.capacity || '');
        } catch (err) {
          setError('Failed to load course: ' + (err.response?.data?.message || err.message));
        } finally {
          setFetching(false);
        }
      };
      fetchCourse();
    }
  }, [id, isEditMode, setValue]);

  const onSubmit = async (data) => {
    setError('');
    setLoading(true);

    try {
      // Prepare data for API
      const courseData = {
        title: data.title,
        description: data.description || null,
        category: data.category,
        mode: data.mode,
        address: data.mode === 'IN_PERSON' ? data.address : null,
        pinCode: data.mode === 'IN_PERSON' ? data.pinCode : null,
        startDate: data.startDate,
        endDate: data.endDate || null,
        scheduleInfo: data.scheduleInfo || null,
        priceAmount: data.isFree ? null : (data.priceAmount ? parseFloat(data.priceAmount) : null),
        isFree: data.isFree || false,
        capacity: data.capacity ? parseInt(data.capacity) : null,
      };

      if (isEditMode) {
        await apiService.courses.update(id, courseData);
      } else {
        await apiService.courses.create(courseData);
      }

      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to save course. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  // Course categories - adjust based on your backend enum
  const categories = [
    'YOGA',
    'CODING',
    'MUSIC',
    'FITNESS',
    'LANGUAGE',
    'BUSINESS',
    'ART',
    'COOKING',
    'PHOTOGRAPHY',
    'WRITING',
    'DESIGN',
    'OTHER',
  ];

  if (fetching) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600"></div>
          <p className="mt-2 text-gray-600">Loading course...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white shadow rounded-lg p-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            {isEditMode ? 'Edit Course' : 'Create New Course'}
          </h2>

          {error && (
            <div className="mb-6 rounded-md bg-red-50 p-4">
              <div className="text-sm text-red-800">{error}</div>
            </div>
          )}

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            {/* Title */}
            <div>
              <label htmlFor="title" className="block text-sm font-medium text-gray-700">
                Title <span className="text-red-500">*</span>
              </label>
              <input
                {...register('title', {
                  required: 'Title is required',
                  maxLength: {
                    value: 200,
                    message: 'Title must not exceed 200 characters',
                  },
                })}
                type="text"
                className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                placeholder="Enter course title"
              />
              {errors.title && (
                <p className="mt-1 text-sm text-red-600">{errors.title.message}</p>
              )}
            </div>

            {/* Description */}
            <div>
              <label htmlFor="description" className="block text-sm font-medium text-gray-700">
                Description
              </label>
              <textarea
                {...register('description')}
                rows={4}
                className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                placeholder="Enter course description"
              />
            </div>

            {/* Category */}
            <div>
              <label htmlFor="category" className="block text-sm font-medium text-gray-700">
                Category <span className="text-red-500">*</span>
              </label>
              <select
                {...register('category', {
                  required: 'Category is required',
                })}
                className="mt-1 block w-full px-3 py-2 border border-gray-300 bg-white rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
              >
                <option value="">Select a category</option>
                {categories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
              {errors.category && (
                <p className="mt-1 text-sm text-red-600">{errors.category.message}</p>
              )}
            </div>

            {/* Mode */}
            <div>
              <label htmlFor="mode" className="block text-sm font-medium text-gray-700">
                Mode <span className="text-red-500">*</span>
              </label>
              <select
                {...register('mode', {
                  required: 'Mode is required',
                })}
                className="mt-1 block w-full px-3 py-2 border border-gray-300 bg-white rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
              >
                <option value="">Select mode</option>
                <option value="ONLINE">Online</option>
                <option value="IN_PERSON">In-Person</option>
              </select>
              {errors.mode && (
                <p className="mt-1 text-sm text-red-600">{errors.mode.message}</p>
              )}
            </div>

            {/* Address and PinCode - Only for IN_PERSON */}
            {mode === 'IN_PERSON' && (
              <>
                <div>
                  <label htmlFor="address" className="block text-sm font-medium text-gray-700">
                    Address <span className="text-red-500">*</span>
                  </label>
                  <input
                    {...register('address', {
                      required: mode === 'IN_PERSON' ? 'Address is required for in-person courses' : false,
                    })}
                    type="text"
                    className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                    placeholder="Enter course address"
                  />
                  {errors.address && (
                    <p className="mt-1 text-sm text-red-600">{errors.address.message}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="pinCode" className="block text-sm font-medium text-gray-700">
                    PIN Code <span className="text-red-500">*</span>
                  </label>
                  <input
                    {...register('pinCode', {
                      required: mode === 'IN_PERSON' ? 'PIN code is required for in-person courses' : false,
                    })}
                    type="text"
                    className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                    placeholder="Enter PIN code"
                  />
                  {errors.pinCode && (
                    <p className="mt-1 text-sm text-red-600">{errors.pinCode.message}</p>
                  )}
                </div>
              </>
            )}

            {/* Start Date */}
            <div>
              <label htmlFor="startDate" className="block text-sm font-medium text-gray-700">
                Start Date <span className="text-red-500">*</span>
              </label>
              <input
                {...register('startDate', {
                  required: 'Start date is required',
                })}
                type="date"
                className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
              />
              {errors.startDate && (
                <p className="mt-1 text-sm text-red-600">{errors.startDate.message}</p>
              )}
            </div>

            {/* End Date */}
            <div>
              <label htmlFor="endDate" className="block text-sm font-medium text-gray-700">
                End Date
              </label>
              <input
                {...register('endDate')}
                type="date"
                className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
              />
            </div>

            {/* Schedule Info */}
            <div>
              <label htmlFor="scheduleInfo" className="block text-sm font-medium text-gray-700">
                Schedule Info (max 100 characters)
              </label>
              <input
                {...register('scheduleInfo', {
                  maxLength: {
                    value: 100,
                    message: 'Schedule info must not exceed 100 characters',
                  },
                })}
                type="text"
                className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                placeholder="e.g., Mon-Fri 6-7pm"
              />
              {errors.scheduleInfo && (
                <p className="mt-1 text-sm text-red-600">{errors.scheduleInfo.message}</p>
              )}
            </div>

            {/* Is Free */}
            <div className="flex items-center">
              <input
                {...register('isFree')}
                type="checkbox"
                id="isFree"
                className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300 rounded"
              />
              <label htmlFor="isFree" className="ml-2 block text-sm text-gray-700">
                This course is free
              </label>
            </div>

            {/* Price Amount - Only if not free */}
            {!isFree && (
              <div>
                <label htmlFor="priceAmount" className="block text-sm font-medium text-gray-700">
                  Price Amount (₹) <span className="text-red-500">*</span>
                </label>
                <input
                  {...register('priceAmount', {
                    required: !isFree ? 'Price is required for paid courses' : false,
                    min: {
                      value: 0,
                      message: 'Price must be non-negative',
                    },
                  })}
                  type="number"
                  step="0.01"
                  min="0"
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                  placeholder="Enter price"
                />
                {errors.priceAmount && (
                  <p className="mt-1 text-sm text-red-600">{errors.priceAmount.message}</p>
                )}
              </div>
            )}

            {/* Capacity */}
            <div>
              <label htmlFor="capacity" className="block text-sm font-medium text-gray-700">
                Capacity
              </label>
              <input
                {...register('capacity', {
                  min: {
                    value: 1,
                    message: 'Capacity must be at least 1',
                  },
                })}
                type="number"
                min="1"
                className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                placeholder="Enter capacity"
              />
              {errors.capacity && (
                <p className="mt-1 text-sm text-red-600">{errors.capacity.message}</p>
              )}
            </div>

            {/* Form Actions */}
            <div className="flex justify-end space-x-3 pt-4 border-t">
              <button
                type="button"
                onClick={() => navigate('/dashboard')}
                className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={loading}
                className="px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 disabled:opacity-50"
              >
                {loading ? 'Saving...' : isEditMode ? 'Update Course' : 'Create Course'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default CourseForm;

