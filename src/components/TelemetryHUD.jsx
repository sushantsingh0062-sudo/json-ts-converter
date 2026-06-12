import React from 'react';
import { useCompilerStore } from '../store/useCompilerStore';
import { FiActivity, FiKey, FiBox, FiLayers, FiClock } from 'react-icons/fi';
const TelemetryHUD = () => {
  const {
    telemetry,
    error
  } = useCompilerStore();
  const metrics = [{
    label: 'Total Keys',
    value: telemetry.totalKeys,
    icon: <FiKey className="w-4 h-4" />,
    color: 'text-blue-500'
  }, {
    label: 'Interfaces',
    value: telemetry.totalInterfaces,
    icon: <FiBox className="w-4 h-4" />,
    color: 'text-purple-500'
  }, {
    label: 'Max Depth',
    value: telemetry.nestingDepth,
    icon: <FiLayers className="w-4 h-4" />,
    color: 'text-green-500'
  }, {
    label: 'Parse Time',
    value: `${telemetry.parseTime}ms`,
    icon: <FiClock className="w-4 h-4" />,
    color: 'text-orange-500'
  }];
  return <div className="glass-panel rounded-xl shadow-lg border border-gray-200 dark:border-dark-border p-5">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-2">
          <FiActivity className="text-gray-500 dark:text-gray-400" />
          <h3 className="font-semibold text-gray-800 dark:text-gray-200">Telemetry Dashboard</h3>
        </div>
        <div className="flex items-center">
          <div className={`w-2.5 h-2.5 rounded-full ${error ? 'bg-red-500 animate-pulse' : 'bg-green-500'} mr-2`}></div>
          <span className="text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
            {error ? 'Error' : 'Ready'}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {metrics.map((metric, idx) => <div key={idx} className="flex flex-col p-3 bg-gray-50 dark:bg-[#1a1d24] rounded-lg border border-gray-100 dark:border-[#2c313c]">
            <div className="flex items-center space-x-2 mb-1">
              <span className={metric.color}>{metric.icon}</span>
              <span className="text-xs text-gray-500 dark:text-gray-400 font-medium">{metric.label}</span>
            </div>
            <span className="text-xl font-bold text-gray-800 dark:text-gray-100">{metric.value}</span>
          </div>)}
      </div>
    </div>;
};
export default TelemetryHUD;