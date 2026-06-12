import React, { useState, useCallback, useMemo, useRef } from 'react';
import DefaultEditor from 'react-simple-code-editor';
const Editor = (DefaultEditor as any).default || DefaultEditor;
import Prism from 'prismjs';
import 'prismjs/components/prism-json';
import { useCompilerStore } from '../store/useCompilerStore';
import { FiFile, FiTrash2, FiAlignLeft, FiDatabase, FiList, FiUpload } from 'react-icons/fi';
import JsonTreeViewer from './JsonTreeViewer';

const JsonEditor: React.FC = () => {
  const { jsonInput, setJsonInput, formatJson, loadSample, clearWorkspace, error, showToast } = useCompilerStore();
  const [isDragging, setIsDragging] = useState(false);
  const [activeTab, setActiveTab] = useState<'raw' | 'tree'>('raw');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const highlight = (code: string) => {
    return Prism.languages.json ? Prism.highlight(code, Prism.languages.json, 'json') : code;
  };

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const handleFileUpload = useCallback((file: File) => {
    if (file.name.endsWith('.json') || file.type === "application/json" || file.type.includes("text")) {
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target && typeof event.target.result === 'string') {
          setJsonInput(event.target.result);
          showToast("JSON file loaded successfully!");
        }
      };
      reader.onerror = () => {
        showToast("Error reading file.");
      };
      reader.readAsText(file);
    } else {
      showToast("Invalid file type. Please upload a .json file.");
    }
  }, [setJsonInput, showToast]);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      handleFileUpload(e.dataTransfer.files[0]);
    }
  }, [handleFileUpload]);

  const handleFileChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      handleFileUpload(e.target.files[0]);
      // Reset input value so the same file can be uploaded again if needed
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  }, [handleFileUpload]);

  // Attempt to parse data for tree viewer without updating store error state
  const parsedData = useMemo(() => {
    if (!jsonInput.trim()) return null;
    try {
      return JSON.parse(jsonInput);
    } catch (e) {
      return null;
    }
  }, [jsonInput]);

  // Generate line numbers
  const lines = useMemo(() => {
    const lineCount = (jsonInput.match(/\n/g) || []).length + 1;
    return Array.from({ length: lineCount }, (_, i) => i + 1);
  }, [jsonInput]);

  return (
    <div className="flex flex-col h-full relative bg-white dark:bg-[#1a1d24]">
      {/* Tabs / Toolbar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between px-2 sm:px-4 py-2 bg-gray-50 dark:bg-[#1a1d24] border-b border-gray-200 dark:border-dark-border gap-2 sm:gap-0">
        <div className="flex items-center space-x-1">
          <button
            onClick={() => setActiveTab('raw')}
            className={`flex items-center space-x-1.5 px-3 py-1.5 text-xs font-medium rounded-lg transition-colors ${
              activeTab === 'raw' 
                ? 'bg-white dark:bg-[#2c313c] text-blue-600 dark:text-blue-400 shadow-sm border border-gray-200 dark:border-gray-700' 
                : 'text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 hover:bg-gray-200/50 dark:hover:bg-white/5 border border-transparent'
            }`}
          >
            <FiFile />
            <span>payload.json</span>
          </button>
          
          <button
            onClick={() => setActiveTab('tree')}
            disabled={!parsedData}
            className={`flex items-center space-x-1.5 px-3 py-1.5 text-xs font-medium rounded-lg transition-colors ${
              activeTab === 'tree' 
                ? 'bg-white dark:bg-[#2c313c] text-purple-600 dark:text-purple-400 shadow-sm border border-gray-200 dark:border-gray-700' 
                : 'text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 hover:bg-gray-200/50 dark:hover:bg-white/5 border border-transparent disabled:opacity-50 disabled:cursor-not-allowed'
            }`}
          >
            <FiList />
            <span>Tree View</span>
          </button>
        </div>
        
        <div className="flex items-center space-x-2">
          <input 
            type="file" 
            ref={fileInputRef} 
            onChange={handleFileChange} 
            accept=".json,application/json" 
            style={{ display: 'none' }}
          />
          <button
            onClick={() => {
              if (fileInputRef.current) {
                fileInputRef.current.click();
              }
            }}
            type="button"
            className="flex items-center space-x-1 px-3 py-1.5 text-[10px] sm:text-xs font-medium text-emerald-600 bg-emerald-100 rounded-md hover:bg-emerald-200 dark:text-emerald-400 dark:bg-emerald-900/30 dark:hover:bg-emerald-900/50 transition-colors cursor-pointer"
            title="Upload JSON File"
          >
            <FiUpload className="w-3.5 h-3.5" />
            <span>Upload</span>
          </button>
          <button
            onClick={loadSample}
            className="px-3 py-1.5 text-[10px] sm:text-xs font-medium text-blue-600 bg-blue-100 rounded-md hover:bg-blue-200 dark:text-blue-400 dark:bg-blue-900/30 dark:hover:bg-blue-900/50 transition-colors"
          >
            Sample
          </button>
          <button
            onClick={formatJson}
            className="p-1.5 text-gray-500 hover:text-gray-700 hover:bg-gray-200 rounded-md dark:text-gray-400 dark:hover:text-gray-200 dark:hover:bg-[#2c313c] transition-colors"
            title="Format JSON"
          >
            <FiAlignLeft className="w-4 h-4" />
          </button>
          <button
            onClick={clearWorkspace}
            className="p-1.5 text-red-500 hover:text-red-700 hover:bg-red-100 rounded-md dark:text-red-400 dark:hover:text-red-300 dark:hover:bg-red-900/30 transition-colors"
            title="Clear Workspace"
          >
            <FiTrash2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Editor Area */}
      <div 
        className={`flex-grow relative overflow-hidden bg-white dark:bg-dark-panel transition-colors ${isDragging ? 'ring-2 ring-inset ring-blue-500 bg-blue-50 dark:bg-blue-900/20' : ''}`}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
      >
        {activeTab === 'raw' ? (
          <div className="absolute inset-0 flex overflow-auto premium-scrollbar bg-white dark:bg-dark-panel">
            {/* Line Numbers */}
            <div 
              className="flex flex-col text-right text-gray-400 dark:text-gray-500 font-mono text-[14px] bg-gray-50 dark:bg-[#1e212b] border-r border-gray-200 dark:border-dark-border pt-4 pb-4 select-none min-h-full" 
              style={{ lineHeight: 1.5, minWidth: '48px' }}
            >
              {lines.map(line => (
                <div key={line} className="px-2">{line}</div>
              ))}
            </div>
            
            {/* Editor */}
            <Editor
              value={jsonInput}
              onValueChange={(code: string) => setJsonInput(code)}
              highlight={highlight}
              padding={16}
              style={{
                fontFamily: 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace',
                fontSize: 14,
                lineHeight: 1.5,
                minHeight: '100%',
              }}
              className="editor-container flex-1 outline-none"
              textareaClassName="focus:outline-none"
            />
          </div>
        ) : (
          <div className="absolute inset-0 overflow-hidden">
            <JsonTreeViewer data={parsedData} />
          </div>
        )}

        {jsonInput.length === 0 && activeTab === 'raw' && (
          <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none text-gray-400 dark:text-gray-500">
            <FiDatabase className="w-12 h-12 mb-3 opacity-50" />
            <span className="text-sm font-medium">Paste JSON, type, or drag & drop a file here</span>
          </div>
        )}
      </div>

      {/* Error Banner Inline */}
      {error && activeTab === 'raw' && (
        <div className="px-4 py-3 bg-red-50 dark:bg-red-900/20 border-t border-red-200 dark:border-red-800/50">
          <p className="text-xs text-red-600 dark:text-red-400 font-medium break-all">
             {error.message}
          </p>
          {(error.line !== undefined && error.column !== undefined) && (
            <p className="text-xs text-red-500 dark:text-red-500/80 mt-1">
              Line: {error.line} | Col: {error.column}
            </p>
          )}
        </div>
      )}
      
      {/* Drag overlay indicator */}
      {isDragging && (
        <div className="absolute inset-0 bg-blue-500/10 backdrop-blur-[1px] border-2 border-dashed border-blue-500 pointer-events-none z-10 flex items-center justify-center">
          <div className="bg-white dark:bg-dark-panel px-4 py-2 rounded-lg shadow-lg font-medium text-blue-600 dark:text-blue-400">
            Drop file to format
          </div>
        </div>
      )}
    </div>
  );
};

export default JsonEditor;
