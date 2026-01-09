import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { useAuth } from '../context/AuthContext';
import apiService from '../services/api';
import CourseCard from '../components/CourseCard';

const SearchPage = () => {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [currentPage, setCurrentPage] = useState(0);
  const [pageSize] = useState(10);

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm({
    defaultValues: {
      pinCode: '',
      category: '',
      mode: '',
      isFree: '',
      startFrom: '',
      startTo: '',
    },
  });

  const pinCode = watch('pinCode');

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

  const performSearch = async (page = 0, formData = null) => {
    const searchData = formData || watch();

    setLoading(true);
    setError('');
    setCurrentPage(page);

    try {
      const params = {
        page,
        size: pageSize,
        sortBy: 'startDate',
        sortDir: 'ASC',
      };

      // Add PIN code only if provided
      if (searchData.pinCode && searchData.pinCode.trim() !== '') {
        params.pinCode = searchData.pinCode.trim();
      }

      // Add optional filters
      if (searchData.category) {
        params.category = searchData.category;
      }
      if (searchData.mode) {
        params.mode = searchData.mode;
      }
      if (searchData.isFree !== '') {
        params.isFree = searchData.isFree === 'true';
      }
      if (searchData.startFrom) {
        params.startFrom = searchData.startFrom;
      }
      if (searchData.startTo) {
        params.startTo = searchData.startTo;
      }

      const response = await apiService.courses.search(params);
      const responseData = response.data;
      
      // Handle both array response and paginated response
      let normalizedResults;
      if (Array.isArray(responseData)) {
        // If response is a plain array, convert to paginated format
        normalizedResults = {
          content: responseData,
          totalElements: responseData.length,
          totalPages: 1,
          number: 0,
          size: responseData.length,
          first: true,
          last: true,
        };
      } else {
        // If response is already paginated, use it as is
        normalizedResults = responseData;
      }
      
      setResults(normalizedResults);
    } catch (err) {
      setError('Failed to search courses: ' + (err.response?.data?.message || err.message));
      setResults(null);
    } finally {
      setLoading(false);
    }
  };

  const onSubmit = (data) => {
    performSearch(0, data);
  };

  const handlePageChange = (newPage) => {
    if (newPage >= 0 && newPage < results.totalPages) {
      performSearch(newPage);
    }
  };

  const clearFilters = () => {
    setValue('category', '');
    setValue('mode', '');
    setValue('isFree', '');
    setValue('startFrom', '');
    setValue('startTo', '');
    if (pinCode) {
      performSearch(0);
    }
  };

  const handleLogout = async () => {
    await logout();
    navigate('/login', { replace: true });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header with Logout */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Course Search</h1>
              {user && (
                <p className="text-sm text-gray-600 mt-1">
                  Welcome, {user.name || user.email}
                </p>
              )}
            </div>
            <button
              onClick={handleLogout}
              className="px-4 py-2 bg-gray-600 text-white rounded-md hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500"
            >
              Logout
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <form onSubmit={handleSubmit(onSubmit)} className="mb-8">
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-4">
              {/* PIN Code - Optional */}
              <div>
                <label htmlFor="pinCode" className="block text-sm font-medium text-gray-700 mb-1">
                  PIN Code
                </label>
                <input
                  {...register('pinCode', {
                    pattern: {
                      value: /^\d{1,6}$/,
                      message: 'PIN code must be 1-6 digits',
                    },
                  })}
                  type="text"
                  maxLength="6"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                  placeholder="Enter 1-6 digit PIN code (optional)"
                />
                {errors.pinCode && (
                  <p className="mt-1 text-sm text-red-600">{errors.pinCode.message}</p>
                )}
                <p className="mt-1 text-xs text-gray-500">
                  Leave empty to search all courses, or enter partial PIN code (1-6 digits) to find courses in nearby areas
                </p>
              </div>

              {/* Category */}
              <div>
                <label htmlFor="category" className="block text-sm font-medium text-gray-700 mb-1">
                  Category
                </label>
                <select
                  {...register('category')}
                  className="w-full px-3 py-2 border border-gray-300 bg-white rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                >
                  <option value="">All Categories</option>
                  {categories.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>

              {/* Mode */}
              <div>
                <label htmlFor="mode" className="block text-sm font-medium text-gray-700 mb-1">
                  Mode
                </label>
                <select
                  {...register('mode')}
                  className="w-full px-3 py-2 border border-gray-300 bg-white rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                >
                  <option value="">All Modes</option>
                  <option value="ONLINE">Online</option>
                  <option value="IN_PERSON">In-Person</option>
                </select>
              </div>

              {/* Price Filter */}
              <div>
                <label htmlFor="isFree" className="block text-sm font-medium text-gray-700 mb-1">
                  Price
                </label>
                <select
                  {...register('isFree')}
                  className="w-full px-3 py-2 border border-gray-300 bg-white rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                >
                  <option value="">All Prices</option>
                  <option value="true">Free</option>
                  <option value="false">Paid</option>
                </select>
              </div>

              {/* Start Date From */}
              <div>
                <label htmlFor="startFrom" className="block text-sm font-medium text-gray-700 mb-1">
                  Start Date From
                </label>
                <input
                  {...register('startFrom')}
                  type="date"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                />
              </div>

              {/* Start Date To */}
              <div>
                <label htmlFor="startTo" className="block text-sm font-medium text-gray-700 mb-1">
                  Start Date To
                </label>
                <input
                  {...register('startTo')}
                  type="date"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                />
              </div>
            </div>

            <div className="flex gap-3">
              <button
                type="submit"
                disabled={loading}
                className="px-6 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50"
              >
                {loading ? 'Searching...' : 'Search'}
              </button>
              <button
                type="button"
                onClick={clearFilters}
                className="px-6 py-2 bg-gray-200 text-gray-700 rounded-md hover:bg-gray-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500"
              >
                Clear Filters
              </button>
            </div>
          </div>
        </form>

        {error && (
          <div className="mb-6 rounded-md bg-red-50 p-4">
            <div className="text-sm text-red-800">{error}</div>
          </div>
        )}

        {/* Loading State */}
        {loading && (
          <div className="text-center py-12">
            <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600"></div>
            <p className="mt-2 text-gray-600">Searching courses...</p>
          </div>
        )}

        {/* Results */}
        {!loading && results && (
          <>
            <div className="mb-4">
              <p className="text-gray-600">
                Found {results.totalElements} course{results.totalElements !== 1 ? 's' : ''}
              </p>
            </div>

            {results.content && results.content.length > 0 ? (
              <>
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 mb-8">
                  {results.content.map((course) => (
                    <CourseCard key={course.id} course={course} />
                  ))}
                </div>

                {/* Pagination */}
                {results.totalPages > 1 && (
                  <div className="flex justify-center items-center gap-2">
                    <button
                      onClick={() => handlePageChange(currentPage - 1)}
                      disabled={currentPage === 0}
                      className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      Previous
                    </button>
                    <span className="text-gray-600">
                      Page {currentPage + 1} of {results.totalPages}
                    </span>
                    <button
                      onClick={() => handlePageChange(currentPage + 1)}
                      disabled={currentPage >= results.totalPages - 1}
                      className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      Next
                    </button>
                  </div>
                )}
              </>
            ) : (
              <div className="text-center py-12 bg-white rounded-lg shadow-md">
                <p className="text-gray-500 text-lg">No courses found. Try adjusting your filters.</p>
              </div>
            )}
          </>
        )}

        {/* Empty State - No search performed yet */}
        {!loading && !results && !error && (
          <div className="text-center py-12 bg-white rounded-lg shadow-md">
            <p className="text-gray-500 text-lg">Enter a PIN code and click Search to find courses.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default SearchPage;

