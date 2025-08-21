import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchDashboardStats } from '../../store/slices/userSlice';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import Button from '../../components/common/Button';

const AdminDashboard = () => {
  const dispatch = useDispatch();
  const { dashboardStats, loading, error } = useSelector((state) => state.users);

  useEffect(() => {
    dispatch(fetchDashboardStats());
  }, [dispatch]);

  if (loading && !dashboardStats) {
    return (
      <div className="flex justify-center items-center h-64">
        <LoadingSpinner size="large" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-md">
        Failed to load dashboard statistics: {error.message || error}
      </div>
    );
  }

  const stats = dashboardStats || {};

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-lg shadow p-6">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">
          System Administrator Dashboard
        </h1>
        <p className="text-gray-600">
          Welcome to the admin control panel. Here's an overview of your system.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Users Stats */}
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center">
            <div className="text-4xl text-blue-500 mr-4">👥</div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900">Total Users</h3>
              <p className="text-3xl font-bold text-gray-900">
                {stats.totalUsers || 0}
              </p>
              <div className="text-sm text-gray-600 mt-2">
                <div>Normal Users: {stats.userBreakdown?.normalUsers || 0}</div>
                <div>Store Owners: {stats.userBreakdown?.storeOwners || 0}</div>
                <div>Admins: {stats.userBreakdown?.adminUsers || 0}</div>
              </div>
            </div>
          </div>
        </div>

        {/* Stores Stats */}
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center">
            <div className="text-4xl text-green-500 mr-4">🏪</div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900">Total Stores</h3>
              <p className="text-3xl font-bold text-gray-900">
                {stats.totalStores || 0}
              </p>
              <div className="text-sm text-gray-600 mt-2">
                <div>Avg Rating: {stats.storeStats?.averageRating?.toFixed(1) || '0.0'}</div>
                <div>Rated Stores: {stats.storeStats?.ratedStores || 0}</div>
              </div>
            </div>
          </div>
        </div>

        {/* Ratings Stats */}
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center">
            <div className="text-4xl text-yellow-500 mr-4">⭐</div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900">Total Ratings</h3>
              <p className="text-3xl font-bold text-gray-900">
                {stats.totalRatings || 0}
              </p>
              <div className="text-sm text-gray-600 mt-2">
                <div>Avg Rating: {stats.ratingBreakdown?.averageRating?.toFixed(1) || '0.0'}</div>
                <div>5★: {stats.ratingBreakdown?.fiveStar || 0}</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-lg shadow p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
        <div className="flex flex-wrap gap-4">
          <Button variant="primary">
            Add New Store
          </Button>
          <Button variant="secondary">
            Add New User
          </Button>
          <Button variant="outline">
            View Reports
          </Button>
        </div>
      </div>

      {/* Rating Distribution */}
      {stats.ratingBreakdown && stats.totalRatings > 0 && (
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Rating Distribution</h3>
          <div className="space-y-3">
            {[5, 4, 3, 2, 1].map(rating => {
              const ratingKey = ['', 'oneStar', 'twoStar', 'threeStar', 'fourStar', 'fiveStar'][rating];
              const count = stats.ratingBreakdown[ratingKey] || 0;
              const percentage = stats.totalRatings ? (count / stats.totalRatings * 100).toFixed(1) : 0;
              
              return (
                <div key={rating} className="flex items-center">
                  <span className="w-12 text-sm font-medium">{rating}⭐</span>
                  <div className="flex-1 bg-gray-200 rounded-full h-4 mx-4">
                    <div 
                      className="bg-yellow-400 h-4 rounded-full transition-all duration-300"
                      style={{ width: `${percentage}%` }}
                    ></div>
                  </div>
                  <span className="w-20 text-sm text-gray-600 text-right">
                    {count} ({percentage}%)
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
