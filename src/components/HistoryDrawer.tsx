import React from 'react';
import { useCompilerStore } from '../store/useCompilerStore';
import type { HistoryItem } from '../store/useCompilerStore';
import { FiClock, FiX, FiRefreshCcw, FiTrash2 } from 'react-icons/fi';

interface HistoryDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

const HistoryDrawer: React.FC<HistoryDrawerProps> = ({ isOpen, onClose }) => {
  const { history, loadHistory, clearHistory } = useCompilerStore();

  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40 transition-opacity"
        onClick={onClose}
      />
      
      {/* Drawer */}
      <div className="fixed top-0 right-0 h-full w-full max-w-md bg-white dark:bg-[#1a1d24] shadow-2xl z-50 transform transition-transform duration-300 flex flex-col border-l border-gray-200 dark:border-dark-border">
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200 dark:border-dark-border">
          <div className="flex items-center space-x-2 text-gray-800 dark:text-gray-200">
            <FiClock className="w-5 h-5" />
            <h2 className="font-semibold text-lg">Conversion History</h2>
          </div>
          <button 
            onClick={onClose}
            className="p-2 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 rounded-full hover:bg-gray-100 dark:hover:bg-[#2c313c] transition-colors"
          >
            <FiX className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-grow overflow-y-auto p-4 space-y-4 premium-scrollbar">
          {history.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-gray-400">
              <FiClock className="w-12 h-12 mb-2 opacity-50" />
              <p>No recent conversions</p>
            </div>
          ) : (
            history.map((item: HistoryItem) => (
              <div 
                key={item.id} 
                className="group p-4 bg-gray-50 dark:bg-[#20242d] border border-gray-200 dark:border-gray-700 rounded-lg hover:border-blue-400 dark:hover:border-blue-500 transition-colors"
              >
                <div className="flex justify-between items-start mb-2">
                  <span className="text-xs text-gray-500 dark:text-gray-400 font-medium">
                    {new Date(item.timestamp).toLocaleString()}
                  </span>
                  <button
                    onClick={() => {
                      loadHistory(item);
                      onClose();
                    }}
                    className="opacity-0 group-hover:opacity-100 flex items-center space-x-1 px-2 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 text-xs rounded transition-opacity"
                  >
                    <FiRefreshCcw className="w-3 h-3" />
                    <span>Restore</span>
                  </button>
                </div>
                <div className="text-xs font-mono text-gray-600 dark:text-gray-300 line-clamp-3 break-all">
                  {item.json}
                </div>
              </div>
            ))
          )}
        </div>

        {history.length > 0 && (
          <div className="p-4 border-t border-gray-200 dark:border-dark-border">
            <button
              onClick={clearHistory}
              className="flex items-center justify-center w-full space-x-2 py-2 px-4 text-red-600 bg-red-50 hover:bg-red-100 dark:text-red-400 dark:bg-red-900/10 dark:hover:bg-red-900/30 rounded-lg transition-colors font-medium text-sm"
            >
              <FiTrash2 className="w-4 h-4" />
              <span>Clear History</span>
            </button>
          </div>
        )}
      </div>
    </>
  );
};

export default HistoryDrawer;
