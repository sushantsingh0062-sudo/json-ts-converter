# JSON to TypeScript Interface Code Transformer

A premium, production-ready ReactJS application designed to transform JSON objects into fully typed TypeScript interfaces on the fly. 

## Features
- **Real-time Conversion**: Instantly converts JSON inputs to TypeScript definitions.
- **Robust Parsing Engine**: Handles nested objects, arrays, null values, and mixed data types.
- **Compiler Configuration**: Toggle between `interface` and `type alias`, optional fields, JSDoc generation, and export modifiers.
- **Telemetry Dashboard**: Tracks total keys, generated interfaces, maximum nesting depth, and parse time.
- **Syntax Highlighting**: Beautifully highlighted code editing with PrismJS.
- **Persistent State**: Workspace saves automatically using LocalStorage (Zustand persist).
- **Dark & Light Themes**: Professional aesthetic inspired by modern developer tools.
- **Responsive Layout**: Works cleanly on desktop and larger tablets.

## Tech Stack
- React 18 (Vite)
- TypeScript
- Zustand (State Management)
- Tailwind CSS (Styling)
- PrismJS & react-simple-code-editor (Syntax Highlighting)
- React Icons

## Getting Started

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Run the Development Server**
   ```bash
   npm run dev
   ```

3. **Build for Production**
   ```bash
   npm run build
   ```

## Architecture

- `src/components/`: Modular React UI components (Editor, HUD, Settings, Panels).
- `src/utils/`: Core parsing and TS generation logic isolated from the UI.
- `src/store/`: Zustand state management handling all compiler and workspace state.
