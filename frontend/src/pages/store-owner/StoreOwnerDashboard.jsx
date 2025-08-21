import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchStoreOwnerDashboard } from '../../store/slices/userSlice';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import RatingStars from '../../components/common/RatingStars';

const StoreOwnerDashboard = () => {
  const dispatch = useDispatch();
  const { storeOwnerData, loading, error } = useSelector((state) => state.users);
  const { user } = useSelector((state) => state.auth);

  useEffect(() => {
    dispatch(fetchStoreOwnerDashboard());
  }, [dispatch]);

  if (loading && !storeOwnerData) {
    return (
      <div className="flex justify-center items-center h-64">
        <LoadingSpinner size="large" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-md">
        Failed to load store dashboard: {error.message || error}
      </div>
    );
  }

  const store = storeOwnerData?.store;
  const ratings = storeOwnerData?.ratings || [];

  const getRatingDistribution = () => {
    const distribution = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
    ratings.forEach(rating => {
      distribution[rating.rating] = (distribution[rating.rating] || 0) + 1;
    });
    return distribution;
  };

  const ratingDistribution = getRatingDistribution();

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-lg shadow p-6">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">
          Store Owner Dashboard
        </h1>
        <p className="text-gray-600">
          Welcome back, {user?.name}! Here's how your store is performing.
        </p>
      </div>

      {/* Store Overview */}
      {store && (
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Your Store</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-600 mb-2">
                {store.name}
              </div>
              <p className="text-sm text-gray-600">Store Name</p>
            </div>
            
            <div className="text-center">
              <div className="flex justify-center mb-2">
                <RatingStars rating={store.averageRating || 0} readonly />
              </div>
              <div className="text-2xl font-bold text-gray-900">
                {store.averageRating?.toFixed(1) || '0.0'}
              </div>
              <p className="text-sm text-gray-600">Average Rating</p>
            </div>
            
            <div className="text-center">
              <div className="text-3xl font-bold text-green-600 mb-2">
                {store.totalRatings || 0}
              </div>
              <p className="text-sm text-gray-600">Total Ratings</p>
            </div>
          </div>
        </div>
      )}

      {/* Rating Distribution */}
      {ratings.length > 0 && (
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Rating Distribution</h3>
          <div className="space-y-3">
            {[5, 4, 3, 2, 1].map(rating => {
              const count = ratingDistribution[rating] || 0;
              const percentage = ratings.length ? (count / ratings.length * 100).toFixed(1) : 0;
              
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

      {/* Recent Ratings */}
      <div className="bg-white rounded-lg shadow p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Customer Ratings</h3>
        
        {ratings.length === 0 ? (
          <div className="text-center py-12">
            <div className="text-gray-500">
              <p className="text-lg mb-2">No ratings yet</p>
              <p className="text-sm">Your store hasn't received any ratings yet.</p>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            {ratings.slice(0, 10).map((rating, index) => (
              <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div>
                  <div className="font-medium text-gray-900">
                    {rating.user_name}
                  </div>
                  <div className="text-sm text-gray-600">
                    {rating.user_email}
                  </div>
                  <div className="mt-1">
                    <RatingStars rating={rating.rating} readonly size="sm" />
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-lg font-bold text-gray-900">
                    {rating.rating}/5
                  </div>
                  <div className="text-sm text-gray-600">
                    {new Date(rating.created_at).toLocaleDateString()}
                  </div>
                </div>
              </div>
            ))}
            
            {ratings.length > 10 && (
              <div className="text-center text-sm text-gray-600">
                Showing 10 of {ratings.length} ratings
              </div>
            )}
          </div>
        )}
      </div>

      {/* Performance Insights */}
      {ratings.length > 0 && (
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Performance Insights</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-blue-50 rounded-lg p-4">
              <h4 className="font-medium text-blue-900 mb-2">Most Common Rating</h4>
              <div className="text-2xl font-bold text-blue-600">
                {Object.entries(ratingDistribution)
                  .reduce((a, b) => ratingDistribution[a[0]] > ratingDistribution[b] ? a : b)}⭐
              </div>
            </div>
            
            <div className="bg-green-50 rounded-lg p-4">
              <h4 className="font-medium text-green-900 mb-2">Recent Activity</h4>
              <div className="text-2xl font-bold text-green-600">
                {ratings.filter(r => {
                  const ratingDate = new Date(r.created_at);
                  const weekAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);
                  return ratingDate > weekAgo;
                }).length}
              </div>
              <div className="text-sm text-green-700">ratings this week</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default StoreOwnerDashboard;
