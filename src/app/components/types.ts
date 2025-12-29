// Core types for rule set-based attribute mapping

export interface RuleOperation {
  id: string;
  type: 'input' | 'text' | 'substring' | 'regex' | 'concat' | 'transform';
  value: string;
  params?: { [key: string]: string };
}

export interface PerAttributeCondition {
  id: string;
  field: string;
  operator: 'equals' | 'notEquals' | 'contains';
  value: string;
  operations: RuleOperation[];
}

export interface AttributeMapping {
  id?: string; // Unique identifier for React keys
  attributeName: string;
  isUnique: boolean;
  incrementer: string;
  inheritFromApp?: string;
  operations: RuleOperation[];
  conditions?: PerAttributeCondition[]; // Advanced: per-attribute conditions
  isOverridden: boolean; // True if this attribute is customized in this rule set
  isSaved?: boolean; // True if this attribute has been saved
  lastSaved?: Date; // Timestamp of last save
}

export interface RuleSetCondition {
  field: string;
  operator: 'equals' | 'notEquals' | 'contains';
  value: string;
}

export interface RuleSet {
  id: string;
  name: string;
  conditions: RuleSetCondition[]; // Changed from single condition to array for AND logic
  inheritsFrom: string | null;
  attributes: AttributeMapping[];
}

export interface TestIdentity {
  id: string;
  name: string;
  attributes: { [key: string]: string };
}

export interface TestResult {
  identityId: string;
  identityName: string;
  appliedRuleSetId: string;
  appliedRuleSetName: string;
  outputs: {
    [attributeName: string]: {
      value: string;
      source: string; // e.g., "Modified from Default in Contractors" or "Inherited from Default"
    };
  };
}