import React from 'react';

const LoadingSpinner = () => {
  return (
    <div className="flex justify-center items-center py-20">
      <div className="relative">
        <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-red-600"></div>
        <div className="absolute inset-0 animate-ping rounded-full h-16 w-16 border-4 border-red-600 opacity-20"></div>
      </div>
    </div>
  );
};

export default LoadingSpinner;
