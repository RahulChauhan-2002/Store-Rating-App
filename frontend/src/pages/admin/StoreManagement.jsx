import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchStores, setFilters, createStore } from '../../store/slices/storeSlice';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import Button from '../../components/common/Button';
import Input from '../../components/common/Input';
import Modal from '../../components/common/Modal';
import StoreForm from '../../components/forms/StoreForm';
import RatingStars from '../../components/common/RatingStars';

const StoreManagement = () => {
  const dispatch = useDispatch();
  const { stores, filters, loading, error } = useSelector((state) => state.stores);
  
  const [localFilters, setLocalFilters] = useState(filters);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [selectedStore, setSelectedStore] = useState(null);
  const [showDetailsModal, setShowDetailsModal] = useState(false);

  useEffect(() => {
    dispatch(fetchStores(filters));
  }, [dispatch, filters]);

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

  const handleCreateStore = (storeData) => {
    dispatch(createStore(storeData));
    setShowCreateModal(false);
  };

  const handleViewDetails = (store) => {
    setSelectedStore(store);
    setShowDetailsModal(true);
  };

  const getRatingColor = (rating) => {
    if (rating >= 4.5) return 'text-green-600';
    if (rating >= 3.5) return 'text-yellow-600';
    if (rating >= 2.5) return 'text-orange-600';
    return 'text-red-600';
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-lg shadow p-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 mb-2">Store Management</h1>
            <p className="text-gray-600">Manage all stores registered in the system</p>
          </div>
          <Button
            variant="primary"
            onClick={() => setShowCreateModal(true)}
          >
            Add New Store
          </Button>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-lg shadow p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Search & Filter</h3>
        <form onSubmit={handleFilterSubmit}>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
            <Input
              label="Store Name"
              type="text"
              name="name"
              value={localFilters.name}
              onChange={handleFilterChange}
              placeholder="Search by store name"
            />
            
            <Input
              label="Address"
              type="text"
              name="address"
              value={localFilters.address}
              onChange={handleFilterChange}
              placeholder="Search by address"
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
                <option value="created_at">Created Date</option>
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

      {/* Stores Grid/Table */}
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900">
            Stores ({stores.length})
          </h3>
        </div>
        
        {loading ? (
          <div className="flex justify-center py-12">
            <LoadingSpinner size="large" />
          </div>
        ) : stores.length === 0 ? (
          <div className="text-center py-12">
            <div className="text-gray-500">
              <h3 className="text-lg font-medium mb-2">No stores found</h3>
              <p>Try adjusting your search criteria or add a new store</p>
            </div>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Store Details
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Owner
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Rating
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Created
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {stores.map((store) => (
                  <tr key={store.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4">
                      <div>
                        <div className="text-sm font-medium text-gray-900">
                          {store.name}
                        </div>
                        <div className="text-sm text-gray-600">
                          {store.email}
                        </div>
                        <div className="text-sm text-gray-500">
                          {store.address || 'No address provided'}
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm text-gray-900">
                        {store.owner_name || 'Unknown'}
                      </div>
                      <div className="text-sm text-gray-500">
                        {store.owner_email || 'No email'}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center">
                        <RatingStars 
                          rating={store.average_rating || 0} 
                          readonly 
                          size="sm"
                        />
                        <div className="ml-2">
                          <div className={`text-sm font-medium ${getRatingColor(store.average_rating || 0)}`}>
                            {store.average_rating?.toFixed(1) || '0.0'}
                          </div>
                          <div className="text-xs text-gray-500">
                            ({store.total_ratings || 0} ratings)
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {new Date(store.created_at).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleViewDetails(store)}
                      >
                        View Details
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Statistics Summary */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center">
            <div className="text-3xl text-blue-500 mr-4">🏪</div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900">Total Stores</h3>
              <p className="text-2xl font-bold text-gray-900">{stores.length}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center">
            <div className="text-3xl text-green-500 mr-4">⭐</div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900">Avg Rating</h3>
              <p className="text-2xl font-bold text-gray-900">
                {stores.length > 0 
                  ? (stores.reduce((sum, store) => sum + (store.average_rating || 0), 0) / stores.length).toFixed(1)
                  : '0.0'
                }
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center">
            <div className="text-3xl text-yellow-500 mr-4">📊</div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900">Total Ratings</h3>
              <p className="text-2xl font-bold text-gray-900">
                {stores.reduce((sum, store) => sum + (store.total_ratings || 0), 0)}
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center">
            <div className="text-3xl text-purple-500 mr-4">🎯</div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900">High Rated</h3>
              <p className="text-2xl font-bold text-gray-900">
                {stores.filter(store => (store.average_rating || 0) >= 4.0).length}
              </p>
              <p className="text-sm text-gray-600">4+ stars</p>
            </div>
          </div>
        </div>
      </div>

      {/* Create Store Modal */}
      <Modal
        isOpen={showCreateModal}
        onClose={() => setShowCreateModal(false)}
        title="Add New Store"
        size="lg"
      >
        <StoreForm
          onSubmit={handleCreateStore}
          onCancel={() => setShowCreateModal(false)}
        />
      </Modal>

      {/* Store Details Modal */}
      <Modal
        isOpen={showDetailsModal}
        onClose={() => setShowDetailsModal(false)}
        title="Store Details"
        size="lg"
      >
        {selectedStore && (
          <div className="space-y-6">
            {/* Basic Info */}
            <div>
              <h4 className="text-lg font-semibold text-gray-900 mb-4">Basic Information</h4>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Store Name
                  </label>
                  <div className="px-3 py-2 bg-gray-50 border border-gray-300 rounded-md">
                    {selectedStore.name}
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Email
                  </label>
                  <div className="px-3 py-2 bg-gray-50 border border-gray-300 rounded-md">
                    {selectedStore.email}
                  </div>
                </div>
                
                <div className="col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Address
                  </label>
                  <div className="px-3 py-2 bg-gray-50 border border-gray-300 rounded-md min-h-[60px]">
                    {selectedStore.address || 'No address provided'}
                  </div>
                </div>
              </div>
            </div>

            {/* Owner Info */}
            <div>
              <h4 className="text-lg font-semibold text-gray-900 mb-4">Owner Information</h4>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Owner Name
                  </label>
                  <div className="px-3 py-2 bg-gray-50 border border-gray-300 rounded-md">
                    {selectedStore.owner_name || 'Unknown'}
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Owner Email
                  </label>
                  <div className="px-3 py-2 bg-gray-50 border border-gray-300 rounded-md">
                    {selectedStore.owner_email || 'No email'}
                  </div>
                </div>
              </div>
            </div>

            {/* Rating Info */}
            <div>
              <h4 className="text-lg font-semibold text-gray-900 mb-4">Rating Information</h4>
              <div className="grid grid-cols-3 gap-4">
                <div className="text-center">
                  <div className="text-3xl font-bold text-blue-600">
                    {selectedStore.average_rating?.toFixed(1) || '0.0'}
                  </div>
                  <div className="text-sm text-gray-600 mb-2">Average Rating</div>
                  <RatingStars rating={selectedStore.average_rating || 0} readonly />
                </div>
                
                <div className="text-center">
                  <div className="text-3xl font-bold text-green-600">
                    {selectedStore.total_ratings || 0}
                  </div>
                  <div className="text-sm text-gray-600">Total Ratings</div>
                </div>
                
                <div className="text-center">
                  <div className="text-3xl font-bold text-purple-600">
                    {new Date(selectedStore.created_at).toLocaleDateString()}
                  </div>
                  <div className="text-sm text-gray-600">Created Date</div>
                </div>
              </div>
            </div>

            <div className="flex justify-end space-x-3 pt-4 border-t">
              <Button
                variant="secondary"
                onClick={() => setShowDetailsModal(false)}
              >
                Close
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default StoreManagement;
