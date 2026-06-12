export interface CompilerSettings {
  useTypeAlias: boolean;
  exportToggle: boolean;
  optionalFields: boolean;
  rootName: string;
  jsDoc: boolean;
}

export function generateTypeScript(data: any, settings: CompilerSettings): string {
  if (data === null || data === undefined) return '';

  const interfaces: Map<string, string> = new Map();
  const rootName = settings.rootName || 'RootObject';
  
  function getTypeName(value: any, key: string): string {
    if (value === null) return 'any';
    
    const type = typeof value;
    if (type === 'string' || type === 'number' || type === 'boolean') {
      return type;
    }
    
    if (Array.isArray(value)) {
      if (value.length === 0) return 'any[]';
      
      // Find all types in array
      const types = new Set<string>();
      for (const item of value) {
        if (item === null) continue;
        const itemType = typeof item;
        if (itemType === 'object' && !Array.isArray(item)) {
           const interfaceName = toPascalCase(key) + 'Item';
           processObject(item, interfaceName); // We could merge objects here in a more robust generator
           types.add(interfaceName);
        } else if (Array.isArray(item)) {
            types.add('any[]'); // Simplifying deeply nested arrays for now
        } else {
            types.add(itemType);
        }
      }
      
      if (types.size === 0) return 'any[]';
      if (types.size === 1) return `${Array.from(types)[0]}[]`;
      return `(${Array.from(types).join(' | ')})[]`;
    }
    
    if (type === 'object') {
      const interfaceName = toPascalCase(key);
      processObject(value, interfaceName);
      return interfaceName;
    }
    
    return 'any';
  }

  // Very basic object merging for objects with the same name
  const existingObjects = new Map<string, any>();

  function processObject(obj: any, name: string) {
    if (existingObjects.has(name)) {
        // Merge keys from new object into existing
        const existing = existingObjects.get(name);
        for(const key of Object.keys(obj)) {
            if(!(key in existing)) {
                existing[key] = obj[key];
            } else if (obj[key] !== null && typeof obj[key] === 'object' && !Array.isArray(obj[key])) {
                 // deep merge simply
                 existing[key] = {...existing[key], ...obj[key]};
            }
        }
        return;
    } else {
        existingObjects.set(name, {...obj});
    }
  }

  function toPascalCase(str: string): string {
    return str
      .replace(/[-_ ]+(.)?/g, (_, c) => (c ? c.toUpperCase() : ''))
      .replace(/^(.)/, c => c.toUpperCase()) || 'Unnamed';
  }

  if (Array.isArray(data)) {
      const interfaceName = rootName + 'Item';
      if (data.length > 0 && typeof data[0] === 'object' && data[0] !== null) {
         // Merge all objects in the root array
         const mergedObj = {};
         for (const item of data) {
             if (typeof item === 'object' && item !== null && !Array.isArray(item)) {
                 Object.assign(mergedObj, item);
             }
         }
         processObject(mergedObj, interfaceName);
      }
      // generate strings
  } else if (typeof data === 'object') {
      processObject(data, rootName);
  } else {
      return '';
  }

  // Generate output strings from existingObjects map
  for (const [name, obj] of existingObjects.entries()) {
      let result = '';
      if (settings.jsDoc) {
        result += `/**\n * ${name} structure\n */\n`;
      }
      
      const exportStr = settings.exportToggle ? 'export ' : '';
      const declType = settings.useTypeAlias ? 'type' : 'interface';
      const assignStr = settings.useTypeAlias ? ' = ' : ' ';
      
      result += `${exportStr}${declType} ${name}${assignStr}{\n`;
      
      for (const [key, value] of Object.entries(obj)) {
        const optionalStr = settings.optionalFields ? '?' : '';
        const typeName = getTypeName(value, key);
        
        const safeKey = /^[a-zA-Z_$][a-zA-Z0-9_$]*$/.test(key) ? key : `"${key}"`;
        
        result += `  ${safeKey}${optionalStr}: ${typeName};\n`;
      }
      
      result += `}\n`;
      interfaces.set(name, result);
  }

  let finalOutput = Array.from(interfaces.values()).reverse().join('\n');
  if (Array.isArray(data)) {
     finalOutput += `\n${settings.exportToggle ? 'export ' : ''}type ${rootName} = ${rootName}Item[];\n`;
  }
  return finalOutput;
}
