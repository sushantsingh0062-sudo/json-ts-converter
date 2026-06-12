export interface Telemetry {
  totalKeys: number;
  totalInterfaces: number;
  nestingDepth: number;
  parseTime: number;
}

export function parseJson(jsonString: string): { valid: boolean; data: any; error: { message: string; line?: number; column?: number } | null; telemetry: Telemetry } {
  const start = performance.now();
  let data = null;
  let error: { message: string; line?: number; column?: number } | null = null;
  let valid = false;
  const telemetry: Telemetry = {
    totalKeys: 0,
    totalInterfaces: 0,
    nestingDepth: 0,
    parseTime: 0
  };

  if (!jsonString.trim()) {
    return { valid: true, data: null, error: null, telemetry };
  }

  try {
    data = JSON.parse(jsonString);
    valid = true;
    
    // Calculate telemetry
    const { keys, depth, interfaces } = analyzeStructure(data, 1);
    telemetry.totalKeys = keys;
    telemetry.nestingDepth = data && typeof data === 'object' ? depth : 0;
    telemetry.totalInterfaces = interfaces + (data !== null && typeof data === 'object' && !Array.isArray(data) ? 1 : 0);
  } catch (err: any) {
    valid = false;
    let line = undefined;
    let column = undefined;
    
    // Attempt to parse line and column from error message
    const match = err.message.match(/at position (\d+)/);
    if (match) {
      const pos = parseInt(match[1], 10);
      const upToPos = jsonString.substring(0, pos);
      const lines = upToPos.split('\n');
      line = lines.length;
      // Strip carriage returns to ensure visual column matches editor cursor
      column = lines[lines.length - 1].replace(/\r/g, '').length + 1;
    }
    
    error = { message: err.message, line, column };
  }

  telemetry.parseTime = parseFloat((performance.now() - start).toFixed(2));
  return { valid, data, error, telemetry };
}

function analyzeStructure(obj: any, currentDepth: number): { keys: number, depth: number, interfaces: number } {
  let keys = 0;
  let depth = currentDepth;
  let interfaces = 0;

  if (obj && typeof obj === 'object' && !Array.isArray(obj)) {
    const objectKeys = Object.keys(obj);
    keys += objectKeys.length;
    for (const key of objectKeys) {
      if (obj[key] && typeof obj[key] === 'object') {
        if (!Array.isArray(obj[key])) {
          interfaces++;
        }
        const childStats = analyzeStructure(obj[key], currentDepth + 1);
        keys += childStats.keys;
        depth = Math.max(depth, childStats.depth);
        interfaces += childStats.interfaces;
      }
    }
  } else if (Array.isArray(obj) && obj.length > 0) {
    // Check elements for structure. We'll simplify by checking the first object in array
    const firstObj = obj.find(item => item && typeof item === 'object' && !Array.isArray(item));
    if (firstObj) {
        interfaces++;
        const childStats = analyzeStructure(firstObj, currentDepth + 1);
        keys += childStats.keys;
        depth = Math.max(depth, childStats.depth);
        interfaces += childStats.interfaces;
    }
  }

  return { keys, depth, interfaces };
}
