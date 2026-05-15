import { Issue, Complexity } from '../types/refactor.types';

export class AnalyzerService {
  public analyzeCode(code: string): { issues: Issue[], complexity: Complexity } {
    const issues: Issue[] = [];
    const lines = code.split('\n');
    let maxNestingDepth = 0;
    let duplicateLines = 0;
    let functionCount = 0;
    
    // Basic analysis logic
    const linesSet = new Set<string>();

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];
      const trimmed = line.trim();

      // Duplicate detection
      if (trimmed.length > 10) {
        if (linesSet.has(trimmed)) {
          duplicateLines++;
        } else {
          linesSet.add(trimmed);
        }
      }

      // Deep nesting detection (simple heuristic based on braces or indentation)
      const openBraces = (line.match(/\{/g) || []).length;
      const closeBraces = (line.match(/\}/g) || []).length;
      const depth = (line.match(/^[ \t]*/)?.[0].length || 0) / 2; // rough estimate
      if (depth > maxNestingDepth) {
        maxNestingDepth = Math.floor(depth);
      }

      if (trimmed.startsWith('function ') || trimmed.includes('=>') || trimmed.includes('def ')) {
        functionCount++;
      }

      // Variable names
      if (/\b(x|y|z|a|b|u|data)\b/.test(trimmed) && (trimmed.includes('let ') || trimmed.includes('const ') || trimmed.includes('var ') || trimmed.includes('function'))) {
        issues.push({
          type: 'Poor Naming',
          severity: 'medium',
          description: `Poor variable name detected in this line. Avoid using single letters or overly generic names like 'data'.`,
          lineHint: `Around line ${i + 1}`
        });
      }

      // console.log usage
      if (trimmed.includes('console.log')) {
        issues.push({
          type: 'Debug Code Leftover',
          severity: 'low',
          description: `console.log statement found. Debugging code should be removed in production.`,
          lineHint: `Around line ${i + 1}`
        });
      }

      // Magic numbers
      if (/\b\d+\b/.test(trimmed) && !trimmed.includes('0') && !trimmed.includes('1') && !trimmed.includes('let') && !trimmed.includes('const') && !trimmed.includes('=')) {
         // simple heuristic for magic numbers in logic
         if(trimmed.includes('if') || trimmed.includes('return')) {
            if (/\b\d+\b/.test(trimmed)) {
                // Not the best regex, but simple for MVP
                if (!issues.find(i => i.type === 'Magic Number')) {
                  issues.push({
                      type: 'Magic Number',
                      severity: 'medium',
                      description: `Hardcoded magic number detected. Consider extracting it to a named constant.`,
                      lineHint: `Around line ${i + 1}`
                  });
                }
            }
         }
      }
      
      // empty catch
      if (trimmed.includes('catch') && (lines[i+1]?.trim() === '}')) {
         issues.push({
            type: 'Empty Catch Block',
            severity: 'high',
            description: `Empty catch block detected. Errors should be handled or logged.`,
            lineHint: `Around line ${i + 1}`
        });
      }

      // TODO comments
      if (trimmed.includes('// TODO') || trimmed.includes('# TODO')) {
          issues.push({
            type: 'Unresolved TODO',
            severity: 'low',
            description: `TODO comment found.`,
            lineHint: `Around line ${i + 1}`
        });
      }
    }

    if (maxNestingDepth > 3) {
      issues.push({
        type: 'Deep Nesting',
        severity: 'high',
        description: `Deeply nested logic detected (depth ${maxNestingDepth}). Use guard clauses or extract methods to flatten logic.`,
        lineHint: `Overall file`
      });
    }

    if (lines.length > 50) {
      issues.push({
        type: 'Large Function/File',
        severity: 'medium',
        description: `Code snippet is quite long. Consider breaking it down.`,
        lineHint: `Overall file`
      });
    }

    if (duplicateLines > 0) {
       issues.push({
        type: 'Code Duplication',
        severity: 'medium',
        description: `Found roughly ${duplicateLines} duplicated lines of logic.`,
        lineHint: `Overall file`
      });
    }

    // Missing error handling heuristic
    if (!code.includes('try') && !code.includes('catch') && !code.includes('throw') && !code.includes('Error')) {
       issues.push({
        type: 'Missing Error Handling',
        severity: 'medium',
        description: `No explicit error handling (try/catch/throw) detected in the code.`,
        lineHint: `Overall file`
      });
    }

    let complexityLevel: "low" | "medium" | "high" = 'low';
    if (maxNestingDepth > 4 || duplicateLines > 5 || lines.length > 100) complexityLevel = 'high';
    else if (maxNestingDepth > 2 || duplicateLines > 0 || lines.length > 30) complexityLevel = 'medium';

    return {
      issues,
      complexity: {
        linesOfCode: lines.length,
        functionCount: Math.max(1, functionCount),
        maxNestingDepth,
        duplicateLines,
        complexityLevel
      }
    };
  }
}
