import React from 'react';
import { useCompilerStore } from '../store/useCompilerStore';
import { FiInfo, FiX } from 'react-icons/fi';

const Toast: React.FC = () => {
  const { toastMessage, hideToast } = useCompilerStore();

  if (!toastMessage) return null;

  return (
    <div className="fixed bottom-4 right-4 z-50 animate-slide-up">
      <div className="flex items-center space-x-3 bg-white dark:bg-[#2c313c] text-gray-800 dark:text-gray-200 px-4 py-3 rounded-lg shadow-xl border border-gray-200 dark:border-gray-700">
        <FiInfo className="text-blue-500 w-5 h-5" />
        <span className="text-sm font-medium">{toastMessage}</span>
        <button 
          onClick={hideToast}
          className="ml-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
        >
          <FiX className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

export default Toast;
