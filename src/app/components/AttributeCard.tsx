import { useState, useRef, useEffect } from 'react';
import { ChevronDown, ChevronUp, Plus, X, Save, GripVertical } from 'lucide-react';
import { useDrag, useDrop } from 'react-dnd';
import { AttributeMapping, RuleOperation, PerAttributeCondition } from './types';
import { SearchableSelect } from './SearchableSelect';
import { Checkbox } from './ui/checkbox';
import { DropdownButton } from './ui/DropdownButton';
import { Variable } from './ui/variable';

interface AttributeCardProps {
  attribute: AttributeMapping;
  inheritedPreview?: string; // Preview from parent rule set
  inheritedFromRuleSetName?: string; // Name of the immediate parent rule set
  onOverride: () => void;
  onRevert: () => void;
  onUpdate: (updates: Partial<AttributeMapping>) => void;
  onDelete: () => void;
  availableInputs: { value: string; label: string; category?: string }[];
  availableApps: string[];
  isDefaultRuleSet?: boolean; // True if this is the Default rule set (no parent)
}

export function AttributeCard({
  attribute,
  inheritedPreview,
  inheritedFromRuleSetName,
  onOverride,
  onRevert,
  onUpdate,
  onDelete,
  availableInputs,
  availableApps,
  isDefaultRuleSet = false
}: AttributeCardProps) {
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [configMode, setConfigMode] = useState<'guided' | 'advanced'>('guided');
  const [expression, setExpression] = useState('');
  const [showConversionWarning, setShowConversionWarning] = useState(false);
  const [savedSnapshot, setSavedSnapshot] = useState<string>(
    attribute.isSaved ? JSON.stringify(attribute) : ''
  );

  // Validation state
  const [syntaxErrors, setSyntaxErrors] = useState<Array<{ type: string; message: string; suggestion?: string; severity?: string }>>([]);

  // Autocomplete state
  const [autocompleteOpen, setAutocompleteOpen] = useState(false);
  const [autocompleteType, setAutocompleteType] = useState<'identity' | 'service' | null>(null);
  const [autocompletePartial, setAutocompletePartial] = useState('');
  const [autocompleteSelectedIndex, setAutocompleteSelectedIndex] = useState(0);
  const [autocompleteCursorPos, setAutocompleteCursorPos] = useState(0);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const hasUnsavedChanges = attribute.isSaved && savedSnapshot !== JSON.stringify({ ...attribute, isSaved: attribute.isSaved, lastSaved: attribute.lastSaved });

  // Helper: Calculate Levenshtein distance between two strings
  const getEditDistance = (str1: string, str2: string): number => {
    const m = str1.length;
    const n = str2.length;
    const dp = Array(m + 1).fill(null).map(() => Array(n + 1).fill(0));
    
    for (let i = 0; i <= m; i++) dp[i][0] = i;
    for (let j = 0; j <= n; j++) dp[0][j] = j;
    
    for (let i = 1; i <= m; i++) {
      for (let j = 1; j <= n; j++) {
        if (str1[i - 1] === str2[j - 1]) {
          dp[i][j] = dp[i - 1][j - 1];
        } else {
          dp[i][j] = 1 + Math.min(
            dp[i - 1][j],
            dp[i][j - 1],
            dp[i - 1][j - 1]
          );
        }
      }
    }
    
    return dp[m][n];
  };

  // Helper: Find similar field for typo suggestions
  const findSimilarField = (target: string, candidates: string[]): string | null => {
    // Check for starts-with match (common typo: first few letters correct)
    const startsWithMatches = candidates.filter(c => 
      c.toLowerCase().startsWith(target.toLowerCase().substring(0, 3))
    );
    
    if (startsWithMatches.length === 1) {
      return startsWithMatches[0];
    }
    
    // Simple edit distance for typos
    const distances = candidates.map(c => ({
      field: c,
      distance: getEditDistance(target.toLowerCase(), c.toLowerCase())
    }));
    
    distances.sort((a, b) => a.distance - b.distance);
    
    // Only suggest if distance is small (1-2 characters different)
    if (distances[0].distance <= 2) {
      return distances[0].field;
    }
    
    return null;
  };

  // Validate expression syntax helper
  const validateSyntaxHelper = (expr: string): Array<{ type: string; message: string; suggestion?: string; severity?: string }> => {
    const errors: Array<{ type: string; message: string; suggestion?: string; severity?: string }> = [];
    
    if (!expr.trim()) {
      return errors; // Empty expression is valid
    }

    // Check braces
    const openBraces = (expr.match(/\{/g) || []).length;
    const closeBraces = (expr.match(/\}/g) || []).length;
    if (openBraces > closeBraces) {
      errors.push({
        type: 'syntax',
        message: `Missing ${openBraces - closeBraces} closing brace(s) '}'`
      });
    } else if (closeBraces > openBraces) {
      errors.push({
        type: 'syntax',
        message: `Extra ${closeBraces - openBraces} closing brace(s) '}'`
      });
    }

    // Check parentheses
    const openParens = (expr.match(/\(/g) || []).length;
    const closeParens = (expr.match(/\)/g) || []).length;
    if (openParens > closeParens) {
      errors.push({
        type: 'syntax',
        message: `Missing ${openParens - closeParens} closing parenthesis ')'`
      });
    } else if (closeParens > openParens) {
      errors.push({
        type: 'syntax',
        message: `Extra ${closeParens - openParens} closing parenthesis ')'`
      });
    }

    // Check quotes (simple check - count unescaped quotes)
    const singleQuoteMatches = expr.match(/'/g) || [];
    if (singleQuoteMatches.length % 2 !== 0) {
      errors.push({
        type: 'syntax',
        message: "Unclosed single quote. Strings must be properly closed"
      });
    }

    const doubleQuoteMatches = expr.match(/"/g) || [];
    if (doubleQuoteMatches.length % 2 !== 0) {
      errors.push({
        type: 'syntax',
        message: "Unclosed double quote. Strings must be properly closed"
      });
    }

    // Check CASE/END balance
    const caseCount = (expr.match(/\bCASE\b/gi) || []).length;
    const endCount = (expr.match(/\bEND\b/gi) || []).length;
    if (caseCount > endCount) {
      errors.push({
        type: 'syntax',
        message: 'CASE statement missing END keyword'
      });
    } else if (endCount > caseCount) {
      errors.push({
        type: 'syntax',
        message: 'Unexpected END keyword without matching CASE'
      });
    }

    return errors;
  };

  // Validate field references in expression
  const validateFieldsHelper = (expr: string): Array<{ type: string; message: string; suggestion?: string; severity?: string }> => {
    const errors: Array<{ type: string; message: string; suggestion?: string; severity?: string }> = [];
    
    // Define available fields based on availableInputs prop
    const identityFields = availableInputs
      .filter(input => input.value.startsWith('identity.'))
      .map(input => input.value.replace('identity.', ''));
    
    // Service fields (from availableInputs that aren't identity fields)
    const serviceFields = availableInputs
      .filter(input => !input.value.startsWith('identity.'))
      .map(input => {
        const parts = input.value.split('.');
        return parts.length === 2 ? parts[1] : input.value;
      });
    
    // Find all field references
    const fieldMatches = Array.from(expr.matchAll(/\{(identity|service|ad|okta)\.(\w+)\}/g));
    
    for (const match of fieldMatches) {
      const namespace = match[1]; // 'identity', 'service', 'ad', 'okta'
      const fieldName = match[2];
      
      let availableFields: string[] = [];
      let displayNamespace = namespace;
      
      if (namespace === 'identity') {
        availableFields = identityFields;
      } else {
        // For service/ad/okta fields, check if they exist in availableInputs
        const serviceInput = availableInputs.find(input => 
          input.value === `${namespace}.${fieldName}`
        );
        
        if (!serviceInput) {
          // Try to find similar field across all service fields
          const allServiceFields = availableInputs
            .filter(input => !input.value.startsWith('identity.'))
            .map(input => input.value);
          
          const similar = findSimilarField(`${namespace}.${fieldName}`, allServiceFields);
          
          const message = similar 
            ? `Unknown field: ${namespace}.${fieldName}\nDid you mean: ${similar}?`
            : `Unknown field: ${namespace}.${fieldName}`;
          
          errors.push({
            type: 'field',
            message: message,
            suggestion: similar || undefined
          });
        }
        continue;
      }
      
      // Check if field exists
      if (!availableFields.includes(fieldName)) {
        // Try to find similar field (typo detection)
        const similar = findSimilarField(fieldName, availableFields);
        
        const message = similar 
          ? `Unknown field: ${displayNamespace}.${fieldName}\nDid you mean: ${similar}?`
          : `Unknown field: ${displayNamespace}.${fieldName}`;
        
        errors.push({
          type: 'field',
          message: message,
          suggestion: similar || undefined
        });
      }
    }
    
    // Check for empty field references
    const emptyFields = expr.match(/\{(identity|service|ad|okta)\.\}/g);
    if (emptyFields && emptyFields.length > 0) {
      errors.push({
        type: 'field',
        message: 'Empty field reference. Expected {identity.fieldname} or {service.fieldname}'
      });
    }
    
    return errors;
  };

  // Validate function names in expression
  // Examples:
  //   CONCATE(...) -> suggests CONCAT
  //   UPER(...) -> suggests UPPER
  //   UNKNOWN(...) -> shows available functions
  const validateFunctionsHelper = (expr: string): Array<{ type: string; message: string; suggestion?: string; severity?: string }> => {
    const errors: Array<{ type: string; message: string; suggestion?: string; severity?: string }> = [];
    
    // List of known functions
    const knownFunctions = [
      'CONCAT', 'LOWER', 'UPPER', 'TRIM', 
      'SUBSTRING', 'REPLACE', 'IF', 'CASE'
    ];
    
    // SQL keywords that aren't functions (ignore these)
    const sqlKeywords = ['WHEN', 'THEN', 'ELSE', 'END', 'AND', 'OR', 'NOT'];
    
    // Find all function calls (word followed by opening paren)
    const functionMatches = Array.from(expr.matchAll(/([A-Z_]+)\s*\(/g));
    
    for (const match of functionMatches) {
      const funcName = match[1];
      
      // Skip SQL keywords
      if (sqlKeywords.includes(funcName)) {
        continue;
      }
      
      // Check if function is recognized
      if (!knownFunctions.includes(funcName)) {
        // Try to find similar function (typo detection)
        const similar = findSimilarField(funcName, knownFunctions);
        
        const message = similar
          ? `Unknown function: ${funcName}\nDid you mean: ${similar}?`
          : `Unknown function: ${funcName}\nAvailable functions: ${knownFunctions.join(', ')}`;
        
        errors.push({
          type: 'function',
          message: message,
          suggestion: similar || undefined
        });
      }
    }
    
    return errors;
  };

  // Helper: Extract content within balanced parentheses
  const extractParenContent = (str: string, startPos: number): string => {
    let depth = 1;
    let content = '';
    
    for (let i = startPos; i < str.length; i++) {
      if (str[i] === '(') depth++;
      if (str[i] === ')') {
        depth--;
        if (depth === 0) break;
      }
      content += str[i];
    }
    
    return content;
  };

  // Validate conditional logic (IF/CASE statements and operators)
  // Examples:
  //   == operator -> Error: Use = instead
  //   Missing ELSE in CASE -> Warning
  //   IF with < 3 arguments -> Warning
  const validateConditionalsHelper = (expr: string): Array<{ type: string; message: string; suggestion?: string; severity?: string }> => {
    const errors: Array<{ type: string; message: string; suggestion?: string; severity?: string }> = [];
    
    // 1. Check for invalid equality operator (== instead of =)
    if (expr.includes('==')) {
      errors.push({
        type: 'conditional',
        severity: 'error',
        message: "Invalid operator '=='. Use '=' for equality comparison"
      });
    }
    
    // 2. Check for other invalid operators
    const invalidOperators = [
      { wrong: '===', correct: '=' },
      { wrong: '!==', correct: '!=' }
    ];
    
    for (const op of invalidOperators) {
      if (expr.includes(op.wrong)) {
        errors.push({
          type: 'conditional',
          severity: 'error',
          message: `Invalid operator '${op.wrong}'. Use '${op.correct}' instead`
        });
      }
    }
    
    // 3. Check CASE/WHEN/THEN balance
    if (expr.includes('CASE')) {
      const whenCount = (expr.match(/\bWHEN\b/g) || []).length;
      const thenCount = (expr.match(/\bTHEN\b/g) || []).length;
      
      if (whenCount > thenCount) {
        errors.push({
          type: 'conditional',
          severity: 'error',
          message: `CASE statement has ${whenCount} WHEN clause${whenCount > 1 ? 's' : ''} but only ${thenCount} THEN clause${thenCount !== 1 ? 's' : ''}`
        });
      } else if (thenCount > whenCount) {
        errors.push({
          type: 'conditional',
          severity: 'error',
          message: 'THEN keyword without matching WHEN clause'
        });
      }
      
      // Warning: Missing ELSE in CASE
      if (!expr.includes('ELSE')) {
        errors.push({
          type: 'conditional',
          severity: 'warning',
          message: 'CASE statement has no ELSE clause. Add a default value to handle unmatched cases.'
        });
      }
    }
    
    // 4. Check IF statement structure
    const ifMatches = Array.from(expr.matchAll(/IF\s*\(/g));
    for (const match of ifMatches) {
      if (match.index === undefined) continue;
      
      // Extract IF statement content
      const startPos = match.index + match[0].length;
      const ifContent = extractParenContent(expr, startPos);
      
      // Count top-level commas (not within nested parens)
      let depth = 0;
      let commaCount = 0;
      for (let i = 0; i < ifContent.length; i++) {
        if (ifContent[i] === '(') depth++;
        else if (ifContent[i] === ')') depth--;
        else if (ifContent[i] === ',' && depth === 0) commaCount++;
      }
      
      if (commaCount < 2) {
        errors.push({
          type: 'conditional',
          severity: 'warning',
          message: 'IF statement may be missing arguments. Expected: IF(condition, trueValue, falseValue)'
        });
      }
    }
    
    return errors;
  };

  // Debounced validation for Advanced Mode
  // Priority: 
  //   1. Syntax errors (braces, parens, quotes, CASE/END) - BLOCKS ALL
  //   2. Function errors (unknown functions) - BLOCKS if errors exist
  //   3. Field errors (unknown fields) - BLOCKS if errors exist
  //   4. Conditional errors/warnings (operators, IF/CASE structure)
  //      - Errors (severity='error'): Block evaluation (e.g., == operator)
  //      - Warnings (severity='warning'): Allow evaluation but show warning (e.g., missing ELSE)
  useEffect(() => {
    if (configMode !== 'advanced') {
      setSyntaxErrors([]);
      return;
    }

    const timeoutId = setTimeout(() => {
      let errors: Array<{ type: string; message: string; suggestion?: string; severity?: string }> = [];
      
      // 1. Run syntax validation first (braces, parens, quotes, CASE/END)
      errors = validateSyntaxHelper(expression);
      
      // Only continue if no syntax errors
      if (errors.length === 0) {
        // 2. Run function validation (unknown functions)
        errors = validateFunctionsHelper(expression);
        
        // 3. Run field validation only if no function errors
        if (errors.length === 0) {
          errors = validateFieldsHelper(expression);
        }
        
        // 4. Run conditional validation (can have warnings that don't block other checks)
        if (errors.length === 0) {
          errors = validateConditionalsHelper(expression);
        }
      }
      
      setSyntaxErrors(errors);
    }, 500);

    return () => clearTimeout(timeoutId);
  }, [expression, configMode]);

  // Test identity data for expression evaluation
  const testIdentityData: Record<string, string> = {
    firstname: 'John',
    lastname: 'Doe',
    email: 'john.doe@company.com',
    identityType: 'FTE',
    division: 'North America',
    department: 'Engineering',
    title: 'Senior Software Engineer',
    manager: 'sarah.johnson@company.com',
    phone: '+1-415-555-0123',
    mobile: '+1-415-555-0124',
    description: 'Senior engineer focusing on backend systems',
    office: 'San Francisco HQ'
  };

  // Convert operations array to expression string (Guided → Advanced)
  const operationsToExpression = (operations: RuleOperation[]): string => {
    if (operations.length === 0) return '';
    
    const parts: string[] = [];
    let transformType: string | null = null;
    
    operations.forEach(op => {
      if (op.type === 'text') {
        parts.push(`'${op.value || ''}'`);
      } else if (op.type === 'input') {
        // Strip 'identity.' prefix if it exists (operations are stored with prefix)
        const fieldValue = (op.value || '').replace(/^identity\./, '');
        parts.push(`{identity.${fieldValue}}`);
      } else if (op.type === 'transform') {
        transformType = op.params?.transformType || null;
      }
    });
    
    if (parts.length === 0) return '';
    
    let expression = parts.length === 1 ? parts[0] : `CONCAT(${parts.join(', ')})`;
    
    // Wrap in transform if needed
    if (transformType === 'lowercase') {
      expression = `LOWER(${expression})`;
    } else if (transformType === 'uppercase') {
      expression = `UPPER(${expression})`;
    }
    
    return expression;
  };

  // Convert Guided Mode (conditionals + operations) to Advanced Expression
  // Example: Converts conditional rules to CASE statement:
  // Condition: Department equals Engineering → Operations: Text "ENG-" + Input firstname
  // Default Operations: Input firstname
  // Becomes: CASE WHEN {identity.department} = 'Engineering' THEN CONCAT('ENG-', {identity.firstname}) ELSE {identity.firstname} END
  const guidedToAdvanced = (conditions: PerAttributeCondition[], defaultOperations: RuleOperation[]): string => {
    // If no conditional rules, just convert default operations
    if (!conditions || conditions.length === 0) {
      return operationsToExpression(defaultOperations);
    }
    
    // Build CASE statement
    let expression = 'CASE\n';
    
    // Add each conditional rule as WHEN clause
    conditions.forEach(cond => {
      const operator = cond.operator === 'equals' ? '=' : cond.operator === 'notEquals' ? '!=' : '=';
      const condition = `{identity.${cond.field}} ${operator} '${cond.value}'`;
      const thenValue = operationsToExpression(cond.operations);
      expression += `  WHEN ${condition} THEN ${thenValue}\n`;
    });
    
    // Add default as ELSE clause
    const elseValue = operationsToExpression(defaultOperations);
    if (elseValue) {
      expression += `  ELSE ${elseValue}\n`;
    }
    expression += 'END';
    
    return expression;
  };

  // Check if expression can be converted to guided mode
  const canConvertToGuided = (expr: string): boolean => {
    if (!expr.trim()) return true;
    
    // Check for AND/OR operators
    const hasAnd = / AND /i.test(expr);
    const hasOr = / OR /i.test(expr);
    
    // Check for nested IF statements
    const ifMatches = (expr.match(/IF\s*\(/gi) || []).length;
    const hasNestedIf = ifMatches > 1;
    
    // Check for complex function nesting (e.g., UPPER(IF(...)), CONCAT(CASE...))
    const hasComplexNesting = /(?:UPPER|LOWER)\s*\(\s*(?:IF|CASE)/i.test(expr) || 
                              /(?:CONCAT|SUBSTRING|REPLACE)\s*\([^)]*(?:IF|CASE)/i.test(expr);
    
    // Check for unsupported functions
    const hasSubstring = /SUBSTRING\s*\(/i.test(expr);
    const hasReplace = /REPLACE\s*\(/i.test(expr);
    const hasRegex = /REGEX\s*\(/i.test(expr);
    
    return !hasAnd && !hasOr && !hasNestedIf && !hasComplexNesting && !hasSubstring && !hasReplace && !hasRegex;
  };

  // Convert Advanced Expression to Guided Mode (conditionals + operations)
  // Example: Parses CASE statement back to conditional rules:
  // CASE WHEN {identity.department} = 'Engineering' THEN CONCAT('ENG-', {identity.firstname}) ELSE {identity.firstname} END
  // Becomes: Condition (Department equals Engineering) → Operations (Text "ENG-" + Input firstname) + Default (Input firstname)
  // Note: Only simple expressions can be converted - no AND/OR, no nested IFs, no complex nesting
  const advancedToGuided = (expr: string): { conditions: PerAttributeCondition[], operations: RuleOperation[] } => {
    if (!expr.trim()) {
      return { conditions: [], operations: [] };
    }
    
    try {
      // Check if it's a CASE statement
      const caseMatch = expr.match(/CASE\s+(.*?)\s+END/is);
      if (caseMatch) {
        const caseContent = caseMatch[1];
        const conditions: PerAttributeCondition[] = [];
        let defaultOperations: RuleOperation[] = [];
        
        // Parse WHEN clauses
        const whenRegex = /WHEN\s+\{identity\.(\w+)\}\s*(=|!=)\s*'([^']*)'\s+THEN\s+([^\n]+)/gi;
        let match;
        while ((match = whenRegex.exec(caseContent)) !== null) {
          const field = match[1];
          const operator = match[2] === '=' ? 'equals' as const : 'notEquals' as const;
          const value = match[3];
          const thenExpr = match[4].trim();
          
          conditions.push({
            id: `cond-${Date.now()}-${Math.random()}`,
            field,
            operator,
            value,
            operations: expressionToOperations(thenExpr)
          });
        }
        
        // Parse ELSE clause
        const elseMatch = caseContent.match(/ELSE\s+(.+)/is);
        if (elseMatch) {
          const elseExpr = elseMatch[1].trim().replace(/\s+END\s*$/i, '');
          defaultOperations = expressionToOperations(elseExpr);
        }
        
        return { conditions, operations: defaultOperations };
      }
      
      // Check if it's a simple IF statement (single condition)
      const ifMatch = expr.match(/IF\s*\(\s*\{identity\.(\w+)\}\s*(=|!=)\s*'([^']+)'\s*,\s*(.+?)\s*,\s*(.+?)\s*\)\s*$/is);
      if (ifMatch) {
        const field = ifMatch[1];
        const operator = ifMatch[2] === '=' ? 'equals' as const : 'notEquals' as const;
        const value = ifMatch[3];
        const thenExpr = ifMatch[4].trim();
        const elseExpr = ifMatch[5].trim();
        
        const conditions: PerAttributeCondition[] = [{
          id: `cond-${Date.now()}`,
          field,
          operator,
          value,
          operations: expressionToOperations(thenExpr)
        }];
        
        return { 
          conditions, 
          operations: expressionToOperations(elseExpr) 
        };
      }
      
      // Not a conditional - just a simple expression
      return { 
        conditions: [], 
        operations: expressionToOperations(expr) 
      };
      
    } catch (error) {
      console.error('Error converting expression to guided mode:', error);
      return { conditions: [], operations: [] };
    }
  };

  // Convert expression string to operations array (Advanced → Guided)
  const expressionToOperations = (expr: string): RuleOperation[] => {
    if (!expr.trim()) return [];
    
    try {
      const operations: RuleOperation[] = [];
      let workingExpr = expr.trim();
      
      // Check for outer transform (LOWER or UPPER)
      let transformType: string | null = null;
      const lowerMatch = workingExpr.match(/^LOWER\s*\((.*)\)\s*$/i);
      const upperMatch = workingExpr.match(/^UPPER\s*\((.*)\)\s*$/i);
      
      if (lowerMatch) {
        transformType = 'lowercase';
        workingExpr = lowerMatch[1].trim();
      } else if (upperMatch) {
        transformType = 'uppercase';
        workingExpr = upperMatch[1].trim();
      }
      
      // Check for CONCAT
      const concatMatch = workingExpr.match(/^CONCAT\s*\((.*)\)\s*$/i);
      if (concatMatch) {
        const argsString = concatMatch[1];
        
        // Parse CONCAT arguments
        const args: string[] = [];
        let current = '';
        let inQuotes = false;
        let quoteChar = '';
        let braceDepth = 0;
        
        for (let i = 0; i < argsString.length; i++) {
          const char = argsString[i];
          
          if ((char === '"' || char === "'") && (i === 0 || argsString[i - 1] !== '\\')) {
            if (!inQuotes) {
              inQuotes = true;
              quoteChar = char;
            } else if (char === quoteChar) {
              inQuotes = false;
            }
          }
          
          if (char === '{' && !inQuotes) braceDepth++;
          if (char === '}' && !inQuotes) braceDepth--;
          
          if (char === ',' && !inQuotes && braceDepth === 0) {
            args.push(current.trim());
            current = '';
          } else {
            current += char;
          }
        }
        if (current.trim()) args.push(current.trim());
        
        // Convert each arg to operation
        args.forEach((arg) => {
          const trimmedArg = arg.trim();
          
          // Check if it's a field reference
          const fieldMatch = trimmedArg.match(/^\{identity\.(\w+)\}$/);
          if (fieldMatch) {
            operations.push({
              id: `op-${Date.now()}-${Math.random()}`,
              type: 'input',
              value: fieldMatch[1]
            });
          } else {
            // It's a text literal - remove quotes
            const textValue = trimmedArg.replace(/^['"]|['"]$/g, '');
            operations.push({
              id: `op-${Date.now()}-${Math.random()}`,
              type: 'text',
              value: textValue
            });
          }
        });
      } else {
        // Single field reference
        const fieldMatch = workingExpr.match(/^\{identity\.(\w+)\}$/);
        if (fieldMatch) {
          operations.push({
            id: `op-${Date.now()}-${Math.random()}`,
            type: 'input',
            value: fieldMatch[1]
          });
        } else {
          // Single text literal
          const textValue = workingExpr.replace(/^['"]|['"]$/g, '');
          operations.push({
            id: `op-${Date.now()}-${Math.random()}`,
            type: 'text',
            value: textValue
          });
        }
      }
      
      // Add transform operation if present
      if (transformType) {
        operations.push({
          id: `op-${Date.now()}-${Math.random()}`,
          type: 'transform',
          params: { transformType }
        });
      }
      
      return operations;
    } catch (error) {
      console.error('Error converting expression to operations:', error);
      return [];
    }
  };

  // Helper: Evaluate a condition
  const evaluateCondition = (condition: string, data: Record<string, string>): boolean => {
    try {
      let evalCond = condition.trim();
      
      // Replace field placeholders with actual values
      evalCond = evalCond.replace(/\{identity\.(\w+)\}/g, (match, field) => {
        const value = data[field.toLowerCase()] || '';
        return `'${value}'`;
      });
      
      evalCond = evalCond.replace(/\{service\.(\w+)\}/g, () => {
        return `'service.username'`;
      });
      
      // Handle AND operator
      if (evalCond.includes(' AND ')) {
        const parts = evalCond.split(' AND ');
        return parts.every(part => evaluateCondition(part, data));
      }
      
      // Handle OR operator
      if (evalCond.includes(' OR ')) {
        const parts = evalCond.split(' OR ');
        return parts.some(part => evaluateCondition(part, data));
      }
      
      // Handle NOT operator
      if (evalCond.trim().startsWith('NOT(') && evalCond.trim().endsWith(')')) {
        const inner = evalCond.trim().slice(4, -1);
        return !evaluateCondition(inner, data);
      }
      
      // Handle comparison operators
      let match;
      
      if ((match = evalCond.match(/['"]([^'"]*)['"]\s*(!=|<>)\s*['"](.*)['"]/))) {
        return match[1] !== match[3];
      }
      if ((match = evalCond.match(/['"]([^'"]*)['"]\s*>=\s*['"](.*)['"]/))) {
        return match[1] >= match[3];
      }
      if ((match = evalCond.match(/['"]([^'"]*)['"]\s*<=\s*['"](.*)['"]/))) {
        return match[1] <= match[3];
      }
      if ((match = evalCond.match(/['"]([^'"]*)['"]\s*>\s*['"](.*)['"]/))) {
        return match[1] > match[3];
      }
      if ((match = evalCond.match(/['"]([^'"]*)['"]\s*<\s*['"](.*)['"]/))) {
        return match[1] < match[3];
      }
      if ((match = evalCond.match(/['"]([^'"]*)['"]\s*=\s*['"](.*)['"]/))) {
        return match[1] === match[3];
      }
      
      return false;
    } catch (error) {
      return false;
    }
  };

  // Helper: Split IF arguments (condition, trueValue, falseValue)
  const splitIfArguments = (content: string): { condition: string; trueValue: string; falseValue: string } | null => {
    try {
      let depth = 0;
      let inQuotes = false;
      let quoteChar = '';
      const parts: string[] = [];
      let current = '';
      
      for (let i = 0; i < content.length; i++) {
        const char = content[i];
        
        // Track quotes
        if ((char === '"' || char === "'") && (i === 0 || content[i - 1] !== '\\')) {
          if (!inQuotes) {
            inQuotes = true;
            quoteChar = char;
          } else if (char === quoteChar) {
            inQuotes = false;
          }
        }
        
        // Track parentheses depth
        if (!inQuotes) {
          if (char === '(') depth++;
          if (char === ')') depth--;
        }
        
        // Split on comma only at depth 0 and not in quotes
        if (char === ',' && depth === 0 && !inQuotes) {
          parts.push(current.trim());
          current = '';
        } else {
          current += char;
        }
      }
      
      if (current) parts.push(current.trim());
      
      if (parts.length === 3) {
        return {
          condition: parts[0],
          trueValue: parts[1],
          falseValue: parts[2]
        };
      }
      
      return null;
    } catch (error) {
      return null;
    }
  };

  // Helper: Evaluate simple expression (non-conditional)
  const evaluateSimpleExpression = (expr: string, data: Record<string, string>): string => {
    try {
      let result = expr.trim();
      
      // Replace field placeholders
      result = result.replace(/\{identity\.(\w+)\}/g, (match, field) => {
        const value = data[field.toLowerCase()] || '';
        return `'${value}'`;
      });
      
      result = result.replace(/\{service\.(\w+)\}/g, (match, field) => {
        return `'service.${field}'`;
      });
      
      // Evaluate functions iteratively
      let maxIterations = 10;
      let hasChanges = true;
      
      while (hasChanges && maxIterations > 0) {
        const before = result;
        
        // CONCAT
        result = result.replace(/CONCAT\s*\(((?:[^()]|\([^()]*\))*)\)/gi, (match, args) => {
          const values: string[] = [];
          let current = '';
          let inQuotes = false;
          let quoteChar = '';
          
          for (let i = 0; i < args.length; i++) {
            const char = args[i];
            if ((char === '"' || char === "'") && (i === 0 || args[i - 1] !== '\\')) {
              if (!inQuotes) {
                inQuotes = true;
                quoteChar = char;
              } else if (char === quoteChar) {
                inQuotes = false;
              }
            }
            
            if (char === ',' && !inQuotes) {
              values.push(current.trim());
              current = '';
            } else {
              current += char;
            }
          }
          if (current) values.push(current.trim());
          
          const joined = values.map(v => v.replace(/^['"]|['"]$/g, '')).join('');
          return `'${joined}'`;
        });
        
        // LOWER
        result = result.replace(/LOWER\s*\(\s*['"]([^'"]*)['"]\s*\)/gi, (match, str) => {
          return `'${str.toLowerCase()}'`;
        });
        
        // UPPER
        result = result.replace(/UPPER\s*\(\s*['"]([^'"]*)['"]\s*\)/gi, (match, str) => {
          return `'${str.toUpperCase()}'`;
        });
        
        // TRIM
        result = result.replace(/TRIM\s*\(\s*['"]([^'"]*)['"]\s*\)/gi, (match, str) => {
          return `'${str.trim()}'`;
        });
        
        // SUBSTRING
        result = result.replace(/SUBSTRING\s*\(\s*['"]([^'"]*)['"]\s*,\s*(\d+)\s*,\s*(\d+)\s*\)/gi, (match, str, start, length) => {
          const startNum = parseInt(start, 10);
          const lengthNum = parseInt(length, 10);
          return `'${str.substring(startNum, startNum + lengthNum)}'`;
        });
        
        // REPLACE
        result = result.replace(/REPLACE\s*\(\s*['"]([^'"]*)['"]\s*,\s*['"]([^'"]*)['"]\s*,\s*['"]([^'"]*)['"]\s*\)/gi, (match, str, find, replace) => {
          return `'${str.replace(new RegExp(find, 'g'), replace)}'`;
        });
        
        hasChanges = before !== result;
        maxIterations--;
      }
      
      return result.replace(/^['"]|['"]$/g, '');
    } catch (error) {
      return 'Error';
    }
  };

  // Main expression evaluator with conditional support
  const evaluateExpression = (expr: string, data?: Record<string, string>): string => {
    try {
      if (!expr.trim()) return '(empty)';
      
      const identityData = data || testIdentityData;
      let result = expr.trim();
      
      // Check for CASE statement
      const caseMatch = result.match(/CASE\s+(.*?)\s+END/is);
      if (caseMatch) {
        const caseContent = caseMatch[1];
        const whenBlocks: Array<{ when: string; then: string }> = [];
        let elseValue = '';
        
        // Parse WHEN/THEN blocks
        const whenMatches = caseContent.matchAll(/WHEN\s+(.*?)\s+THEN\s+(.*?)(?=\s+WHEN|\s+ELSE|\s*$)/gis);
        for (const match of whenMatches) {
          whenBlocks.push({
            when: match[1].trim(),
            then: match[2].trim()
          });
        }
        
        // Parse ELSE block
        const elseMatch = caseContent.match(/ELSE\s+(.*?)$/is);
        if (elseMatch) {
          elseValue = elseMatch[1].trim();
        }
        
        // Evaluate WHEN conditions in order
        for (const block of whenBlocks) {
          if (evaluateCondition(block.when, identityData)) {
            return evaluateExpression(block.then, identityData);
          }
        }
        
        // No WHEN matched, use ELSE
        if (elseValue) {
          return evaluateExpression(elseValue, identityData);
        }
        
        return '';
      }
      
      // Check for IF statement (recursively handle nested IFs)
      const ifMatch = result.match(/^IF\s*\((.*)\)\s*$/is);
      if (ifMatch) {
        const ifContent = ifMatch[1];
        const parts = splitIfArguments(ifContent);
        
        if (parts) {
          const conditionResult = evaluateCondition(parts.condition, identityData);
          
          if (conditionResult) {
            return evaluateExpression(parts.trueValue, identityData);
          } else {
            return evaluateExpression(parts.falseValue, identityData);
          }
        }
      }
      
      // Not a conditional - evaluate as simple expression
      return evaluateSimpleExpression(result, identityData);
    } catch (error) {
      return 'Error evaluating expression';
    }
  };

  // Available autocomplete fields
  const identityFields = [
    'firstname',
    'lastname',
    'email',
    'identityType',
    'department',
    'division',
    'location',
    'employeeType',
    'employeeid',
    'title',
    'phone'
  ];

  const serviceFields = ['username'];

  // Detect autocomplete trigger
  const detectAutocompleteTrigger = (text: string, cursorPosition: number) => {
    const textBefore = text.substring(0, cursorPosition);
    
    const identityMatch = textBefore.match(/\{identity\.(\w*)$/);
    const serviceMatch = textBefore.match(/\{service\.(\w*)$/);
    
    if (identityMatch) {
      return { type: 'identity' as const, partial: identityMatch[1] };
    } else if (serviceMatch) {
      return { type: 'service' as const, partial: serviceMatch[1] };
    }
    
    return null;
  };

  // Get autocomplete suggestions
  const getAutocompleteSuggestions = (type: 'identity' | 'service', partial: string): string[] => {
    const fields = type === 'identity' ? identityFields : serviceFields;
    
    if (!partial) {
      return fields;
    }
    
    return fields.filter(f => f.toLowerCase().startsWith(partial.toLowerCase()));
  };

  // Insert autocomplete suggestion
  const insertAutocomplete = (field: string) => {
    if (!textareaRef.current) return;
    
    const cursorPos = autocompleteCursorPos;
    const textBefore = expression.substring(0, cursorPos);
    const textAfter = expression.substring(cursorPos);
    
    // Find the start of the trigger pattern
    const identityMatch = textBefore.match(/\{identity\.(\w*)$/);
    const serviceMatch = textBefore.match(/\{service\.(\w*)$/);
    
    let newText = '';
    let newCursorPos = 0;
    
    if (identityMatch) {
      const matchStart = cursorPos - identityMatch[0].length;
      newText = expression.substring(0, matchStart) + `{identity.${field}}` + textAfter;
      newCursorPos = matchStart + `{identity.${field}}`.length;
    } else if (serviceMatch) {
      const matchStart = cursorPos - serviceMatch[0].length;
      newText = expression.substring(0, matchStart) + `{service.${field}}` + textAfter;
      newCursorPos = matchStart + `{service.${field}}`.length;
    }
    
    setExpression(newText);
    setAutocompleteOpen(false);
    
    // Set cursor position after React updates
    setTimeout(() => {
      if (textareaRef.current) {
        textareaRef.current.focus();
        textareaRef.current.setSelectionRange(newCursorPos, newCursorPos);
      }
    }, 0);
  };

  // Handle expression change with autocomplete detection
  const handleExpressionChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const newValue = e.target.value;
    const cursorPos = e.target.selectionStart;
    
    setExpression(newValue);
    setAutocompleteCursorPos(cursorPos);
    
    const trigger = detectAutocompleteTrigger(newValue, cursorPos);
    
    if (trigger) {
      setAutocompleteType(trigger.type);
      setAutocompletePartial(trigger.partial);
      setAutocompleteOpen(true);
      setAutocompleteSelectedIndex(0);
    } else {
      setAutocompleteOpen(false);
    }
  };

  // Handle keyboard navigation in autocomplete
  const handleAutocompleteKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (!autocompleteOpen) {
      // Ctrl/Cmd + Space: Force trigger autocomplete
      if ((e.ctrlKey || e.metaKey) && e.key === ' ') {
        e.preventDefault();
        const cursorPos = textareaRef.current?.selectionStart || 0;
        const trigger = detectAutocompleteTrigger(expression, cursorPos);
        if (trigger) {
          setAutocompleteType(trigger.type);
          setAutocompletePartial(trigger.partial);
          setAutocompleteOpen(true);
          setAutocompleteSelectedIndex(0);
        }
      }
      return;
    }
    
    const suggestions = autocompleteType ? getAutocompleteSuggestions(autocompleteType, autocompletePartial) : [];
    
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setAutocompleteSelectedIndex(prev => (prev + 1) % suggestions.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setAutocompleteSelectedIndex(prev => (prev - 1 + suggestions.length) % suggestions.length);
    } else if (e.key === 'Enter' && suggestions.length > 0) {
      e.preventDefault();
      insertAutocomplete(suggestions[autocompleteSelectedIndex]);
    } else if (e.key === 'Escape') {
      e.preventDefault();
      setAutocompleteOpen(false);
    } else if (e.key === 'Tab' && suggestions.length > 0) {
      e.preventDefault();
      insertAutocomplete(suggestions[0]);
    }
  };

  // Generate preview from operations
  const generatePreview = (operations: RuleOperation[]): string => {
    if (operations.length === 0) return '';
    
    let preview = '';
    let transformations: string[] = [];
    
    operations.forEach((op, index) => {
      switch (op.type) {
        case 'input':
          preview += `{${op.value || 'input'}}`;
          break;
        case 'text':
          preview += op.value || '';
          break;
        case 'concat':
          // Concatenation is implicit between operations
          break;
        case 'substring':
          if (op.params?.start || op.params?.length) {
            transformations.push(`substring(${op.params.start || 0}, ${op.params.length || '...'})`);
          }
          break;
        case 'regex':
          if (op.params?.pattern) {
            transformations.push(`regex("${op.params.pattern}")`);
          }
          break;
        case 'transform':
          if (op.params?.transformType) {
            transformations.push(op.params.transformType);
          }
          break;
      }
    });
    
    // Append transformations
    if (transformations.length > 0) {
      preview += `[${transformations.join(', ')}]`;
    }
    
    return preview;
  };

  // Generate preview including conditionals
  const generateFullPreview = (): string => {
    if (configMode === 'advanced') {
      // In advanced mode, evaluate the expression
      return evaluateExpression(expression, testIdentityData);
    }
    
    // In guided mode with conditionals
    if (attribute.conditions && attribute.conditions.length > 0) {
      // Check each condition
      for (const condition of attribute.conditions) {
        const testValue = testIdentityData[condition.field.toLowerCase()] || '';
        let matches = false;
        
        if (condition.operator === 'equals') {
          matches = testValue === condition.value;
        } else if (condition.operator === 'notEquals') {
          matches = testValue !== condition.value;
        } else if (condition.operator === 'contains') {
          matches = testValue.toLowerCase().includes(condition.value.toLowerCase());
        }
        
        if (matches) {
          return generatePreview(condition.operations);
        }
      }
    }
    
    // No condition matched, use default operations
    return generatePreview(attribute.operations);
  };

  const handleSave = async () => {
    setIsSaving(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const savedAttribute = { ...attribute, isSaved: true, lastSaved: new Date() };
    setSavedSnapshot(JSON.stringify(savedAttribute));
    onUpdate(savedAttribute);
    setIsSaving(false);
  };

  const handleDiscard = () => {
    if (savedSnapshot) {
      const originalAttribute = JSON.parse(savedSnapshot);
      onUpdate(originalAttribute);
    }
  };

  const formatLastSaved = (date: Date | number | string) => {
    const now = new Date();
    let dateObj: Date;
    
    // Handle different date formats
    if (typeof date === 'string') {
      dateObj = new Date(date);
    } else if (typeof date === 'number') {
      dateObj = new Date(date);
    } else if (date instanceof Date) {
      dateObj = date;
    } else {
      return 'recently';
    }
    
    // Validate the date is valid
    if (isNaN(dateObj.getTime())) {
      return 'recently';
    }
    
    const diffMs = now.getTime() - dateObj.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    
    if (diffMins < 1) return 'just now';
    if (diffMins === 1) return '1 minute ago';
    if (diffMins < 60) return `${diffMins} minutes ago`;
    
    return dateObj.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  // If not overridden, show inherited state
  if (!attribute.isOverridden) {
    return (
      <div className="border border-border rounded-[var(--radius)] bg-card overflow-hidden">
        <div
          className="flex items-center gap-3 px-4 py-3 cursor-pointer hover:bg-muted/50 transition-colors"
          onClick={() => setIsExpanded(!isExpanded)}
        >
          <button className="p-1">
            {isExpanded ? (
              <ChevronUp className="w-5 h-5 text-muted-foreground transition-transform duration-300" />
            ) : (
              <ChevronDown className="w-5 h-5 text-muted-foreground transition-transform duration-300" />
            )}
          </button>
          <div className="flex-1">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-muted-foreground" />
              <h4 className="text-text-primary font-medium" style={{ fontFamily: 'var(--font-dm-sans)' }}>
                {attribute.attributeName}
              </h4>
            </div>
            {!isExpanded && inheritedPreview && (
              <div className="mt-1 flex items-center gap-1">
                <span className="text-text-tertiary" style={{ fontFamily: 'var(--font-dm-sans)', fontSize: 'var(--text-xs)' }}>
                  Preview:
                </span>
                <Variable>{inheritedPreview}</Variable>
              </div>
            )}
          </div>
          <span className="text-text-tertiary" style={{ fontFamily: 'var(--font-dm-sans)', fontSize: 'var(--text-xs)' }}>
            Inherited from {inheritedFromRuleSetName || 'Default'}
          </span>
        </div>

        <div 
          className="transition-all duration-300 ease-in-out overflow-hidden"
          style={{
            maxHeight: isExpanded ? '500px' : '0',
            opacity: isExpanded ? 1 : 0,
          }}
        >
          <div className="px-4 pb-4 border-t border-border pt-4">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                {inheritedPreview && (
                  <>
                    <p className="text-text-secondary mb-1" style={{ fontFamily: 'var(--font-dm-sans)', fontSize: 'var(--text-sm)' }}>
                      Preview: {inheritedPreview}
                    </p>
                    <p className="text-text-tertiary" style={{ fontFamily: 'var(--font-dm-sans)', fontSize: 'var(--text-xs)' }}>
                      Example: john.doe
                    </p>
                  </>
                )}
              </div>

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onOverride();
                }}
                className="px-3 py-1.5 bg-secondary text-secondary-foreground border border-border rounded-[var(--radius-button)] hover:bg-muted transition-colors"
                style={{ fontFamily: 'var(--font-dm-sans)', fontSize: 'var(--text-sm)', fontWeight: 600 }}
              >
                Override This
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Overridden state - full editor
  return (
    <div className="border-2 border-primary/30 rounded-[var(--radius)] bg-card overflow-hidden">
      <div
        className="flex items-center gap-3 px-4 py-3 cursor-pointer hover:bg-muted/50 transition-colors"
        onClick={() => setIsExpanded(!isExpanded)}
      >
        <button className="p-1">
          {isExpanded ? (
            <ChevronUp className="w-5 h-5 text-muted-foreground transition-transform duration-300" />
          ) : (
            <ChevronDown className="w-5 h-5 text-muted-foreground transition-transform duration-300" />
          )}
        </button>
        <div className="flex-1">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-primary" />
            <h4 className="text-text-primary font-medium" style={{ fontFamily: 'var(--font-dm-sans)' }}>
              {attribute.attributeName}
            </h4>
          </div>
          {!isExpanded && attribute.operations.length > 0 && (
            <div className="mt-1 space-y-0.5">
              <div className="flex items-center gap-1">
                <span className="text-text-tertiary" style={{ fontFamily: 'var(--font-dm-sans)', fontSize: 'var(--text-xs)' }}>
                  Preview:
                </span>
                <Variable>{generateFullPreview()}</Variable>
              </div>
              <p className="text-text-tertiary" style={{ fontFamily: 'var(--font-dm-sans)', fontSize: 'var(--text-xs)' }}>
                {(attribute.conditions?.length || 0) > 0 
                  ? `${attribute.conditions.length} conditional rule${attribute.conditions.length !== 1 ? 's' : ''} + ${attribute.operations.length} default operation${attribute.operations.length !== 1 ? 's' : ''}`
                  : `${attribute.operations.length} operation${attribute.operations.length !== 1 ? 's' : ''} configured`
                }
              </p>
            </div>
          )}
        </div>
        {!isDefaultRuleSet && (
          <span className="text-primary" style={{ fontFamily: 'var(--font-dm-sans)', fontSize: 'var(--text-xs)', fontWeight: 600 }}>
            MODIFIED FROM DEFAULT
          </span>
        )}
        <button
          onClick={(e) => {
            e.stopPropagation();
            onDelete();
          }}
          className="p-2 hover:bg-destructive/10 text-destructive rounded-[var(--radius)] transition-colors"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      <div 
        className="transition-all duration-300 ease-in-out overflow-hidden"
        style={{
          maxHeight: isExpanded ? '2000px' : '0',
          opacity: isExpanded ? 1 : 0,
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-4 pb-4 border-t border-border pt-4 space-y-4">
          {/* Attribute Name */}
          <div>
            <label className="block mb-2 text-text-secondary font-medium" style={{ fontFamily: 'var(--font-dm-sans)', fontSize: 'var(--text-sm)' }}>
              Attribute Name
            </label>
            <input
              type="text"
              value={attribute.attributeName}
              onChange={(e) => onUpdate({ attributeName: e.target.value })}
              onClick={(e) => e.stopPropagation()}
              placeholder="e.g., samaccountname, upn, email"
              className="w-full px-3 py-2 bg-input-background border border-border rounded-[var(--radius)] focus:outline-none focus:ring-2 focus:ring-ring text-text-primary"
              style={{ fontFamily: 'var(--font-dm-sans)', fontSize: 'var(--text-sm)' }}
            />
          </div>

          {/* Uniqueness */}
          <div className="flex items-center gap-4">
            <label className="flex items-center gap-2 cursor-pointer">
              <Checkbox
                checked={attribute.isUnique}
                onCheckedChange={(checked) => onUpdate({ isUnique: checked as boolean })}
              />
              <span className="text-text-secondary font-medium" style={{ fontFamily: 'var(--font-dm-sans)', fontSize: 'var(--text-sm)' }}>
                Force Uniqueness
              </span>
            </label>

            {attribute.isUnique && (
              <div className="flex items-center gap-2">
                <label className="text-text-secondary font-medium" style={{ fontFamily: 'var(--font-dm-sans)', fontSize: 'var(--text-sm)' }}>
                  Incrementer:
                </label>
                <input
                  type="text"
                  value={attribute.incrementer}
                  onChange={(e) => onUpdate({ incrementer: e.target.value })}
                  placeholder="e.g., 2, 3, 4..."
                  className="w-32 px-3 py-2 bg-input-background border border-border rounded-[var(--radius)] focus:outline-none focus:ring-2 focus:ring-ring text-text-primary"
                  style={{ fontFamily: 'var(--font-dm-sans)' }}
                />
              </div>
            )}
          </div>

          {/* Inherit from Application */}
          {availableApps.length > 0 && (
            <div>
              <label className="block mb-2 text-text-secondary font-medium" style={{ fontFamily: 'var(--font-dm-sans)', fontSize: 'var(--text-sm)' }}>
                Inherit From Application (Optional)
              </label>
              <DropdownButton
                value={attribute.inheritFromApp || ''}
                onChange={(value) => onUpdate({ inheritFromApp: value || undefined })}
                groupedOptions={[
                  {
                    options: [
                      { value: '', label: 'None - Define rule below' },
                      ...availableApps.map((app) => ({ value: app, label: app }))
                    ]
                  }
                ]}
                placeholder="Select application"
              />
            </div>
          )}

          {/* Configuration Mode Selector 
              Workflow:
              - Guided → Advanced: Always possible. Converts conditionals + operations to CASE/IF expression
              - Advanced → Guided: Only if expression is simple (no AND/OR, no nested IFs, no complex nesting)
              - If conversion fails, shows warning dialog with option to reset
          */}
          <div>
            <label className="block mb-2 text-text-secondary font-medium" style={{ fontFamily: 'var(--font-dm-sans)', fontSize: 'var(--text-sm)' }}>
              Configuration Mode
            </label>
            <div className="inline-flex rounded-[var(--radius)] border border-border bg-card overflow-hidden">
              <button
                onClick={() => {
                  if (configMode === 'advanced') {
                    // Advanced → Guided: Check if convertible
                    if (canConvertToGuided(expression)) {
                      const result = advancedToGuided(expression);
                      onUpdate({ 
                        operations: result.operations,
                        conditions: result.conditions 
                      });
                      setConfigMode('guided');
                      setShowConversionWarning(false);
                    } else {
                      // Show warning
                      setShowConversionWarning(true);
                    }
                  }
                }}
                className={`px-4 py-2 transition-all ${
                  configMode === 'guided'
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-transparent text-text-secondary hover:bg-muted'
                }`}
                style={{ fontFamily: 'var(--font-dm-sans)', fontSize: 'var(--text-sm)', fontWeight: 600 }}
                title="Build transformations step-by-step with dropdowns"
              >
                Guided
              </button>
              <button
                onClick={() => {
                  if (configMode === 'guided') {
                    // Guided → Advanced: Auto-convert
                    const expr = guidedToAdvanced(attribute.conditions || [], attribute.operations);
                    setExpression(expr);
                    setConfigMode('advanced');
                    setShowConversionWarning(false);
                  }
                }}
                className={`px-4 py-2 transition-all ${
                  configMode === 'advanced'
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-transparent text-text-secondary hover:bg-muted'
                }`}
                style={{ fontFamily: 'var(--font-dm-sans)', fontSize: 'var(--text-sm)', fontWeight: 600 }}
                title="Write custom formulas using functions"
              >
                Advanced
              </button>
            </div>
          </div>

          {/* Operations - Guided or Advanced Mode */}
          <div>
            {configMode === 'guided' ? (
              <>
                {/* Guided Mode - Operations Builder */}
                <div className="flex items-center justify-between mb-3">
                  <label className="text-text-secondary font-medium" style={{ fontFamily: 'var(--font-dm-sans)', fontSize: 'var(--text-sm)' }}>
                    Default Operations
                  </label>
                  <button
                    onClick={() => {
                      const newOp: RuleOperation = {
                        id: `op-${Date.now()}`,
                        type: 'input',
                        value: ''
                      };
                      onUpdate({ operations: [...attribute.operations, newOp] });
                    }}
                    className="flex items-center gap-1 px-2 py-1 text-primary hover:bg-muted rounded-[var(--radius)] transition-colors"
                    style={{ fontFamily: 'var(--font-dm-sans)', fontSize: 'var(--text-sm)' }}
                  >
                    <Plus className="w-4 h-4" />
                    Add Operation
                  </button>
                </div>

                <div className="space-y-2">
                  {attribute.operations.map((op, index) => (
                    <DraggableOperation
                      key={op.id}
                      operation={op}
                      index={index}
                      moveOperation={(dragIndex, hoverIndex) => {
                        const newOps = [...attribute.operations];
                        const draggedOp = newOps[dragIndex];
                        newOps.splice(dragIndex, 1);
                        newOps.splice(hoverIndex, 0, draggedOp);
                        onUpdate({ operations: newOps });
                      }}
                      onUpdate={(updates) => {
                        const updatedOps = attribute.operations.map((o) =>
                          o.id === op.id ? { ...o, ...updates } : o
                        );
                        onUpdate({ operations: updatedOps });
                      }}
                      onDelete={() => {
                        onUpdate({ operations: attribute.operations.filter((o) => o.id !== op.id) });
                      }}
                      availableInputs={availableInputs}
                    />
                  ))}
                </div>
              </>
            ) : (
              <>
                {/* Advanced Mode - Expression Textarea */}
                <div className="space-y-3">
                  {/* Conversion Warning Banner */}
                  {showConversionWarning && (
                    <div className="p-4 bg-[#fef3c7] border border-[#f59e0b] rounded-[var(--radius)] space-y-3">
                      <div className="flex items-start justify-between">
                        <div className="flex items-start gap-2">
                          <svg className="w-5 h-5 text-[#f59e0b] flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                          </svg>
                          <div className="flex-1">
                            <h4 className="text-[#92400e] font-semibold mb-1" style={{ fontFamily: 'var(--font-dm-sans)', fontSize: 'var(--text-sm)' }}>
                              Cannot Convert to Guided Mode
                            </h4>
                            <p className="text-[#92400e] mb-2" style={{ fontFamily: 'var(--font-dm-sans)', fontSize: 'var(--text-sm)' }}>
                              Your expression contains logic that cannot be represented in Guided Mode (e.g., multiple conditions with AND/OR, nested IF statements, complex function nesting).
                            </p>
                            {expression && (
                              <div className="mb-3">
                                <p className="text-[#92400e] mb-1" style={{ fontFamily: 'var(--font-dm-sans)', fontSize: 'var(--text-xs)', fontWeight: 600 }}>
                                  Formula:
                                </p>
                                <div className="px-3 py-2 bg-[#fffbeb] border border-[#fcd34d] rounded-[var(--radius)] overflow-auto">
                                  <code className="text-[#92400e]" style={{ fontFamily: "'Monaco', 'Menlo', 'Courier New', monospace", fontSize: '13px' }}>
                                    {expression}
                                  </code>
                                </div>
                              </div>
                            )}
                            <p className="text-[#92400e]" style={{ fontFamily: 'var(--font-dm-sans)', fontSize: 'var(--text-sm)' }}>
                              Switching to Guided Mode will reset this attribute to a basic configuration.
                            </p>
                          </div>
                        </div>
                        <button
                          onClick={() => setShowConversionWarning(false)}
                          className="p-1 hover:bg-[#fde68a] rounded transition-colors"
                        >
                          <X className="w-4 h-4 text-[#92400e]" />
                        </button>
                      </div>
                      <div className="flex justify-end gap-2 pt-2">
                        <button
                          onClick={() => setShowConversionWarning(false)}
                          className="px-4 py-2 text-[#92400e] hover:bg-[#fde68a] rounded-[var(--radius-button)] transition-colors"
                          style={{ fontFamily: 'var(--font-dm-sans)', fontSize: 'var(--text-sm)', fontWeight: 600 }}
                        >
                          Cancel
                        </button>
                        <button
                          onClick={() => {
                            onUpdate({ operations: [], conditions: [] });
                            setExpression('');
                            setConfigMode('guided');
                            setShowConversionWarning(false);
                          }}
                          className="px-4 py-2 bg-[#f59e0b] text-white hover:bg-[#d97706] rounded-[var(--radius-button)] transition-colors"
                          style={{ fontFamily: 'var(--font-dm-sans)', fontSize: 'var(--text-sm)', fontWeight: 600 }}
                        >
                          Reset & Switch
                        </button>
                      </div>
                    </div>
                  )}

                  <label className="block text-text-secondary font-medium mb-1" style={{ fontFamily: 'var(--font-dm-sans)', fontSize: 'var(--text-sm)' }}>
                    Expression
                  </label>
                  
                  {/* Help Text */}
                  <div className="pb-2">
                    <p className="text-text-tertiary" style={{ fontFamily: 'var(--font-dm-sans)', fontSize: 'var(--text-xs)' }}>
                      Advanced Mode supports conditionals (IF, CASE) and transformations (CONCAT, LOWER, UPPER) in a single expression.
                    </p>
                  </div>
                  <div className="relative">
                    <textarea
                      ref={textareaRef}
                      value={expression}
                      onChange={handleExpressionChange}
                      onKeyDown={handleAutocompleteKeyDown}
                      placeholder="Enter expression with optional conditionals, e.g.&#10;IF({identity.department} = 'Engineering',&#10;  CONCAT('ENG-', {identity.firstname}),&#10;  CONCAT({identity.firstname})&#10;)"
                      className="w-full px-3 py-3 rounded-[6px] focus:outline-none focus:ring-2 focus:ring-ring resize-none placeholder:text-[#888888]"
                      style={{ 
                        fontFamily: "'Monaco', 'Menlo', 'Courier New', monospace", 
                        fontSize: '14px',
                        minHeight: '120px',
                        backgroundColor: '#111928',
                        color: '#e0e0e0',
                        border: '1px solid #404040'
                      }}
                      rows={6}
                    />
                    
                    {/* Autocomplete Dropdown */}
                    {autocompleteOpen && autocompleteType && (() => {
                      const suggestions = getAutocompleteSuggestions(autocompleteType, autocompletePartial);
                      if (suggestions.length === 0) return null;
                      
                      return (
                        <div 
                          className="absolute z-50 mt-1 bg-card border border-border rounded-[var(--radius)] shadow-lg max-h-[200px] overflow-y-auto"
                          style={{ 
                            top: '100%',
                            left: 0,
                            minWidth: '200px'
                          }}
                        >
                          {suggestions.map((field, index) => (
                            <button
                              key={field}
                              type="button"
                              onClick={() => insertAutocomplete(field)}
                              onMouseEnter={() => setAutocompleteSelectedIndex(index)}
                              className={`w-full px-3 py-2 text-left flex items-center gap-2 transition-colors ${
                                index === autocompleteSelectedIndex 
                                  ? 'bg-primary text-primary-foreground' 
                                  : 'hover:bg-muted text-text-secondary'
                              }`}
                              style={{ 
                                fontFamily: "'Monaco', 'Menlo', 'Courier New', monospace", 
                                fontSize: '14px'
                              }}
                            >
                              {/* Field type icon */}
                              {autocompleteType === 'identity' ? (
                                <svg className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                </svg>
                              ) : (
                                <svg className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                </svg>
                              )}
                              <span>{field}</span>
                            </button>
                          ))}
                        </div>
                      );
                    })()}
                  </div>

                  {/* Syntax/Field/Function/Conditional Error Display
                      Shows only the FIRST error (priority: syntax > function > field > conditional)
                      Displays typo suggestions when available
                      Warnings (yellow) vs Errors (red) based on severity
                  */}
                  {syntaxErrors.length > 0 && (() => {
                    const firstError = syntaxErrors[0];
                    const isWarning = firstError.severity === 'warning';
                    
                    // Get error title
                    let errorTitle = 'Syntax Error';
                    if (firstError.type === 'field') errorTitle = 'Unknown Field';
                    else if (firstError.type === 'function') errorTitle = 'Unknown Function';
                    else if (firstError.type === 'conditional') errorTitle = isWarning ? 'Warning' : 'Conditional Error';
                    
                    return (
                      <div 
                        className={`mt-2 p-3 border rounded-[6px] ${
                          isWarning 
                            ? 'bg-[#FFFBEB] border-[#FCD34D]' 
                            : 'bg-[#FEF2F2] border-[#FCA5A5]'
                        }`} 
                        style={{ marginTop: '8px' }}
                      >
                        <div className="flex items-start gap-2">
                          <svg 
                            className={`w-5 h-5 flex-shrink-0 mt-0.5 ${
                              isWarning ? 'text-[#92400E]' : 'text-[#991B1B]'
                            }`} 
                            fill="currentColor" 
                            viewBox="0 0 20 20"
                          >
                            <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                          </svg>
                          <div className="flex-1">
                            <h4 
                              className={`font-semibold mb-1 ${
                                isWarning ? 'text-[#92400E]' : 'text-[#991B1B]'
                              }`} 
                              style={{ fontFamily: 'var(--font-dm-sans)', fontSize: 'var(--text-sm)' }}
                            >
                              {errorTitle}
                            </h4>
                            <p 
                              className={`whitespace-pre-line ${
                                isWarning ? 'text-[#92400E]' : 'text-[#991B1B]'
                              }`} 
                              style={{ fontFamily: 'var(--font-dm-sans)', fontSize: 'var(--text-sm)' }}
                            >
                              {firstError.message}
                            </p>
                          </div>
                        </div>
                      </div>
                    );
                  })()}

                  <div className="pt-2">
                    <label className="block mb-1 text-text-tertiary" style={{ fontFamily: 'var(--font-dm-sans)', fontSize: 'var(--text-xs)' }}>
                      Preview:
                    </label>
                    {(() => {
                      // Hide preview only if ERRORS exist (not warnings)
                      const hasErrors = syntaxErrors.length > 0 && syntaxErrors[0].severity !== 'warning';
                      if (hasErrors) {
                        return (
                          <div className="px-3 py-2 bg-muted rounded-[var(--radius)] text-text-secondary" style={{ fontFamily: 'var(--font-dm-sans)', fontSize: 'var(--text-sm)' }}>
                            (cannot evaluate)
                          </div>
                        );
                      }

                      const trimmedExpr = expression.trim();
                      if (!trimmedExpr) {
                        return (
                          <div className="px-3 py-2 bg-muted rounded-[var(--radius)] text-text-secondary" style={{ fontFamily: 'var(--font-dm-sans)', fontSize: 'var(--text-sm)' }}>
                            (empty)
                          </div>
                        );
                      }
                      
                      // Check if expression contains conditionals
                      const hasIF = /IF\s*\(/i.test(trimmedExpr);
                      const hasCASE = /CASE\s+/i.test(trimmedExpr);
                      
                      if (hasIF || hasCASE) {
                        // Show multiple scenarios for conditional expressions
                        return (
                          <div className="space-y-2">
                            <div className="px-3 py-2 bg-muted rounded-[var(--radius)]" style={{ fontFamily: 'var(--font-dm-sans)', fontSize: 'var(--text-sm)' }}>
                              <div className="text-text-tertiary mb-2" style={{ fontSize: 'var(--text-xs)' }}>
                                With test data:
                              </div>
                              <div className="space-y-1.5">
                                <div className="flex items-start gap-2">
                                  <span className="text-text-tertiary">•</span>
                                  <div className="flex-1">
                                    <span className="text-text-tertiary">Default (dept=Engineering): </span>
                                    <span className="text-text-secondary font-medium">{evaluateExpression(trimmedExpr)}</span>
                                  </div>
                                </div>
                                <div className="flex items-start gap-2">
                                  <span className="text-text-tertiary">•</span>
                                  <div className="flex-1">
                                    <span className="text-text-tertiary">If dept=Sales: </span>
                                    <span className="text-text-secondary font-medium">
                                      {evaluateExpression(trimmedExpr, { ...testIdentityData, department: 'Sales' })}
                                    </span>
                                  </div>
                                </div>
                                <div className="flex items-start gap-2">
                                  <span className="text-text-tertiary">•</span>
                                  <div className="flex-1">
                                    <span className="text-text-tertiary">If dept=Marketing: </span>
                                    <span className="text-text-secondary font-medium">
                                      {evaluateExpression(trimmedExpr, { ...testIdentityData, department: 'Marketing' })}
                                    </span>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        );
                      }
                      
                      // Simple expression - show single result
                      return (
                        <div className="px-3 py-2 bg-muted rounded-[var(--radius)] text-text-secondary" style={{ fontFamily: 'var(--font-dm-sans)', fontSize: 'var(--text-sm)' }}>
                          {evaluateExpression(trimmedExpr)}
                        </div>
                      );
                    })()}
                  </div>
                </div>
              </>
            )}
          </div>

          {/* Advanced Section - Conditional Rules (only show in Guided mode) */}
          {configMode === 'guided' && (
          <div className="pt-4">
            <button
              onClick={() => {
                const newShowAdvanced = !showAdvanced;
                setShowAdvanced(newShowAdvanced);
                
                // If opening advanced and no conditions exist, create the first one
                if (newShowAdvanced && (!attribute.conditions || attribute.conditions.length === 0)) {
                  const newCondition: PerAttributeCondition = {
                    id: `cond-${Date.now()}`,
                    field: '',
                    operator: 'equals',
                    value: '',
                    operations: []
                  };
                  onUpdate({ conditions: [newCondition] });
                }
              }}
              className="flex items-center gap-2 text-text-secondary hover:text-text-primary transition-colors"
              style={{ fontFamily: 'var(--font-dm-sans)', fontSize: 'var(--text-sm)', fontWeight: 600 }}
            >
              {showAdvanced ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
              Add / Edit Rules
            </button>

            {showAdvanced && (
              <div className="mt-4 space-y-4">
                {/* Conditional Rules Section */}
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <label className="text-text-secondary font-medium" style={{ fontFamily: 'var(--font-dm-sans)', fontSize: 'var(--text-sm)' }}>
                      Conditional Rules
                    </label>
                    <button
                      onClick={() => {
                        const newCondition: PerAttributeCondition = {
                          id: `cond-${Date.now()}`,
                          field: '',
                          operator: 'equals',
                          value: '',
                          operations: []
                        };
                        onUpdate({ conditions: [...(attribute.conditions || []), newCondition] });
                      }}
                      className="flex items-center gap-1 px-2 py-1 text-primary hover:bg-muted rounded-[var(--radius)] transition-colors"
                      style={{ fontFamily: 'var(--font-dm-sans)', fontSize: 'var(--text-sm)' }}
                    >
                      <Plus className="w-4 h-4" />
                      Add Condition
                    </button>
                  </div>

                  {/* Display existing conditions */}
                  {attribute.conditions && attribute.conditions.length > 0 && (
                    <div className="space-y-3">
                      {attribute.conditions.map((condition, condIndex) => (
                        <div key={condition.id} className="p-3 bg-muted rounded-[var(--radius)] space-y-3">
                          {/* Condition criteria - single line */}
                          <div className="flex items-center gap-2">
                            <span className="text-foreground" style={{ fontFamily: 'var(--font-dm-sans)', fontSize: 'var(--text-sm)' }}>
                              If
                            </span>
                            <SearchableSelect
                              value={condition.field}
                              onChange={(value) => {
                                const updatedConditions = attribute.conditions?.map(c =>
                                  c.id === condition.id ? { ...c, field: value } : c
                                );
                                onUpdate({ conditions: updatedConditions });
                              }}
                              options={availableInputs
                                .filter(input => input.value.startsWith('identity.'))
                                .map(input => ({
                                  value: input.value.replace('identity.', ''),
                                  label: input.label,
                                  category: input.category
                                }))
                              }
                              placeholder="Select attribute"
                            />
                            <select
                              value={condition.operator}
                              onChange={(e) => {
                                const updatedConditions = attribute.conditions?.map(c =>
                                  c.id === condition.id ? { ...c, operator: e.target.value as any } : c
                                );
                                onUpdate({ conditions: updatedConditions });
                              }}
                              className="px-3 py-2 bg-input-background border border-border rounded-[var(--radius)] focus:outline-none focus:ring-2 focus:ring-ring text-text-primary"
                              style={{ fontFamily: 'var(--font-dm-sans)', fontSize: 'var(--text-sm)' }}
                            >
                              <option value="equals">equals</option>
                              <option value="notEquals">not equals</option>
                              <option value="contains">contains</option>
                            </select>
                            <input
                              type="text"
                              value={condition.value}
                              onChange={(e) => {
                                const updatedConditions = attribute.conditions?.map(c =>
                                  c.id === condition.id ? { ...c, value: e.target.value } : c
                                );
                                onUpdate({ conditions: updatedConditions });
                              }}
                              placeholder="value"
                              className="flex-1 px-3 py-2 bg-input-background border border-border rounded-[var(--radius)] focus:outline-none focus:ring-2 focus:ring-ring text-text-primary"
                              style={{ fontFamily: 'var(--font-dm-sans)', fontSize: 'var(--text-sm)' }}
                            />
                            <button
                              onClick={() => {
                                onUpdate({ 
                                  conditions: attribute.conditions?.filter(c => c.id !== condition.id) 
                                });
                              }}
                              className="p-2 hover:bg-destructive/10 text-destructive rounded-[var(--radius)] transition-colors"
                            >
                              <X className="w-4 h-4" />
                            </button>
                          </div>

                          {/* Then apply section with operations */}
                          <div className="pl-4 border-l-2 border-primary/30">
                            <label className="block mb-2 text-text-secondary font-medium" style={{ fontSize: 'var(--text-sm)', fontFamily: 'var(--font-dm-sans)' }}>
                              Then apply:
                            </label>
                            
                            <div className="space-y-2">
                              {condition.operations.map((op, opIndex) => (
                                <OperationEditor
                                  key={op.id}
                                  operation={op}
                                  index={opIndex}
                                  onUpdate={(updates) => {
                                    const updatedConditions = attribute.conditions?.map(c =>
                                      c.id === condition.id
                                        ? { ...c, operations: c.operations.map(o => o.id === op.id ? { ...o, ...updates } : o) }
                                        : c
                                    );
                                    onUpdate({ conditions: updatedConditions });
                                  }}
                                  onDelete={() => {
                                    const updatedConditions = attribute.conditions?.map(c =>
                                      c.id === condition.id
                                        ? { ...c, operations: c.operations.filter(o => o.id !== op.id) }
                                        : c
                                    );
                                    onUpdate({ conditions: updatedConditions });
                                  }}
                                  availableInputs={availableInputs}
                                />
                              ))}

                              <button
                                onClick={() => {
                                  const newOp: RuleOperation = {
                                    id: `op-${Date.now()}`,
                                    type: 'input',
                                    value: ''
                                  };
                                  const updatedConditions = attribute.conditions?.map(c =>
                                    c.id === condition.id ? { ...c, operations: [...c.operations, newOp] } : c
                                  );
                                  onUpdate({ conditions: updatedConditions });
                                }}
                                className="flex items-center gap-2 px-3 py-2 text-primary hover:bg-muted rounded-[var(--radius)] transition-colors"
                                style={{ fontFamily: 'var(--font-dm-sans)', fontSize: 'var(--text-sm)' }}
                              >
                                <Plus className="w-4 h-4" />
                                Add Operation
                              </button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
          )}

          {/* Revert Button */}
          <div className="flex justify-end pt-2 border-t border-border">
            <button
              onClick={(e) => {
                e.stopPropagation();
                onRevert();
              }}
              className="px-4 py-2 text-muted-foreground hover:text-foreground hover:bg-muted rounded-[var(--radius-button)] transition-colors"
              style={{ fontFamily: 'var(--font-dm-sans)', fontSize: 'var(--text-sm)', fontWeight: 600 }}
            >
              Revert to Inherited
            </button>
          </div>

          {/* Save Controls Footer */}
          <div className="pt-4 border-t border-border">
            <div className="flex items-center justify-between">
              {/* Status Indicator */}
              <div className="flex items-center gap-2">
                {!attribute.isSaved && (
                  <div className="flex items-center gap-2 text-muted-foreground" style={{ fontFamily: 'var(--font-dm-sans)', fontSize: 'var(--text-sm)' }}>
                    <div className="w-2 h-2 rounded-full bg-muted-foreground" />
                    <span>Not saved yet</span>
                  </div>
                )}
                {attribute.isSaved && !hasUnsavedChanges && attribute.lastSaved && (
                  <div className="flex items-center gap-2 text-[#23b26a]" style={{ fontFamily: 'var(--font-dm-sans)', fontSize: 'var(--text-sm)' }}>
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>Saved {formatLastSaved(attribute.lastSaved)}</span>
                  </div>
                )}
                {hasUnsavedChanges && (
                  <div className="flex items-center gap-2 text-[#ca8504]" style={{ fontFamily: 'var(--font-dm-sans)', fontSize: 'var(--text-sm)' }}>
                    <div className="w-2 h-2 rounded-full bg-[#ca8504]" />
                    <span>Unsaved changes</span>
                  </div>
                )}
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-2">
                {hasUnsavedChanges && (
                  <button
                    onClick={handleDiscard}
                    className="px-4 py-2 text-muted-foreground hover:text-foreground hover:bg-muted rounded-[var(--radius-button)] transition-colors"
                    style={{ fontFamily: 'var(--font-dm-sans)', fontSize: 'var(--text-sm)', fontWeight: 600 }}
                  >
                    Discard Changes
                  </button>
                )}
                <button
                  onClick={handleSave}
                  disabled={isSaving || (!hasUnsavedChanges && attribute.isSaved)}
                  className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-[var(--radius-button)] hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed transition-colors shadow-[var(--elevation-sm)]"
                  style={{ fontFamily: 'var(--font-dm-sans)', fontSize: 'var(--text-sm)', fontWeight: 600 }}
                >
                  {isSaving && (
                    <svg className="animate-spin h-4 w-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                  )}
                  <Save className="w-4 h-4" />
                  {isSaving ? 'Saving...' : 'Save Rule'}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Operation Editor Component
interface OperationEditorProps {
  operation: RuleOperation;
  index: number;
  onUpdate: (updates: Partial<RuleOperation>) => void;
  onDelete: () => void;
  availableInputs: { value: string; label: string; category?: string }[];
}

function OperationEditor({ operation, index, onUpdate, onDelete, availableInputs }: OperationEditorProps) {
  const operationTypeOptions = [
    {
      options: [
        { value: 'input', label: 'Input' },
        { value: 'text', label: 'Text' },
        { value: 'concat', label: 'Concatenate' },
        { value: 'substring', label: 'Substring' },
        { value: 'regex', label: 'Regex' },
        { value: 'transform', label: 'Transform' }
      ]
    }
  ];

  return (
    <div className="flex items-start gap-2">
      <span className="text-text-tertiary mt-2" style={{ fontFamily: 'var(--font-dm-sans)', fontSize: 'var(--text-sm)' }}>
        {index + 1}.
      </span>
      <div className="flex-1 space-y-2">
        <div className="flex gap-2">
          <DropdownButton
            value={operation.type}
            onChange={(value) => onUpdate({ type: value as any })}
            groupedOptions={operationTypeOptions}
            placeholder="Select operation"
          />

          {operation.type === 'input' && (
            <div className="flex-1">
              <SearchableSelect
                value={operation.value}
                onChange={(value) => onUpdate({ value })}
                options={availableInputs}
                placeholder="Select input attribute"
                allowClear
              />
            </div>
          )}

          {operation.type === 'text' && (
            <input
              type="text"
              value={operation.value}
              onChange={(e) => onUpdate({ value: e.target.value })}
              placeholder="Enter text literal"
              className="flex-1 px-3 py-2 bg-input-background border border-border rounded-[var(--radius)] focus:outline-none focus:ring-2 focus:ring-ring text-text-primary"
              style={{ fontFamily: 'var(--font-dm-sans)' }}
            />
          )}

          {operation.type === 'substring' && (
            <div className="flex-1 flex gap-2">
              <input
                type="number"
                value={operation.params?.start || '0'}
                onChange={(e) => onUpdate({ params: { ...operation.params, start: e.target.value } })}
                placeholder="Start"
                className="w-24 px-3 py-2 bg-input-background border border-border rounded-[var(--radius)] focus:outline-none focus:ring-2 focus:ring-ring text-text-primary"
                style={{ fontFamily: 'var(--font-dm-sans)' }}
              />
              <input
                type="number"
                value={operation.params?.length || ''}
                onChange={(e) => onUpdate({ params: { ...operation.params, length: e.target.value } })}
                placeholder="Length"
                className="w-24 px-3 py-2 bg-input-background border border-border rounded-[var(--radius)] focus:outline-none focus:ring-2 focus:ring-ring text-text-primary"
                style={{ fontFamily: 'var(--font-dm-sans)' }}
              />
            </div>
          )}

          {operation.type === 'regex' && (
            <div className="flex-1 flex gap-2">
              <input
                type="text"
                value={operation.params?.pattern || ''}
                onChange={(e) => onUpdate({ params: { ...operation.params, pattern: e.target.value } })}
                placeholder="Pattern"
                className="flex-1 px-3 py-2 bg-input-background border border-border rounded-[var(--radius)] focus:outline-none focus:ring-2 focus:ring-ring text-text-primary"
                style={{ fontFamily: 'var(--font-dm-sans)' }}
              />
              <input
                type="text"
                value={operation.params?.replacement || ''}
                onChange={(e) => onUpdate({ params: { ...operation.params, replacement: e.target.value } })}
                placeholder="Replacement"
                className="flex-1 px-3 py-2 bg-input-background border border-border rounded-[var(--radius)] focus:outline-none focus:ring-2 focus:ring-ring text-text-primary"
                style={{ fontFamily: 'var(--font-dm-sans)' }}
              />
            </div>
          )}

          {operation.type === 'transform' && (
            <select
              value={operation.params?.transformType || 'lowercase'}
              onChange={(e) => onUpdate({ params: { ...operation.params, transformType: e.target.value } })}
              className="flex-1 px-3 py-2 bg-input-background border border-border rounded-[var(--radius)] focus:outline-none focus:ring-2 focus:ring-ring text-text-primary"
              style={{ fontFamily: 'var(--font-dm-sans)' }}
            >
              <option value="lowercase">Lowercase</option>
              <option value="uppercase">Uppercase</option>
              <option value="capitalize">Capitalize First Letter</option>
            </select>
          )}

          <button
            onClick={onDelete}
            className="p-2 hover:bg-destructive/10 text-destructive rounded-[var(--radius)] transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}

// Draggable Operation Component
interface DraggableOperationProps {
  operation: RuleOperation;
  index: number;
  moveOperation: (dragIndex: number, hoverIndex: number) => void;
  onUpdate: (updates: Partial<RuleOperation>) => void;
  onDelete: () => void;
  availableInputs: { value: string; label: string; category?: string }[];
}

function DraggableOperation({ operation, index, moveOperation, onUpdate, onDelete, availableInputs }: DraggableOperationProps) {
  const ref = useRef<HTMLDivElement>(null);

  const [{ isDragging }, drag] = useDrag({
    type: 'operation',
    item: { index },
    collect: (monitor) => ({
      isDragging: monitor.isDragging()
    })
  });

  const [{ isOver }, drop] = useDrop({
    accept: 'operation',
    hover(item: { index: number }) {
      if (!ref.current) {
        return;
      }

      const dragIndex = item.index;
      const hoverIndex = index;

      if (dragIndex === hoverIndex) {
        return;
      }

      moveOperation(dragIndex, hoverIndex);

      item.index = hoverIndex;
    },
    collect: (monitor) => ({
      isOver: monitor.isOver()
    })
  });

  const opacity = isDragging ? 0.5 : 1;
  const backgroundColor = isOver ? 'var(--muted)' : 'transparent';

  drag(drop(ref) as any);

  return (
    <div
      ref={ref}
      style={{ opacity }}
      className="group relative transition-opacity"
    >
      <div className="flex items-start gap-2">
        {/* Drag Handle */}
        <div className="cursor-move p-1 text-muted-foreground hover:text-text-secondary transition-colors">
          <GripVertical className="w-4 h-4" />
        </div>
        
        {/* Operation Content */}
        <div className="flex-1">
          <OperationEditor
            operation={operation}
            index={index}
            onUpdate={onUpdate}
            onDelete={onDelete}
            availableInputs={availableInputs}
          />
        </div>
      </div>
      
      {/* Drop indicator */}
      {isOver && (
        <div className="absolute inset-0 border-2 border-primary rounded-[var(--radius)] pointer-events-none" />
      )}
    </div>
  );
}