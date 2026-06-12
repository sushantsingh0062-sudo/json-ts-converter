import React from 'react';
import { useCompilerStore } from '../store/useCompilerStore';
import { FiSettings } from 'react-icons/fi';
import { motion } from 'framer-motion';

const SettingsPanel: React.FC = () => {
  const { settings, updateSettings } = useCompilerStore();

  return (
    <motion.div 
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="absolute md:relative z-10 flex flex-col h-full bg-[#fcfcfc] dark:bg-[#1a1d24] border-r border-gray-200 dark:border-dark-border w-72 shrink-0 shadow-xl md:shadow-sm"
    >
      <div className="flex items-center space-x-2 px-5 py-4 border-b border-gray-200 dark:border-dark-border">
        <FiSettings className="w-4 h-4 text-blue-500" />
        <h2 className="font-semibold text-sm text-gray-700 dark:text-gray-300 uppercase tracking-wider">Settings</h2>
      </div>

      <div className="flex-grow overflow-y-auto p-4 space-y-6 premium-scrollbar">
        {/* Interface Customization */}
        <div className="space-y-4">
          <h3 className="text-xs font-bold text-gray-500 uppercase">Configuration</h3>
          
          <div className="space-y-3">
            <div className="flex flex-col space-y-1">
              <label className="text-xs font-medium text-gray-700 dark:text-gray-300">Root Interface Name</label>
              <input
                type="text"
                value={settings.rootName}
                onChange={(e) => updateSettings({ rootName: e.target.value })}
                className="w-full px-3 py-2 text-sm border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-[#20242d] text-gray-800 dark:text-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-shadow"
                placeholder="RootObject"
              />
            </div>
          </div>
        </div>

        {/* Toggles */}
        <div className="space-y-4 pt-2">
          <h3 className="text-xs font-bold text-gray-500 uppercase">Features</h3>
          
          <div className="space-y-3">
            <label className="flex items-center justify-between group cursor-pointer">
              <span className="text-sm text-gray-700 dark:text-gray-300 group-hover:text-gray-900 dark:group-hover:text-white transition-colors">Use Type Aliases</span>
              <div className="relative inline-block w-10 h-5">
                <input 
                  type="checkbox" 
                  className="sr-only peer"
                  checked={settings.useTypeAlias}
                  onChange={(e) => updateSettings({ useTypeAlias: e.target.checked })}
                />
                <div className="w-10 h-5 bg-gray-200 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all dark:border-gray-600 peer-checked:bg-blue-600"></div>
              </div>
            </label>

            <label className="flex items-center justify-between group cursor-pointer">
              <span className="text-sm text-gray-700 dark:text-gray-300 group-hover:text-gray-900 dark:group-hover:text-white transition-colors">Export Interfaces</span>
              <div className="relative inline-block w-10 h-5">
                <input 
                  type="checkbox" 
                  className="sr-only peer"
                  checked={settings.exportToggle}
                  onChange={(e) => updateSettings({ exportToggle: e.target.checked })}
                />
                <div className="w-10 h-5 bg-gray-200 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all dark:border-gray-600 peer-checked:bg-blue-600"></div>
              </div>
            </label>

            <label className="flex items-center justify-between group cursor-pointer">
              <span className="text-sm text-gray-700 dark:text-gray-300 group-hover:text-gray-900 dark:group-hover:text-white transition-colors">Optional Fields (?)</span>
              <div className="relative inline-block w-10 h-5">
                <input 
                  type="checkbox" 
                  className="sr-only peer"
                  checked={settings.optionalFields}
                  onChange={(e) => updateSettings({ optionalFields: e.target.checked })}
                />
                <div className="w-10 h-5 bg-gray-200 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all dark:border-gray-600 peer-checked:bg-blue-600"></div>
              </div>
            </label>

            <label className="flex items-center justify-between group cursor-pointer">
              <span className="text-sm text-gray-700 dark:text-gray-300 group-hover:text-gray-900 dark:group-hover:text-white transition-colors">Generate JSDoc</span>
              <div className="relative inline-block w-10 h-5">
                <input 
                  type="checkbox" 
                  className="sr-only peer"
                  checked={settings.jsDoc}
                  onChange={(e) => updateSettings({ jsDoc: e.target.checked })}
                />
                <div className="w-10 h-5 bg-gray-200 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all dark:border-gray-600 peer-checked:bg-blue-600"></div>
              </div>
            </label>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default SettingsPanel;
