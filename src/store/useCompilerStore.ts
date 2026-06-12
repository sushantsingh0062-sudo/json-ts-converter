import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { parseJson } from '../utils/parser';
import type { Telemetry } from '../utils/parser';
import { generateTypeScript } from '../utils/generator';
import type { CompilerSettings } from '../utils/generator';

export interface HistoryItem {
  id: string;
  timestamp: number;
  json: string;
  tsOutput: string;
  telemetry: Telemetry;
}

interface AppState {
  jsonInput: string;
  tsOutput: string;
  error: { message: string; line?: number; column?: number } | null;
  theme: 'light' | 'dark';
  telemetry: Telemetry;
  settings: CompilerSettings;
  history: HistoryItem[];
  toastMessage: string | null;
  activeSidebarTab: 'history' | 'statistics' | 'settings' | null;

  setJsonInput: (input: string) => void;
  updateSettings: (settings: Partial<CompilerSettings>) => void;
  toggleTheme: () => void;
  clearWorkspace: () => void;
  formatJson: () => void;
  loadSample: () => void;
  showToast: (message: string) => void;
  hideToast: () => void;
  loadHistory: (item: HistoryItem) => void;
  clearHistory: () => void;
  setActiveSidebarTab: (tab: 'history' | 'statistics' | 'settings' | null) => void;
}

const defaultSettings: CompilerSettings = {
  useTypeAlias: false,
  exportToggle: true,
  optionalFields: false,
  rootName: 'RootObject',
  jsDoc: false,
};

const defaultTelemetry: Telemetry = {
  totalKeys: 0,
  totalInterfaces: 0,
  nestingDepth: 0,
  parseTime: 0,
};

const sampleJson = `{
  "id": 123,
  "name": "Jane Doe",
  "isActive": true,
  "roles": ["admin", "editor"],
  "address": {
    "street": "123 Main St",
    "city": "Anytown",
    "country": "USA"
  },
  "metadata": null,
  "history": [
    {
      "date": "2023-01-01",
      "action": "login"
    }
  ]
}`;

export const useCompilerStore = create<AppState>()(
  persist(
    (set, get) => ({
      jsonInput: '',
      tsOutput: '',
      error: null,
      theme: 'dark',
      telemetry: defaultTelemetry,
      settings: defaultSettings,
      history: [],
      toastMessage: null,
      activeSidebarTab: null,

      setJsonInput: (input: string) => {
        const { valid, data, error, telemetry } = parseJson(input);
        
        let tsOutput = '';
        if (valid && data !== null) {
          try {
            tsOutput = generateTypeScript(data, get().settings);
            
            // Add to history (debounced manually or just add if diff from last)
            const currentHistory = get().history;
            if (currentHistory.length === 0 || currentHistory[0].json !== input) {
               const newItem: HistoryItem = {
                 id: Date.now().toString(),
                 timestamp: Date.now(),
                 json: input,
                 tsOutput,
                 telemetry
               };
               set({ history: [newItem, ...currentHistory].slice(0, 10) });
            }
          } catch (e: any) {
            console.error(e);
          }
        } else if (!valid && input.trim() !== '') {
           tsOutput = '// Invalid JSON input';
        }

        set({
          jsonInput: input,
          error: error,
          telemetry: telemetry,
          tsOutput: tsOutput
        });
      },

      updateSettings: (newSettings: Partial<CompilerSettings>) => {
        set((state) => {
          const settings = { ...state.settings, ...newSettings };
          const { valid, data } = parseJson(state.jsonInput);
          
          let tsOutput = state.tsOutput;
          if (valid && data !== null) {
             tsOutput = generateTypeScript(data, settings);
          }
          
          return { settings, tsOutput };
        });
      },

      toggleTheme: () => {
        set((state) => ({ theme: state.theme === 'light' ? 'dark' : 'light' }));
      },

      clearWorkspace: () => {
        set({
          jsonInput: '',
          tsOutput: '',
          error: null,
          telemetry: defaultTelemetry,
        });
      },

      formatJson: () => {
        set((state) => {
           try {
             if (!state.jsonInput.trim()) return state;
             const parsed = JSON.parse(state.jsonInput);
             return { jsonInput: JSON.stringify(parsed, null, 2) };
           } catch {
             return state;
           }
        });
      },

      loadSample: () => {
        get().setJsonInput(sampleJson);
      },

      showToast: (message: string) => {
        set({ toastMessage: message });
        setTimeout(() => {
          if (get().toastMessage === message) {
            set({ toastMessage: null });
          }
        }, 3000);
      },

      hideToast: () => set({ toastMessage: null }),

      loadHistory: (item: HistoryItem) => {
         const { valid, telemetry } = parseJson(item.json);
         set({
           jsonInput: item.json,
           tsOutput: item.tsOutput,
           error: null,
           telemetry: valid ? telemetry : defaultTelemetry
         });
         get().showToast("History loaded!");
      },

      clearHistory: () => set({ history: [] }),
      
      setActiveSidebarTab: (tab) => set({ activeSidebarTab: tab }),
    }),
    {
      name: 'json-ts-storage',
      partialize: (state) => ({
        jsonInput: state.jsonInput,
        tsOutput: state.tsOutput,
        settings: state.settings,
        theme: state.theme,
        history: state.history,
        activeSidebarTab: state.activeSidebarTab,
      }),
    }
  )
);
