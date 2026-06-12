import React from 'react';
import { useCompilerStore } from '../store/useCompilerStore';
import { FiActivity } from 'react-icons/fi';
import { LineChart, Line, XAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { motion } from 'framer-motion';
const StatisticsPanel = () => {
  const {
    history,
    telemetry
  } = useCompilerStore();
  const chartData = [...history].reverse().map((item, index) => ({
    name: `T-${history.length - index}`,
    time: item.telemetry?.parseTime || 0,
    keys: item.telemetry?.totalKeys || 0
  }));
  return <motion.div initial={{
    opacity: 0,
    x: -20
  }} animate={{
    opacity: 1,
    x: 0
  }} exit={{
    opacity: 0,
    x: -20
  }} className="absolute md:relative z-10 flex flex-col h-full bg-[#fcfcfc] dark:bg-[#1a1d24] border-r border-gray-200 dark:border-dark-border w-72 shrink-0 shadow-xl md:shadow-sm">
      <div className="flex items-center space-x-2 px-5 py-4 border-b border-gray-200 dark:border-dark-border">
        <FiActivity className="w-4 h-4 text-green-500" />
        <h2 className="font-semibold text-sm text-gray-700 dark:text-gray-300 uppercase tracking-wider">Statistics</h2>
      </div>

      <div className="flex-grow overflow-y-auto p-4 space-y-6 premium-scrollbar">
        {/* Current Telemetry */}
        <div className="space-y-3">
          <h3 className="text-xs font-bold text-gray-500 uppercase">Current Payload</h3>
          
          <div className="grid grid-cols-2 gap-3">
            <div className="glass-card rounded-lg p-3">
              <div className="text-[10px] text-gray-500 dark:text-gray-400 uppercase font-semibold">Total Keys</div>
              <div className="text-xl font-bold text-gray-800 dark:text-gray-200">{telemetry.totalKeys}</div>
            </div>
            <div className="glass-card rounded-lg p-3">
              <div className="text-[10px] text-gray-500 dark:text-gray-400 uppercase font-semibold">Interfaces</div>
              <div className="text-xl font-bold text-blue-600 dark:text-blue-400">{telemetry.totalInterfaces}</div>
            </div>
            <div className="glass-card rounded-lg p-3">
              <div className="text-[10px] text-gray-500 dark:text-gray-400 uppercase font-semibold">Max Depth</div>
              <div className="text-xl font-bold text-purple-600 dark:text-purple-400">{telemetry.nestingDepth}</div>
            </div>
            <div className="glass-card rounded-lg p-3">
              <div className="text-[10px] text-gray-500 dark:text-gray-400 uppercase font-semibold">Parse Time</div>
              <div className="text-xl font-bold text-green-600 dark:text-green-400">{telemetry.parseTime}ms</div>
            </div>
          </div>
        </div>

        {/* Charts */}
        {chartData.length > 1 && <div className="space-y-3">
            <h3 className="text-xs font-bold text-gray-500 uppercase">Performance History</h3>
            
            <div className="glass-card rounded-lg p-3 h-32">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={chartData}>
                  <XAxis dataKey="name" hide />
                  <Tooltip contentStyle={{
                backgroundColor: '#1a1d24',
                border: 'none',
                borderRadius: '8px',
                color: '#fff',
                fontSize: '12px'
              }} itemStyle={{
                color: '#60a5fa'
              }} />
                  <Line type="monotone" dataKey="time" stroke="#3b82f6" strokeWidth={2} dot={{
                r: 3
              }} activeDot={{
                r: 5
              }} />
                </LineChart>
              </ResponsiveContainer>
              <div className="text-[10px] text-center text-gray-500 mt-1">Parse Time (ms)</div>
            </div>

            <div className="glass-card rounded-lg p-3 h-32">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={chartData}>
                  <XAxis dataKey="name" hide />
                  <Tooltip contentStyle={{
                backgroundColor: '#1a1d24',
                border: 'none',
                borderRadius: '8px',
                color: '#fff',
                fontSize: '12px'
              }} itemStyle={{
                color: '#a78bfa'
              }} />
                  <Line type="monotone" dataKey="keys" stroke="#8b5cf6" strokeWidth={2} dot={{
                r: 3
              }} activeDot={{
                r: 5
              }} />
                </LineChart>
              </ResponsiveContainer>
              <div className="text-[10px] text-center text-gray-500 mt-1">Complexity (Keys)</div>
            </div>
          </div>}
      </div>
    </motion.div>;
};
export default StatisticsPanel;