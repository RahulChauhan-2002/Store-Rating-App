import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchUsers } from '../../store/slices/userSlice';
import { validateStore } from '../../utils/validation';
import Input from '../common/Input';
import Button from '../common/Button';

const StoreForm = ({ onSubmit, onCancel, initialData = {} }) => {
  const dispatch = useDispatch();
  const { users } = useSelector((state) => state.users);
  
  const [formData, setFormData] = useState({
    name: initialData.name || '',
    email: initialData.email || '',
    address: initialData.address || '',
    ownerId: initialData.ownerId || ''
  });
  
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  // Fetch users for owner selection
  useEffect(() => {
    dispatch(fetchUsers({ role: 'normal_user' }));
  }, [dispatch]);

  // Filter users who are not already store owners
  const availableUsers = users.filter(user => 
    user.role === 'normal_user' || user.id === initialData.ownerId
  );

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear field error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Client-side validation
    const validationErrors = validateStore(formData);
    
    if (!formData.ownerId) {
      validationErrors.ownerId = 'Please select a store owner';
    }
    
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setLoading(true);
    try {
      await onSubmit(formData);
    } catch (error) {
      setErrors({ general: error.message });
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {errors.general && (
        <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-md">
          {errors.general}
        </div>
      )}

      <Input
        label="Store Name"
        type="text"
        name="name"
        value={formData.name}
        onChange={handleChange}
        placeholder="Enter store name"
        error={errors.name}
        required
      />

      <Input
        label="Store Email"
        type="email"
        name="email"
        value={formData.email}
        onChange={handleChange}
        placeholder="Enter store email address"
        error={errors.email}
        required
      />

      <div className="mb-4">
        <label 
          htmlFor="address" 
          className="block text-sm font-medium text-gray-700 mb-1"
        >
          Address
        </label>
        <textarea
          id="address"
          name="address"
          value={formData.address}
          onChange={handleChange}
          rows={3}
          maxLength={400}
          className={`
            w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm 
            focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500
            ${errors.address ? 'border-red-500 focus:ring-red-500 focus:border-red-500' : ''}
          `}
          placeholder="Enter store address (max 400 characters)"
        />
        {errors.address && (
          <p className="mt-1 text-sm text-red-600">{errors.address}</p>
        )}
        <p className="mt-1 text-sm text-gray-500">
          {formData.address.length}/400 characters
        </p>
      </div>

      <div className="mb-4">
        <label 
          htmlFor="ownerId" 
          className="block text-sm font-medium text-gray-700 mb-1"
        >
          Store Owner <span className="text-red-500">*</span>
        </label>
        <select
          id="ownerId"
          name="ownerId"
          value={formData.ownerId}
          onChange={handleChange}
          className={`
            w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm 
            focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500
            ${errors.ownerId ? 'border-red-500 focus:ring-red-500 focus:border-red-500' : ''}
          `}
          required
        >
          <option value="">Select a store owner</option>
          {availableUsers.map(user => (
            <option key={user.id} value={user.id}>
              {user.name} ({user.email})
            </option>
          ))}
        </select>
        {errors.ownerId && (
          <p className="mt-1 text-sm text-red-600">{errors.ownerId}</p>
        )}
        <p className="mt-1 text-sm text-gray-500">
          Only normal users can be assigned as store owners
        </p>
      </div>

      <div className="flex justify-end space-x-3 pt-4">
        <Button
          type="button"
          variant="secondary"
          onClick={onCancel}
        >
          Cancel
        </Button>
        <Button
          type="submit"
          variant="primary"
          disabled={loading}
        >
          {loading ? 'Creating...' : 'Create Store'}
        </Button>
      </div>
    </form>
  );
};

export default StoreForm;
