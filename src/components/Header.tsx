import React, { useState } from 'react';
import { useCompilerStore } from '../store/useCompilerStore';
import { FiMoon, FiSun, FiCode, FiClock } from 'react-icons/fi';
import HistoryDrawer from './HistoryDrawer';

const Header: React.FC = () => {
  const { theme, toggleTheme } = useCompilerStore();
  const [isHistoryOpen, setIsHistoryOpen] = useState(false);

  return (
    <>
      <header className="flex flex-col sm:flex-row sm:items-center justify-between px-6 py-4 glass-panel border-b sticky top-0 z-10 transition-colors duration-300 gap-4 sm:gap-0">
        <div className="flex items-center space-x-3">
          <div className="p-2 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg shadow-lg">
            <FiCode className="text-white w-6 h-6" />
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-blue-500 to-purple-600 dark:from-blue-400 dark:to-purple-500">
              JSON → TS Compiler
            </h1>
          </div>
        </div>
        
        <div className="flex items-center space-x-3 self-end sm:self-auto">
          <button
            onClick={() => setIsHistoryOpen(true)}
            className="flex items-center space-x-2 px-3 py-1.5 rounded-lg bg-gray-100 hover:bg-gray-200 dark:bg-dark-panel dark:hover:bg-[#2c313c] text-gray-700 dark:text-gray-300 text-sm font-medium transition-colors"
          >
            <FiClock className="w-4 h-4" />
            <span>History</span>
          </button>
          
          <button
            onClick={toggleTheme}
            className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-dark-panel transition-all duration-500 hover:rotate-180 hover:scale-110"
            aria-label="Toggle Theme"
            title="Toggle Theme"
          >
            {theme === 'dark' ? (
              <FiSun className="w-5 h-5 text-yellow-400" />
            ) : (
              <FiMoon className="w-5 h-5 text-gray-600" />
            )}
          </button>
        </div>
      </header>

      <HistoryDrawer 
        isOpen={isHistoryOpen} 
        onClose={() => setIsHistoryOpen(false)} 
      />
    </>
  );
};

export default Header;
