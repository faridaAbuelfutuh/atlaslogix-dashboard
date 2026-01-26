import React from 'react';

interface BadgeProps {
  variant: 'success' | 'warning' | 'info' | 'danger' | 'default';
  children: React.ReactNode;
}

const Badge: React.FC<BadgeProps> = ({ variant, children }) => {
  let colorClasses = 'bg-gray-200 text-gray-800';
  switch (variant) {
    case 'success':
      colorClasses = 'bg-green-100 text-green-800'; // Assuming green-100 and green-800 exist or need to be defined
      break;
    case 'warning':
      colorClasses = 'bg-yellow-100 text-yellow-800'; // Assuming yellow-100 and yellow-800 exist or need to be defined
      break;
    case 'info':
      colorClasses = 'bg-blue-100 text-blue-800'; // Assuming blue-100 and blue-800 exist or need to be defined
      break;
    case 'danger':
      colorClasses = 'bg-red-100 text-red-800'; // Assuming red-100 and red-800 exist or need to be defined
      break;
    default:
      break;
  }

  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${colorClasses}`}
    >
      {children}
    </span>
  );
};

export default Badge;