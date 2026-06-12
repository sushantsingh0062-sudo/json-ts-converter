import React, { useState, useMemo } from 'react';
import DefaultEditor from 'react-simple-code-editor';
const Editor = (DefaultEditor as any).default || DefaultEditor;
import Prism from 'prismjs';
import 'prismjs/components/prism-javascript';
import 'prismjs/components/prism-typescript';
import { useCompilerStore } from '../store/useCompilerStore';
import { FiDownload, FiCopy, FiCheck, FiCode } from 'react-icons/fi';

const OutputPanel: React.FC = () => {
  const { tsOutput, settings, showToast } = useCompilerStore();
  const [copied, setCopied] = useState(false);
  const [customFilename, setCustomFilename] = useState('');

  // Generate line numbers
  const lines = useMemo(() => {
    const lineCount = (tsOutput.match(/\n/g) || []).length + 1;
    return Array.from({ length: lineCount }, (_, i) => i + 1);
  }, [tsOutput]);

  const highlight = (code: string) => {
    return Prism.languages.typescript ? Prism.highlight(code, Prism.languages.typescript, 'typescript') : code;
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(tsOutput);
    setCopied(true);
    showToast("Copied to clipboard!");
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    const blob = new Blob([tsOutput], { type: 'text/typescript' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    
    const finalName = customFilename.trim() || settings.rootName || 'types';
    a.download = finalName.endsWith('.ts') ? finalName : `${finalName}.ts`;
    
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    showToast(`Downloaded ${a.download}`);
  };

  return (
    <div className="flex flex-col h-full bg-[#f8f9fa] dark:bg-[#1a1d24] relative">
      {/* Toolbar */}
      <div className="flex items-center justify-between px-4 py-3 bg-gray-50 dark:bg-[#1a1d24] border-b border-gray-200 dark:border-dark-border">
        <div className="flex items-center space-x-2">
          <FiCode className="text-purple-500" />
          <h2 className="font-semibold text-sm text-gray-700 dark:text-gray-300 uppercase tracking-wider hidden sm:block">TypeScript Output</h2>
        </div>
        <div className="flex items-center space-x-2">
          <input
            type="text"
            placeholder="filename.ts"
            value={customFilename}
            onChange={(e) => setCustomFilename(e.target.value)}
            disabled={!tsOutput}
            className="hidden sm:block px-2 py-1 text-xs border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-[#1e212b] text-gray-700 dark:text-gray-300 placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-purple-500 disabled:opacity-50"
          />
          <button
            onClick={handleCopy}
            disabled={!tsOutput}
            className="flex items-center space-x-1 px-3 py-1 text-xs font-medium text-gray-700 bg-gray-200 rounded-md hover:bg-gray-300 dark:text-gray-200 dark:bg-[#2c313c] dark:hover:bg-[#3b404d] disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            {copied ? <FiCheck className="text-green-500" /> : <FiCopy />}
            <span>{copied ? 'Copied!' : 'Copy'}</span>
          </button>
          <button
            onClick={handleDownload}
            disabled={!tsOutput}
            className="flex items-center space-x-1 px-3 py-1 text-xs font-medium text-purple-600 bg-purple-100 rounded-md hover:bg-purple-200 dark:text-purple-400 dark:bg-purple-900/30 dark:hover:bg-purple-900/50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            <FiDownload />
            <span>Download</span>
          </button>
        </div>
      </div>

      {/* Output Area */}
      <div className="absolute inset-0 top-[49px] flex overflow-auto premium-scrollbar bg-[#f8f9fa] dark:bg-[#1e212b]">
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
          value={tsOutput}
          onValueChange={() => {}} // Read-only conceptually, but Editor requires it
          highlight={highlight}
          padding={16}
          style={{
            fontFamily: 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace',
            fontSize: 14,
            lineHeight: 1.5,
            minHeight: '100%',
          }}
          className="editor-container flex-1 outline-none read-only-editor"
          textareaClassName="focus:outline-none"
          disabled={true}
        />
        {!tsOutput && (
          <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none text-gray-400 dark:text-gray-500">
             <FiCode className="w-12 h-12 mb-3 opacity-50" />
            <span className="text-sm font-medium">Valid TypeScript will appear here</span>
          </div>
        )}
      </div>
    </div>
  );
};

export default OutputPanel;
