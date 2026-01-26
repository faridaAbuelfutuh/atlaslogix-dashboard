import React from 'react';
import { useAuth } from '../../hooks/useAuth';
import { useNavigate } from 'react-router-dom';
import atlaslogixLogo from '../../assets/atlaslogix-logo.svg'; // Adjust path as needed

const Header: React.FC = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <header className="bg-white shadow p-4 flex justify-between items-center">
      <div className="flex items-center">
        <img src={atlaslogixLogo} alt="AtlasLogix Logo" className="h-8 mr-4" />
        <h1 className="text-h3 text-ink-text">AtlasLogix Dashboard</h1>
      </div>
      <div className="flex items-center">
        {user && (
          <span className="text-muted-text mr-4">
            Welcome,({user.role})
          </span>
        )}
        <button
          onClick={handleLogout}
          className="bg-primary-blue text-white py-2 px-4 rounded-md hover:bg-deep-blue transition-colors"
        >
          Logout
        </button>
      </div>
    </header>
  );
};

export default Header;