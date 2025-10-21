import React from 'react';

interface LoaderProps {
  text?: string;
}

export const Loader: React.FC<LoaderProps> = ({ text = 'Загрузка...' }) => {
  return (
    <div className="flex flex-col items-center justify-center py-8">
      <div className="w-12 h-12 border-4 border-gray-200 border-t-primary rounded-full animate-spin mb-4" />
      <p className="text-gray-600 text-sm">{text}</p>
    </div>
  );
};
