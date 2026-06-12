import React, { useState } from 'react';
import { FiChevronRight, FiChevronDown } from 'react-icons/fi';

interface JsonNodeProps {
  label: string;
  value: any;
  isLast: boolean;
  depth?: number;
}

const JsonNode: React.FC<JsonNodeProps> = ({ label, value, isLast, depth = 0 }) => {
  const [expanded, setExpanded] = useState(depth < 2);
  const isObject = value !== null && typeof value === 'object';
  const isArray = Array.isArray(value);

  const toggle = () => setExpanded(!expanded);

  const renderValue = () => {
    if (value === null) return <span className="text-gray-500">null</span>;
    if (typeof value === 'boolean') return <span className="text-purple-500 dark:text-purple-400">{value ? 'true' : 'false'}</span>;
    if (typeof value === 'number') return <span className="text-orange-500 dark:text-orange-400">{value}</span>;
    if (typeof value === 'string') return <span className="text-green-600 dark:text-green-400">"{value}"</span>;
    
    if (isArray) return <span className="text-gray-500">Array({value.length})</span>;
    if (isObject) return <span className="text-gray-500">{'{'} ... {'}'}</span>;
    
    return <span>{String(value)}</span>;
  };

  if (!isObject) {
    return (
      <div className="flex font-mono text-[13px] py-0.5 hover:bg-gray-100 dark:hover:bg-white/5 px-1 rounded">
        <span className="text-blue-600 dark:text-blue-400 mr-1">"{label}":</span>
        {renderValue()}
        {!isLast && <span className="text-gray-500">,</span>}
      </div>
    );
  }

  const keys = Object.keys(value);

  return (
    <div className="font-mono text-[13px]">
      <div 
        className="flex items-center py-0.5 hover:bg-gray-100 dark:hover:bg-white/5 px-1 rounded cursor-pointer select-none"
        onClick={toggle}
      >
        <span className="text-gray-400 mr-1 flex items-center">
          {expanded ? <FiChevronDown className="w-3 h-3" /> : <FiChevronRight className="w-3 h-3" />}
        </span>
        {label ? <><span className="text-blue-600 dark:text-blue-400">"{label}"</span><span className="mr-1">:</span></> : null}
        
        {isArray ? (
          <span className="text-gray-600 dark:text-gray-400">[</span>
        ) : (
          <span className="text-gray-600 dark:text-gray-400">{'{'}</span>
        )}
        
        {!expanded && (
          <span className="text-gray-500 ml-1">
            {isArray ? `${value.length} items ]` : `${keys.length} keys }`}
            {!isLast && ','}
          </span>
        )}
      </div>
      
      {expanded && (
        <div className="border-l border-gray-200 dark:border-gray-700 ml-3 pl-3">
          {keys.map((key, index) => (
            <JsonNode 
              key={key} 
              label={isArray ? '' : key} 
              value={value[key as keyof typeof value]} 
              isLast={index === keys.length - 1} 
              depth={depth + 1}
            />
          ))}
        </div>
      )}
      
      {expanded && (
        <div className="py-0.5 px-1 ml-1 text-gray-600 dark:text-gray-400">
          {isArray ? ']' : '}'}
          {!isLast && ','}
        </div>
      )}
    </div>
  );
};

interface JsonTreeViewerProps {
  data: any;
}

const JsonTreeViewer: React.FC<JsonTreeViewerProps> = ({ data }) => {
  if (!data) return null;
  
  return (
    <div className="p-4 bg-[#f8f9fa] dark:bg-[#1e212b] rounded-lg overflow-auto h-full premium-scrollbar">
      <JsonNode label="" value={data} isLast={true} />
    </div>
  );
};

export default JsonTreeViewer;
