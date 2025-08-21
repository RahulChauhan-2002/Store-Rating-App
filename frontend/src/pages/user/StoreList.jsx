import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchStores, setFilters, submitRating, fetchUserRatings } from '../../store/slices/storeSlice';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import Input from '../../components/common/Input';
import Button from '../../components/common/Button';
import RatingStars from '../../components/common/RatingStars';

const StoreList = () => {
  const dispatch = useDispatch();
  const { stores, filters, userRatings, loading, error } = useSelector((state) => state.stores);
  const { user } = useSelector((state) => state.auth);
  
  const [localFilters, setLocalFilters] = useState(filters);

  useEffect(() => {
    dispatch(fetchStores(filters));
    if (user?.role === 'normal_user') {
      dispatch(fetchUserRatings());
    }
  }, [dispatch, filters, user]);

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setLocalFilters(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleFilterSubmit = (e) => {
    e.preventDefault();
    dispatch(setFilters(localFilters));
  };

  const handleRatingSubmit = (storeId, rating) => {
    dispatch(submitRating({ storeId, rating }));
  };

  if (loading && stores.length === 0) {
    return (
      <div className="flex justify-center items-center h-64">
        <LoadingSpinner size="large" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-lg shadow p-6">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Browse Stores</h1>
        <p className="text-gray-600">
          Discover amazing stores and share your experience with ratings
        </p>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-lg shadow p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Search & Filter</h3>
        <form onSubmit={handleFilterSubmit}>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
            <Input
              label="Search by Name"
              type="text"
              name="name"
              value={localFilters.name}
              onChange={handleFilterChange}
              placeholder="Store name"
            />
            
            <Input
              label="Search by Address"
              type="text"
              name="address"
              value={localFilters.address}
              onChange={handleFilterChange}
              placeholder="Address"
            />
            
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Sort by
              </label>
              <select
                name="sortBy"
                value={localFilters.sortBy}
                onChange={handleFilterChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="name">Name</option>
                <option value="email">Email</option>
                <option value="address">Address</option>
                <option value="average_rating">Rating</option>
              </select>
            </div>
            
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Order
              </label>
              <select
                name="sortOrder"
                value={localFilters.sortOrder}
                onChange={handleFilterChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="asc">Ascending</option>
                <option value="desc">Descending</option>
              </select>
            </div>
          </div>
          
          <Button type="submit" variant="primary">
            Apply Filters
          </Button>
        </form>
      </div>

      {/* Error Message */}
      {error && (
        <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-md">
          {error.message || error}
        </div>
      )}

      {/* Stores Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {stores.length === 0 ? (
          <div className="col-span-full text-center py-12">
            <div className="text-gray-500">
              <h3 className="text-lg font-medium mb-2">No stores found</h3>
              <p>Try adjusting your search criteria</p>
            </div>
          </div>
        ) : (
          stores.map(store => (
            <div key={store.id} className="bg-white rounded-lg shadow hover:shadow-md transition-shadow p-6">
              {/* Store Header */}
              <div className="mb-4">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {store.name}
                </h3>
                <div className="flex items-center mb-2">
                  <RatingStars 
                    rating={store.average_rating || 0} 
                    readonly 
                    size="sm"
                  />
                  <span className="ml-2 text-sm text-gray-600">
                    ({store.total_ratings || 0} ratings)
                  </span>
                </div>
              </div>

              {/* Store Details */}
              <div className="space-y-2 text-sm text-gray-600 mb-4">
                <div>
                  <span className="font-medium">Email:</span> {store.email}
                </div>
                <div>
                  <span className="font-medium">Address:</span> 
                  {store.address || 'No address provided'}
                </div>
              </div>

              {/* User Rating Section */}
              {user?.role === 'normal_user' && (
                <div className="border-t border-gray-200 pt-4">
                  <div className="mb-3">
                    <span className="text-sm font-medium text-gray-700">
                      Your Rating: 
                    </span>
                    {userRatings[store.id] ? (
                      <span className="ml-2 text-sm text-green-600 font-medium">
                        {userRatings[store.id]} ⭐
                      </span>
                    ) : (
                      <span className="ml-2 text-sm text-gray-500 italic">
                        Not rated yet
                      </span>
                    )}
                  </div>
                  
                  <div>
                    <span className="text-sm font-medium text-gray-700 mb-2 block">
                      Rate this store:
                    </span>
                    <div className="flex space-x-1">
                      {[1, 2, 3, 4, 5].map(rating => (
                        <button
                          key={rating}
                          onClick={() => handleRatingSubmit(store.id, rating)}
                          className={`
                            w-8 h-8 text-sm font-medium border-2 rounded transition-colors
                            ${userRatings[store.id] === rating 
                              ? 'bg-blue-500 border-blue-500 text-white' 
                              : 'border-gray-300 text-gray-600 hover:border-blue-500 hover:text-blue-500'
                            }
                          `}
                        >
                          {rating}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))
        )}
      </div>

      {loading && stores.length > 0 && (
        <div className="flex justify-center">
          <LoadingSpinner />
        </div>
      )}
    </div>
  );
};

export default StoreList;
