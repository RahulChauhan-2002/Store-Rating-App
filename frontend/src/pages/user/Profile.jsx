import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { updatePassword } from '../../store/slices/authSlice';
import { validateUser } from '../../utils/validation';
import Input from '../../components/common/Input';
import Button from '../../components/common/Button';

const Profile = () => {
  const dispatch = useDispatch();
  const { user, loading } = useSelector((state) => state.auth);
  
  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });
  
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState('');

  const handlePasswordChange = (e) => {
    const { name, value } = e.target;
    setPasswordData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear errors
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
    setSuccess('');
  };

  const handlePasswordSubmit = async (e) => {
    e.preventDefault();
    
    // Validation
    const validationErrors = {};
    
    if (!passwordData.currentPassword) {
      validationErrors.currentPassword = 'Current password is required';
    }
    
    if (!passwordData.newPassword) {
      validationErrors.newPassword = 'New password is required';
    } else {
      const passwordValidation = validateUser({ 
        name: 'dummy name that meets length requirement', 
        email: 'dummy@email.com', 
        password: passwordData.newPassword 
      });
      if (passwordValidation.password) {
        validationErrors.newPassword = passwordValidation.password;
      }
    }
    
    if (passwordData.newPassword !== passwordData.confirmPassword) {
      validationErrors.confirmPassword = 'Passwords do not match';
    }
    
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    try {
      const result = await dispatch(updatePassword({
        currentPassword: passwordData.currentPassword,
        newPassword: passwordData.newPassword
      })).unwrap();
      
      setSuccess('Password updated successfully!');
      setPasswordData({
        currentPassword: '',
        newPassword: '',
        confirmPassword: ''
      });
    } catch (error) {
      setErrors({ general: error.message || 'Failed to update password' });
    }
  };

  const getRoleDisplayName = (role) => {
    const roleNames = {
      system_admin: 'System Administrator',
      normal_user: 'Normal User',
      store_owner: 'Store Owner'
    };
    return roleNames[role] || role;
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="bg-white rounded-lg shadow p-6">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Profile</h1>
        <p className="text-gray-600">Manage your account information and settings</p>
      </div>

      {/* User Information */}
      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Account Information</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Full Name
            </label>
            <div className="px-3 py-2 bg-gray-50 border border-gray-300 rounded-md">
              {user?.name}
            </div>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Email Address
            </label>
            <div className="px-3 py-2 bg-gray-50 border border-gray-300 rounded-md">
              {user?.email}
            </div>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Role
            </label>
            <div className="px-3 py-2 bg-gray-50 border border-gray-300 rounded-md">
              {getRoleDisplayName(user?.role)}
            </div>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Member Since
            </label>
            <div className="px-3 py-2 bg-gray-50 border border-gray-300 rounded-md">
              {user?.created_at ? new Date(user.created_at).toLocaleDateString() : 'N/A'}
            </div>
          </div>
          
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Address
            </label>
            <div className="px-3 py-2 bg-gray-50 border border-gray-300 rounded-md min-h-[80px]">
              {user?.address || 'No address provided'}
            </div>
          </div>
        </div>
      </div>

      {/* Change Password */}
      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Change Password</h2>
        
        <form onSubmit={handlePasswordSubmit} className="space-y-4 max-w-md">
          {errors.general && (
            <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-md">
              {errors.general}
            </div>
          )}
          
          {success && (
            <div className="bg-green-50 border border-green-200 text-green-600 px-4 py-3 rounded-md">
              {success}
            </div>
          )}

          <Input
            label="Current Password"
            type="password"
            name="currentPassword"
            value={passwordData.currentPassword}
            onChange={handlePasswordChange}
            placeholder="Enter your current password"
            error={errors.currentPassword}
            required
          />

          <Input
            label="New Password"
            type="password"
            name="newPassword"
            value={passwordData.newPassword}
            onChange={handlePasswordChange}
            placeholder="8-16 chars, 1 uppercase, 1 special character"
            error={errors.newPassword}
            required
          />

          <Input
            label="Confirm New Password"
            type="password"
            name="confirmPassword"
            value={passwordData.confirmPassword}
            onChange={handlePasswordChange}
            placeholder="Confirm your new password"
            error={errors.confirmPassword}
            required
          />

          <Button
            type="submit"
            variant="primary"
            disabled={loading}
          >
            {loading ? 'Updating...' : 'Update Password'}
          </Button>
        </form>
      </div>

      {/* Additional Info for Store Owners */}
      {user?.role === 'store_owner' && (
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-blue-900 mb-2">Store Owner</h3>
          <p className="text-blue-700">
            As a store owner, you have access to your store's rating dashboard where you can 
            view customer feedback and ratings for your business.
          </p>
        </div>
      )}
    </div>
  );
};

export default Profile;
