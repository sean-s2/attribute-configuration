import { useState } from 'react';
import { Play, X, CheckCircle2, XCircle } from 'lucide-react';
import { SearchableSelect } from './SearchableSelect';
import { RuleSet, AttributeMapping, RuleOperation, TestIdentity, TestResult } from './types';

interface TestPanelProps {
  ruleSets: RuleSet[];
  identities: TestIdentity[];
  activeRuleSetId?: string; // Currently selected rule set in the UI
}

export function TestPanel({ ruleSets, identities, activeRuleSetId }: TestPanelProps) {
  const [selectedIdentityId, setSelectedIdentityId] = useState<string>('');
  const [testResult, setTestResult] = useState<TestResult | null>(null);

  const evaluateOperations = (operations: RuleOperation[], identity: TestIdentity): string => {
    let result = '';

    operations.forEach(op => {
      if (op.type === 'input' && op.value) {
        const field = op.value.replace('identity.', '');
        const value = identity.attributes[field];
        result += value || '';
      } else if (op.type === 'text') {
        result += op.value;
      } else if (op.type === 'substring' && result) {
        const start = parseInt(op.params?.start || '0');
        const length = op.params?.length ? parseInt(op.params.length) : undefined;
        result = result.substring(start, length ? start + length : undefined);
      } else if (op.type === 'regex' && result && op.params?.pattern) {
        try {
          const regex = new RegExp(op.params.pattern, 'g');
          result = result.replace(regex, op.params.replacement || '');
        } catch (error) {
          console.error('Invalid regex pattern:', error);
        }
      } else if (op.type === 'transform' && result) {
        const transformType = op.params?.transformType || 'lowercase';
        if (transformType === 'lowercase') {
          result = result.toLowerCase();
        } else if (transformType === 'uppercase') {
          result = result.toUpperCase();
        } else if (transformType === 'capitalize') {
          result = result.charAt(0).toUpperCase() + result.slice(1).toLowerCase();
        }
      }
    });

    return result;
  };

  // Check if an identity matches a rule set's conditions
  const checkRuleSetMatch = (identity: TestIdentity, ruleSet: RuleSet): boolean => {
    // If no conditions, it always matches (like Default rule set)
    if (!ruleSet.conditions || ruleSet.conditions.length === 0) {
      return true;
    }

    // Check if ALL conditions match (AND logic)
    return ruleSet.conditions.every(condition => {
      const fieldValue = identity.attributes[condition.field];
      if (!fieldValue) return false;

      if (condition.operator === 'equals') {
        return fieldValue === condition.value;
      } else if (condition.operator === 'notEquals') {
        return fieldValue !== condition.value;
      } else if (condition.operator === 'contains') {
        return fieldValue.includes(condition.value);
      }
      
      return false;
    });
  };

  const findMatchingRuleSet = (identity: TestIdentity): RuleSet => {
    // Find the most specific matching rule set (most conditions)
    let bestMatch: RuleSet | null = null;
    let maxMatchedConditions = 0;

    for (const ruleSet of ruleSets) {
      // Skip rule sets with no conditions (like Default)
      if (!ruleSet.conditions || ruleSet.conditions.length === 0) continue;
      
      // Check if ALL conditions match (AND logic)
      const allConditionsMatch = checkRuleSetMatch(identity, ruleSet);

      // If all conditions match, check if this is more specific than previous best
      if (allConditionsMatch) {
        const conditionCount = ruleSet.conditions.length;
        
        // Pick the rule set with the most conditions (most specific)
        // If tied, tab order (first in array) wins
        if (conditionCount > maxMatchedConditions) {
          bestMatch = ruleSet;
          maxMatchedConditions = conditionCount;
        }
      }
    }

    // If a matching rule set was found, return it
    // Otherwise, default to first rule set (should be "Default")
    return bestMatch || ruleSets[0];
  };

  const getEffectiveAttribute = (attributeName: string, ruleSet: RuleSet): { attribute: AttributeMapping; source: string } | null => {
    // Look for attribute in current rule set
    const attr = ruleSet.attributes.find(a => a.attributeName === attributeName);
    if (attr && attr.isOverridden) {
      return { attribute: attr, source: `Modified from Default in ${ruleSet.name}` };
    }

    // Walk up inheritance chain
    if (ruleSet.inheritsFrom) {
      const parentRuleSet = ruleSets.find(rs => rs.id === ruleSet.inheritsFrom);
      if (parentRuleSet) {
        const inherited = getEffectiveAttribute(attributeName, parentRuleSet);
        if (inherited) {
          return { attribute: inherited.attribute, source: `Inherited from ${parentRuleSet.name}` };
        }
      }
    }

    // Check if attribute exists in current rule set but not overridden
    if (attr) {
      return { attribute: attr, source: `Defined in ${ruleSet.name}` };
    }

    return null;
  };

  const runTest = () => {
    const identity = identities.find(i => i.id === selectedIdentityId);
    if (!identity) return;

    // Use the active/selected rule set for testing, or find matching one if not specified
    const testRuleSet = activeRuleSetId 
      ? ruleSets.find(rs => rs.id === activeRuleSetId) || findMatchingRuleSet(identity)
      : findMatchingRuleSet(identity);
    
    // Collect all unique attribute names across all rule sets
    const allAttributeNames = new Set<string>();
    ruleSets.forEach(rs => {
      rs.attributes.forEach(attr => allAttributeNames.add(attr.attributeName));
    });

    const outputs: TestResult['outputs'] = {};

    allAttributeNames.forEach(attrName => {
      const effective = getEffectiveAttribute(attrName, testRuleSet);
      if (effective) {
        const value = evaluateOperations(effective.attribute.operations, identity);
        outputs[attrName] = {
          value,
          source: effective.source
        };
      }
    });

    setTestResult({
      identityId: identity.id,
      identityName: identity.name,
      appliedRuleSetId: testRuleSet.id,
      appliedRuleSetName: testRuleSet.name,
      outputs
    });
  };

  const clearTest = () => {
    setSelectedIdentityId('');
    setTestResult(null);
  };

  const identityOptions = identities.map(i => ({
    value: i.id,
    label: i.name
  }));

  const selectedIdentity = identities.find(i => i.id === selectedIdentityId);

  return (
    <div className="h-full flex flex-col bg-card">
      <div className="p-6 border-b border-border">
        <div className="flex items-start justify-between mb-4">
          <div>
            <h3 className="mb-1 text-text-primary" style={{ fontFamily: 'var(--font-dm-sans)', fontSize: 'var(--text-lg)', fontWeight: 600 }}>
              Test Configuration
            </h3>
            <p className="text-text-tertiary" style={{ fontFamily: 'var(--font-dm-sans)', fontSize: 'var(--text-sm)' }}>
              Select an identity to preview attribute outputs
            </p>
          </div>
          {(selectedIdentityId || testResult) && (
            <button
              onClick={clearTest}
              className="flex items-center gap-2 px-3 py-2 text-text-secondary hover:text-text-primary hover:bg-muted rounded-[var(--radius-button)] transition-colors cursor-pointer"
              style={{ fontFamily: 'var(--font-dm-sans)', fontSize: 'var(--text-sm)', fontWeight: 600 }}
            >
              <X className="w-4 h-4" />
              Clear
            </button>
          )}
        </div>
        
        <div className="space-y-4">
          <div>
            <label className="block mb-2 text-text-secondary font-medium" style={{ fontFamily: 'var(--font-dm-sans)', fontSize: 'var(--text-sm)' }}>
              Select Identity
            </label>
            <SearchableSelect
              value={selectedIdentityId}
              onChange={setSelectedIdentityId}
              options={identityOptions}
              placeholder="Choose an identity to test"
            />
          </div>

          <button
            onClick={runTest}
            disabled={!selectedIdentityId}
            className="w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-primary text-primary-foreground rounded-[var(--radius-button)] hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed transition-colors shadow-[var(--elevation-sm)] cursor-pointer"
            style={{ fontFamily: 'var(--font-dm-sans)', fontWeight: 600 }}
          >
            <Play className="w-4 h-4" />
            Run Test
          </button>
        </div>
      </div>

      {selectedIdentity && (
        <div className="flex-1 overflow-y-auto p-6">
          <div className="mb-6">
            <h4 className="mb-3 text-text-primary font-medium" style={{ fontFamily: 'var(--font-dm-sans)', fontSize: 'var(--text-md)' }}>
              Source Attributes
            </h4>
            <div className="p-4 bg-muted rounded-[var(--radius-card)] space-y-2">
              {Object.entries(selectedIdentity.attributes).map(([key, value]) => (
                <div key={key} className="flex justify-between gap-4" style={{ fontFamily: 'var(--font-dm-sans)', fontSize: 'var(--text-sm)' }}>
                  <span className="text-text-secondary font-medium">{key}:</span>
                  <span className="text-text-primary">{value}</span>
                </div>
              ))}
            </div>
          </div>

          {testResult && (
            <div>
              <div className="mb-4 p-4 bg-primary/10 border border-primary/30 rounded-[var(--radius-card)]">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1">
                    <div className="text-text-secondary mb-1" style={{ fontFamily: 'var(--font-dm-sans)', fontSize: 'var(--text-xs)', fontWeight: 600 }}>
                      APPLIED RULE SET
                    </div>
                    <div className="text-text-primary mb-3" style={{ fontFamily: 'var(--font-dm-sans)', fontSize: 'var(--text-md)', fontWeight: 600 }}>
                      {testResult.appliedRuleSetName}
                    </div>
                    
                    {/* Match Indicator */}
                    {(() => {
                      const appliedRuleSet = ruleSets.find(rs => rs.id === testResult.appliedRuleSetId);
                      if (!appliedRuleSet) return null;
                      
                      const isMatch = checkRuleSetMatch(selectedIdentity!, appliedRuleSet);
                      const hasConditions = appliedRuleSet.conditions && appliedRuleSet.conditions.length > 0;
                      
                      // Don't show indicator for Default rule set (no conditions)
                      if (!hasConditions) return null;
                      
                      return (
                        <div className={`flex items-center gap-2 px-3 py-2 rounded-[var(--radius-sm)] ${isMatch ? 'bg-success/10 border border-success/30' : 'bg-destructive/10 border border-destructive/30'}`}>
                          {isMatch ? (
                            <CheckCircle2 className="w-4 h-4" style={{ color: 'var(--success)' }} />
                          ) : (
                            <XCircle className="w-4 h-4" style={{ color: 'var(--destructive)' }} />
                          )}
                          <span
                            className={isMatch ? 'text-success' : 'text-destructive'}
                            style={{ fontFamily: 'var(--font-dm-sans)', fontSize: 'var(--text-sm)', fontWeight: 600 }}
                          >
                            {isMatch ? 'Matches Rule Set Conditions' : 'Does Not Match Rule Set Conditions'}
                          </span>
                        </div>
                      );
                    })()}
                  </div>
                </div>
              </div>

              <h4 className="mb-3 text-text-primary font-medium" style={{ fontFamily: 'var(--font-dm-sans)', fontSize: 'var(--text-md)' }}>
                Calculated Outputs
              </h4>
              <div className="space-y-3">
                {Object.entries(testResult.outputs).map(([key, output]) => (
                  <div key={key} className="p-4 bg-accent/10 border border-accent/30 rounded-[var(--radius-card)]">
                    <div className="flex flex-col gap-1 mb-2">
                      <div className="text-text-secondary font-medium" style={{ fontFamily: 'var(--font-dm-sans)', fontSize: 'var(--text-xs)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                        {key}
                      </div>
                      <div className="text-text-tertiary" style={{ fontFamily: 'var(--font-dm-sans)', fontSize: 'var(--text-xs)' }}>
                        ({output.source.replace(/Modified from Default in/i, 'Modified from Default in').replace(/^(.)/, (m) => m.toUpperCase())})
                      </div>
                    </div>
                    <div className="text-text-primary" style={{ fontFamily: 'var(--font-inter)', fontSize: 'var(--text-base)', fontWeight: 500 }}>
                      {output.value || <span className="text-text-tertiary italic">empty</span>}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}