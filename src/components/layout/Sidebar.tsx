import React from 'react';
import { Link } from 'react-router-dom';

const Sidebar: React.FC = () => {
  return (
    <aside className="w-64 bg-deep-blue text-white flex flex-col p-4">
      <nav className="mt-8">
        <ul>
          <li className="mb-4">
            <Link to="/dashboard" className="block py-2 px-4 rounded hover:bg-primary-blue transition-colors">
              Dashboard
            </Link>
          </li>
          <li className="mb-4">
            <Link to="/shipments" className="block py-2 px-4 rounded hover:bg-primary-blue transition-colors">
              Shipments
            </Link>
          </li>
          {/* Add more navigation links as needed */}
        </ul>
      </nav>
    </aside>
  );
};

export default Sidebar;