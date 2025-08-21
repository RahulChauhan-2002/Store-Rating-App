import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { fetchUserRatings } from '../../store/slices/storeSlice';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import Button from '../../components/common/Button';
import RatingStars from '../../components/common/RatingStars';

const UserDashboard = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user } = useSelector((state) => state.auth);
  const { userRatings, loading } = useSelector((state) => state.stores);

  useEffect(() => {
    dispatch(fetchUserRatings());
  }, [dispatch]);

  const userRatingsArray = Object.entries(userRatings).map(([storeId, rating]) => ({
    storeId,
    rating
  }));

  return (
    <div className="space-y-6">
      {/* Welcome Header */}
      <div className="bg-white rounded-lg shadow p-6">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">
          Welcome back, {user?.name}!
        </h1>
        <p className="text-gray-600">
          Here's your rating activity and quick actions.
        </p>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center">
            <div className="text-3xl text-blue-500 mr-4">⭐</div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900">Your Ratings</h3>
              <p className="text-2xl font-bold text-gray-900">
                {userRatingsArray.length}
              </p>
              <p className="text-sm text-gray-600">Stores rated</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center">
            <div className="text-3xl text-green-500 mr-4">📊</div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900">Avg Rating</h3>
              <p className="text-2xl font-bold text-gray-900">
                {userRatingsArray.length > 0 
                  ? (userRatingsArray.reduce((sum, item) => sum + item.rating, 0) / userRatingsArray.length).toFixed(1)
                  : '0.0'
                }
              </p>
              <p className="text-sm text-gray-600">Your average</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center">
            <div className="text-3xl text-purple-500 mr-4">🏪</div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900">Discovery</h3>
              <p className="text-2xl font-bold text-gray-900">∞</p>
              <p className="text-sm text-gray-600">Stores to explore</p>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-lg shadow p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
        <div className="flex flex-wrap gap-4">
          <Button
            variant="primary"
            onClick={() => navigate('/stores')}
          >
            Browse Stores
          </Button>
          <Button
            variant="secondary"
            onClick={() => navigate('/profile')}
          >
            Update Profile
          </Button>
        </div>
      </div>

      {/* Recent Ratings */}
      <div className="bg-white rounded-lg shadow p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Your Recent Ratings</h3>
        
        {loading ? (
          <div className="flex justify-center py-8">
            <LoadingSpinner />
          </div>
        ) : userRatingsArray.length === 0 ? (
          <div className="text-center py-8">
            <div className="text-gray-500">
              <p className="text-lg mb-2">No ratings yet</p>
              <p className="text-sm mb-4">Start exploring stores and share your experience!</p>
              <Button
                variant="primary"
                onClick={() => navigate('/stores')}
              >
                Browse Stores
              </Button>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            {userRatingsArray.slice(0, 5).map((item) => (
              <div key={item.storeId} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div>
                  <p className="font-medium text-gray-900">Store ID: {item.storeId}</p>
                  <RatingStars rating={item.rating} readonly size="sm" />
                </div>
                <div className="text-sm text-gray-600">
                  Your rating: {item.rating}/5
                </div>
              </div>
            ))}
            
            {userRatingsArray.length > 5 && (
              <div className="text-center">
                <Button
                  variant="outline"
                  onClick={() => navigate('/stores')}
                >
                  View All Ratings
                </Button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default UserDashboard;
