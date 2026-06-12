import React from 'react';
import { useCompilerStore } from '../store/useCompilerStore';
import { FiClock, FiSettings, FiActivity } from 'react-icons/fi';
import { motion } from 'framer-motion';

const Sidebar: React.FC = () => {
  const { activeSidebarTab, setActiveSidebarTab } = useCompilerStore();

  const toggleTab = (tab: 'history' | 'statistics' | 'settings') => {
    if (activeSidebarTab === tab) {
      setActiveSidebarTab(null);
    } else {
      setActiveSidebarTab(tab);
    }
  };

  const navItems = [
    { id: 'history' as const, icon: FiClock, label: 'History' },
    { id: 'statistics' as const, icon: FiActivity, label: 'Statistics' },
    { id: 'settings' as const, icon: FiSettings, label: 'Settings' },
  ];

  return (
    <div className="w-14 h-full bg-white dark:bg-dark-panel border-r border-gray-200 dark:border-dark-border flex flex-col items-center py-4 space-y-4 z-20 shrink-0 shadow-sm relative">
      {navItems.map((item) => {
        const Icon = item.icon;
        const isActive = activeSidebarTab === item.id;
        
        return (
          <button
            key={item.id}
            onClick={() => toggleTab(item.id)}
            className={`p-3 rounded-xl transition-all duration-200 relative group ${
              isActive 
                ? 'text-blue-600 bg-blue-50 dark:text-blue-400 dark:bg-blue-900/20' 
                : 'text-gray-500 hover:text-gray-800 hover:bg-gray-100 dark:text-gray-400 dark:hover:text-gray-200 dark:hover:bg-white/5'
            }`}
            title={item.label}
          >
            <Icon className="w-5 h-5" />
            {isActive && (
              <motion.div 
                layoutId="activeSidebarIndicator"
                className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-1/2 bg-blue-500 rounded-r-full" 
              />
            )}
            
            {/* Tooltip */}
            <div className="absolute left-full ml-3 px-2 py-1 bg-gray-800 dark:bg-gray-700 text-white text-xs rounded opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity whitespace-nowrap z-50 shadow-lg">
              {item.label}
              <div className="absolute top-1/2 -translate-y-1/2 -left-1 w-2 h-2 bg-gray-800 dark:bg-gray-700 rotate-45"></div>
            </div>
          </button>
        );
      })}
    </div>
  );
};

export default Sidebar;
