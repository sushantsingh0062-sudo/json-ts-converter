import React, { useEffect } from 'react';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import HistoryPanel from './components/HistoryPanel';
import StatisticsPanel from './components/StatisticsPanel';
import SettingsPanel from './components/SettingsPanel';
import Workspace from './components/Workspace';
import ErrorBanner from './components/ErrorBanner';
import Toast from './components/Toast';
import { useCompilerStore } from './store/useCompilerStore';
import { AnimatePresence } from 'framer-motion';

const App: React.FC = () => {
  const { theme, formatJson, tsOutput, showToast, activeSidebarTab } = useCompilerStore();

  // Apply dark mode class to html element
  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  // Global Keyboard Shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Ctrl/Cmd + Enter to format
      if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
        e.preventDefault();
        formatJson();
        showToast("JSON Formatted");
      }
      
      // Ctrl/Cmd + Shift + C to copy TS output
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key.toLowerCase() === 'c') {
        e.preventDefault();
        if (tsOutput) {
          navigator.clipboard.writeText(tsOutput);
          showToast("Copied to clipboard!");
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [formatJson, tsOutput, showToast]);

  return (
    <div className="h-screen w-screen flex flex-col font-sans selection:bg-blue-200 selection:text-blue-900 dark:selection:bg-blue-900 dark:selection:text-blue-100 transition-colors duration-300 bg-gray-50 dark:bg-dark-bg overflow-hidden">
      <Header />
      
      <div className="flex flex-1 overflow-hidden relative">
        <Sidebar />
        
        <AnimatePresence mode="wait">
          {activeSidebarTab === 'history' && <HistoryPanel key="history" />}
          {activeSidebarTab === 'statistics' && <StatisticsPanel key="statistics" />}
          {activeSidebarTab === 'settings' && <SettingsPanel key="settings" />}
        </AnimatePresence>
        
        <div className="flex-1 flex flex-col relative overflow-hidden">
          <ErrorBanner />
          <Workspace />
        </div>
      </div>

      <Toast />
    </div>
  );
};

export default App;
