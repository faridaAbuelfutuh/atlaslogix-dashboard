import React from 'react';

interface ToastProps {
  message: string;
  type?: 'info' | 'success' | 'error';
}

const Toast: React.FC<ToastProps> = ({ message, type = 'info' }) => {
  const baseStyle = "p-3 rounded shadow-lg text-white";
  let typeStyle = '';

  switch (type) {
    case 'info':
      typeStyle = "bg-deep-blue";
      break;
    case 'success':
      typeStyle = "bg-teal-accent";
      break;
    case 'error':
      typeStyle = "bg-red-500";
      break;
  }

  return (
    <div className={`${baseStyle} ${typeStyle}`}>
      {message}
    </div>
  );
};

export default Toast;
