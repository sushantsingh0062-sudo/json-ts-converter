import React from 'react';
import { useCompilerStore } from '../store/useCompilerStore';
import type { HistoryItem } from '../store/useCompilerStore';
import { FiClock, FiRefreshCcw, FiTrash2 } from 'react-icons/fi';
import { motion } from 'framer-motion';

const HistoryPanel: React.FC = () => {
  const { history, loadHistory, clearHistory } = useCompilerStore();

  return (
    <motion.div 
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="absolute md:relative z-10 flex flex-col h-full bg-[#fcfcfc] dark:bg-[#1a1d24] border-r border-gray-200 dark:border-dark-border w-72 shrink-0 shadow-xl md:shadow-sm"
    >
      <div className="flex items-center space-x-2 px-5 py-4 border-b border-gray-200 dark:border-dark-border">
        <FiClock className="w-4 h-4 text-gray-500 dark:text-gray-400" />
        <h2 className="font-semibold text-sm text-gray-700 dark:text-gray-300 uppercase tracking-wider">History</h2>
      </div>

      <div className="flex-grow overflow-y-auto p-3 space-y-3 premium-scrollbar">
        {history.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-gray-400">
            <FiClock className="w-10 h-10 mb-2 opacity-30" />
            <p className="text-sm">No recent conversions</p>
          </div>
        ) : (
          history.map((item: HistoryItem) => (
            <div 
              key={item.id} 
              className="group p-3 bg-white dark:bg-[#20242d] border border-gray-200 dark:border-gray-700/50 rounded-lg shadow-sm hover:border-blue-400 dark:hover:border-blue-500 transition-all hover:shadow-md cursor-pointer"
              onClick={() => loadHistory(item)}
            >
              <div className="flex justify-between items-start mb-2">
                <span className="text-xs text-gray-500 dark:text-gray-400 font-medium">
                  {new Date(item.timestamp).toLocaleString()}
                </span>
                <span className="opacity-0 group-hover:opacity-100 flex items-center space-x-1 px-1.5 py-0.5 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 text-[10px] rounded transition-opacity">
                  <FiRefreshCcw className="w-3 h-3" />
                  <span>Restore</span>
                </span>
              </div>
              <div className="text-xs font-mono text-gray-600 dark:text-gray-300 line-clamp-3 break-all bg-gray-50 dark:bg-black/20 p-2 rounded">
                {item.json}
              </div>
            </div>
          ))
        )}
      </div>

      {history.length > 0 && (
        <div className="p-3 border-t border-gray-200 dark:border-dark-border">
          <button
            onClick={clearHistory}
            className="flex items-center justify-center w-full space-x-2 py-2 px-4 text-red-600 bg-red-50 hover:bg-red-100 dark:text-red-400 dark:bg-red-900/10 dark:hover:bg-red-900/30 rounded-lg transition-colors font-medium text-xs uppercase tracking-wide"
          >
            <FiTrash2 className="w-4 h-4" />
            <span>Clear History</span>
          </button>
        </div>
      )}
    </motion.div>
  );
};

export default HistoryPanel;
