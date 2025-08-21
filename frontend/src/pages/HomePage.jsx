import React from 'react';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import Button from '../components/common/Button';

const HomePage = () => {
  const navigate = useNavigate();
  const { user } = useSelector((state) => state.auth);

  const getDashboardRoute = () => {
    const routes = {
      system_admin: '/admin/dashboard',
      normal_user: '/user/dashboard',
      store_owner: '/store-owner/dashboard'
    };
    return routes[user?.role] || '/';
  };

  const getWelcomeMessage = () => {
    const messages = {
      system_admin: 'Manage users, stores, and view system statistics.',
      normal_user: 'Browse stores and submit your ratings.',
      store_owner: 'View your store ratings and customer feedback.'
    };
    return messages[user?.role] || 'Welcome to Store Rating App';
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white rounded-lg shadow p-8 text-center">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Welcome to Store Rating App
        </h1>
        <p className="text-lg text-gray-600 mb-8">
          {getWelcomeMessage()}
        </p>
        
        <div className="space-y-4">
          <Button
            variant="primary"
            size="lg"
            onClick={() => navigate(getDashboardRoute())}
          >
            Go to Dashboard
          </Button>
          
          {user?.role === 'normal_user' && (
            <div className="mt-4">
              <Button
                variant="secondary"
                onClick={() => navigate('/stores')}
              >
                Browse Stores
              </Button>
            </div>
          )}
        </div>

        {/* Role-specific quick stats or info */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-blue-50 rounded-lg p-6">
            <div className="text-2xl text-blue-600 mb-2">🏪</div>
            <h3 className="font-semibold text-gray-900">Discover Stores</h3>
            <p className="text-sm text-gray-600">
              Find and rate local businesses
            </p>
          </div>
          
          <div className="bg-green-50 rounded-lg p-6">
            <div className="text-2xl text-green-600 mb-2">⭐</div>
            <h3 className="font-semibold text-gray-900">Share Reviews</h3>
            <p className="text-sm text-gray-600">
              Help others with your experience
            </p>
          </div>
          
          <div className="bg-purple-50 rounded-lg p-6">
            <div className="text-2xl text-purple-600 mb-2">👥</div>
            <h3 className="font-semibold text-gray-900">Community</h3>
            <p className="text-sm text-gray-600">
              Join a community of reviewers
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
