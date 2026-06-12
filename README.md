# JSON to TypeScript Generator

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![React](https://img.shields.io/badge/React-19-blue.svg)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-8-purple.svg)](https://vite.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-38bdf8.svg)](https://tailwindcss.com/)

A premium, production-ready web application designed to transform raw JSON data into clean, strongly-typed TypeScript definitions instantly. Built on top of a customized compiler engine, it offers real-time conversion, formatting, telemetry diagnostics, and interactive visualization in a polished dashboard.

---

## 🚀 Features

- 📤 **Upload JSON File**: Directly load `.json` files from your device to instantly convert large objects.
- ⚡ **Load Sample JSON**: Access a built-in sample JSON structure to quickly preview the tool's output capability.
- 🎨 **Format JSON**: Clean up, beautify, and auto-indent minified or messy raw JSON inputs.
- ⚙️ **Generate TypeScript Interfaces**: Automatically compile JSON objects. Configure the output to your preference:
  - Choose between `interface` blocks or `type` aliases.
  - Enable/disable `export` statements.
  - Set all properties as optional.
  - Generate automatic JSDoc annotations to document key structures.
- 📋 **Copy Output**: Instantly copy generated TypeScript code to your clipboard with a single click.
- 💾 **Download TypeScript File**: Export the compiled TypeScript output as a `.ts` file download.
- 🔍 **JSON Validation**: Real-time parser check ensuring your input conforms to standard RFC 8259 JSON specifications.
- ⚠️ **Error Handling**: Detailed visual error banners highlighting syntax errors along with row coordinates.
- 📊 **Statistics Panel**: Telemetry display tracking parsing time, maximum nesting depth, total keys, and generated interfaces.
- 🌓 **Dark/Light Mode**: Smooth transitions between professional themes designed to reduce eye strain in any lighting condition.

---

## 🛠️ Tech Stack

- **React** (v19) - Declarative UI library for high-speed components
- **Vite** (v8) - Next-generation frontend build tooling and HMR
- **TypeScript** (v6) - Type safety across utility engines and UI handlers
- **Tailwind CSS** (v4) - Rapid styling configuration using design tokens
- **Zustand** (v5) - Lightweight state management with local-storage persistence
- **PrismJS** - Syntax highlighting for code inputs and output blocks
- **Framer Motion** (v12) - Smooth animations and transition triggers

---

## 📦 Installation

Ensure you have [Node.js](https://nodejs.org/) installed, then follow the instructions below:

1. **Clone the Repository**
   ```bash
   git clone https://github.com/sushantsingh0062-sudo/json-ts-converter.git
   cd json-ts-converter
   ```

2. **Install Dependencies**
   ```bash
   npm install
   ```

3. **Start Development Server**
   ```bash
   npm run dev
   ```
   Open your browser to `http://localhost:5173` to view the application.

4. **Build for Production**
   ```bash
   npm run build
   ```

---

## 🖥️ Usage Steps

1. **Provide Input**:
   - Type or paste your JSON directly into the editor.
   - OR click **Upload File** in the top action bar to load a local `.json` file.
   - OR click **Load Sample** to populate the editor with demo data.
2. **Format & Validate**: Click the **Format** button. If the JSON is invalid, a descriptive banner will highlight the parsing error and location.
3. **Configure Generation Settings**: Use the side Settings panel to adjust modifiers like Export syntax, Optional fields, Type/Interface output, or JSDoc generation.
4. **Retrieve TypeScript Code**: Click **Copy** to add types to your clipboard, or **Download** to save the types as a `.ts` file.

---

## 📂 Project Structure

```text
json-ts-converter/
├── public/                 # Static assets (favicons, manifest)
├── src/
│   ├── assets/             # Images and design resources
│   ├── components/         # UI Elements
│   │   ├── ErrorBanner.tsx      # Diagnostic alert for invalid JSON
│   │   ├── Footer.tsx           # Bottom copyright/info footer
│   │   ├── Header.tsx           # Global operations (theme toggle, sample, upload)
│   │   ├── HistoryDrawer.tsx    # Slide-out menu showing previous conversions
│   │   ├── HistoryPanel.tsx     # Desktop sidebar list of saved configurations
│   │   ├── JsonEditor.tsx       # Live JSON editor using Prism syntax highlight
│   │   ├── JsonTreeViewer.tsx   # Visual tree inspector for the input object
│   │   ├── OutputPanel.tsx      # Output viewport rendering compiled TS interfaces
│   │   ├── SettingsPanel.tsx    # Toggles for export flags, type formats, and JSDocs
│   │   ├── Sidebar.tsx          # Navigational panel
│   │   ├── StatisticsPanel.tsx  # Detailed data analytics display
│   │   ├── TelemetryHUD.tsx     # Quick performance tracker HUD
│   │   ├── Toast.tsx            # Micro-notifications for actions
│   │   └── Workspace.tsx        # Container arranging Panels & Editors
│   ├── store/              # Zustand global state management
│   │   └── useCompilerStore.ts  # Persists input, configuration, and history
│   ├── utils/              # Conversion algorithms
│   │   ├── generator.ts         # JSON schema analyzer & TypeScript formatter
│   │   └── parser.ts            # Fast schema validator & tokenizer
│   ├── App.css             # Main layout styles
│   ├── App.tsx             # Root template & routing entry point
│   ├── index.css           # Tailwind styles setup
│   └── main.tsx            # React virtual DOM mount node
├── eslint.config.js        # Lint settings
├── index.html              # Entry HTML index file
├── package.json            # Dependencies and scripts definitions
├── tsconfig.json           # Compiler rules
└── vite.config.ts          # Bundler & build settings
```

---

## 🔮 Future Improvements

- [ ] **JSON Schema Importer**: Support creating TypeScript models from pre-existing JSON schema definitions.
- [ ] **Support Multiple Target Languages**: Expand definitions format for Kotlin, Go Structs, Rust Structs, and Swift Models.
- [ ] **Dynamic Sub-interface Renaming**: Click individual components on the outputs viewer to change interface names dynamically.
- [ ] **Auto-Typing from API Endpoints**: Fetch directly from URLs and map API responses dynamically.
- [ ] **Enhanced Clipboard Watcher**: Automatically parse copied JSON upon app window refocus.

---

## 👤 Author

Developed with ❤️ by **[Sushant Singh](https://github.com/sushantsingh0062-sudo)**.

If you find this useful, feel free to check out my profile, open issues, or submit pull requests!
