import React from 'react';
import { useCompilerStore } from '../store/useCompilerStore';
import { FiAlertCircle } from 'react-icons/fi';

const ErrorBanner: React.FC = () => {
  const { error } = useCompilerStore();

  if (!error) return null;

  return (
    <div className="bg-red-50 dark:bg-red-900/20 border-l-4 border-red-500 p-4 rounded-r-lg mb-6 shadow-sm">
      <div className="flex items-start">
        <div className="flex-shrink-0">
          <FiAlertCircle className="h-5 w-5 text-red-500 dark:text-red-400 mt-0.5" />
        </div>
        <div className="ml-3">
          <h3 className="text-sm font-medium text-red-800 dark:text-red-300">
            JSON Parsing Error
          </h3>
          <div className="mt-1 text-sm text-red-700 dark:text-red-400">
            <p>{error.message}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ErrorBanner;
