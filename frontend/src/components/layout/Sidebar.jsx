import React from 'react';
import { NavLink } from 'react-router-dom';
import { useSelector } from 'react-redux';

const Sidebar = () => {
  const { user } = useSelector((state) => state.auth);

  const getNavigationItems = () => {
    const baseItems = [
      { path: '/', label: 'Home', icon: '🏠' }
    ];

    switch (user?.role) {
      case 'system_admin':
        return [
          ...baseItems,
          { path: '/admin/dashboard', label: 'Dashboard', icon: '📊' },
          { path: '/admin/users', label: 'Manage Users', icon: '👥' },
          { path: '/admin/stores', label: 'Manage Stores', icon: '🏪' }
        ];
      
      case 'normal_user':
        return [
          ...baseItems,
          { path: '/user/dashboard', label: 'Dashboard', icon: '📊' },
          { path: '/stores', label: 'Browse Stores', icon: '🏪' }
        ];
      
      case 'store_owner':
        return [
          ...baseItems,
          { path: '/store-owner/dashboard', label: 'Dashboard', icon: '📊' }
        ];
      
      default:
        return baseItems;
    }
  };

  return (
    <nav className="bg-white w-64 min-h-screen border-r border-gray-200">
      <div className="py-6">
        <ul className="space-y-1 px-3">
          {getNavigationItems().map((item) => (
            <li key={item.path}>
              <NavLink
                to={item.path}
                className={({ isActive }) =>
                  `flex items-center px-3 py-2 text-sm font-medium rounded-md transition-colors duration-150 ${
                    isActive
                      ? 'bg-blue-50 text-blue-700 border-r-2 border-blue-700'
                      : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'
                  }`
                }
              >
                <span className="mr-3 text-lg">{item.icon}</span>
                {item.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
};

export default Sidebar;
