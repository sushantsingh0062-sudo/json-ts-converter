import React from 'react';
import { Group, Panel, Separator } from 'react-resizable-panels';
import JsonEditor from './JsonEditor';
import OutputPanel from './OutputPanel';

const Workspace: React.FC = () => {
  return (
    <div className="flex-grow w-full h-full p-2 sm:p-4 md:p-6 lg:p-8 bg-gray-100/50 dark:bg-[#0f111a]">
      <Group orientation="horizontal" className="h-full w-full rounded-xl shadow-2xl overflow-hidden glass-panel border border-gray-200/50 dark:border-white/10">
        <Panel defaultSize={50} minSize={20} className="h-full bg-white dark:bg-dark-panel relative flex flex-col">
          <JsonEditor />
        </Panel>
        
        <Separator className="PanelResizeHandle" />
        
        <Panel defaultSize={50} minSize={20} className="h-full bg-white dark:bg-dark-panel relative flex flex-col">
          <OutputPanel />
        </Panel>
      </Group>
    </div>
  );
};

export default Workspace;
