import { useState } from 'react';
import { Plus, X, ChevronDown, ChevronUp, Save } from 'lucide-react';
import { SearchableSelect } from './SearchableSelect';
import { Checkbox } from './ui/checkbox';
import { DropdownButton, DropdownOptionGroup } from './ui/DropdownButton';

export interface RuleOperation {
  id: string;
  type: 'input' | 'text' | 'substring' | 'regex' | 'concat' | 'transform';
  value: string;
  params?: { [key: string]: string };
}

export interface ConditionalRule {
  id: string;
  attribute: string;
  value: string;
  operations: RuleOperation[];
}

export interface AttributeRule {
  id: string;
  attributeName: string;
  isUnique: boolean;
  incrementer: string;
  inheritedFrom?: string;
  conditions: ConditionalRule[];
  defaultOperations: RuleOperation[];
  isSaved?: boolean;
  lastSaved?: Date;
}

interface AttributeRuleBuilderProps {
  rule: AttributeRule;
  onUpdate: (rule: AttributeRule) => void;
  onDelete: () => void;
  onSave: (rule: AttributeRule) => void;
  availableInputs: { value: string; label: string; category?: string }[];
  availableApps: string[];
  allRules?: AttributeRule[];
}

export function AttributeRuleBuilder({
  rule,
  onUpdate,
  onDelete,
  onSave,
  availableInputs,
  availableApps,
  allRules = []
}: AttributeRuleBuilderProps) {
  const [isExpanded, setIsExpanded] = useState(!rule.isSaved);
  const [isSaving, setIsSaving] = useState(false);
  const [savedSnapshot, setSavedSnapshot] = useState<string>(
    rule.isSaved ? JSON.stringify(rule) : ''
  );

  const hasUnsavedChanges = rule.isSaved && savedSnapshot !== JSON.stringify({ ...rule, isSaved: rule.isSaved, lastSaved: rule.lastSaved });

  const handleSave = async () => {
    setIsSaving(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const savedRule = { ...rule, isSaved: true, lastSaved: new Date() };
    setSavedSnapshot(JSON.stringify(savedRule));
    onSave(savedRule);
    setIsSaving(false);
  };

  const handleDiscard = () => {
    if (savedSnapshot) {
      const originalRule = JSON.parse(savedSnapshot);
      onUpdate(originalRule);
    }
  };

  const handleUpdate = (updates: Partial<AttributeRule>) => {
    onUpdate({ ...rule, ...updates });
  };

  // Prepare grouped options for inheritance dropdown
  const inheritanceOptions = (): DropdownOptionGroup[] => {
    const groups: DropdownOptionGroup[] = [];
    
    // Base options group
    groups.push({
      groupLabel: 'Base Options',
      options: [
        { value: '', label: 'None - Create new rule' },
        { value: 'use-username', label: "Use this app's existing username rule" }
      ]
    });
    
    // Saved Rules group (if any exist)
    const savedRules = allRules.filter(r => r.isSaved && r.attributeName && r.id !== rule.id);
    if (savedRules.length > 0) {
      groups.push({
        groupLabel: 'Saved Rules',
        options: savedRules.map(savedRule => ({
          value: `saved-${savedRule.id}`,
          label: `Use saved rule: ${savedRule.attributeName}`
        }))
      });
    }
    
    // Other Applications group
    if (availableApps.length > 0) {
      groups.push({
        groupLabel: 'Other Applications',
        options: availableApps.map(app => ({
          value: app,
          label: `Use rule from ${app}`
        }))
      });
    }
    
    return groups;
  };

  const formatLastSaved = (date: Date) => {
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    
    if (diffMins < 1) return 'just now';
    if (diffMins === 1) return '1 minute ago';
    if (diffMins < 60) return `${diffMins} minutes ago`;
    
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  const addOperation = (operationList: RuleOperation[], isCondition: boolean, conditionId?: string) => {
    const newOperation: RuleOperation = {
      id: `op-${Date.now()}`,
      type: 'input',
      value: ''
    };

    if (isCondition && conditionId) {
      const updatedConditions = rule.conditions.map(cond => {
        if (cond.id === conditionId) {
          return { ...cond, operations: [...cond.operations, newOperation] };
        }
        return cond;
      });
      handleUpdate({ ...rule, conditions: updatedConditions });
    } else {
      handleUpdate({ ...rule, defaultOperations: [...rule.defaultOperations, newOperation] });
    }
  };

  const updateOperation = (opId: string, updates: Partial<RuleOperation>, isCondition: boolean, conditionId?: string) => {
    if (isCondition && conditionId) {
      const updatedConditions = rule.conditions.map(cond => {
        if (cond.id === conditionId) {
          const updatedOps = cond.operations.map(op =>
            op.id === opId ? { ...op, ...updates } : op
          );
          return { ...cond, operations: updatedOps };
        }
        return cond;
      });
      handleUpdate({ ...rule, conditions: updatedConditions });
    } else {
      const updatedOps = rule.defaultOperations.map(op =>
        op.id === opId ? { ...op, ...updates } : op
      );
      handleUpdate({ ...rule, defaultOperations: updatedOps });
    }
  };

  const removeOperation = (opId: string, isCondition: boolean, conditionId?: string) => {
    if (isCondition && conditionId) {
      const updatedConditions = rule.conditions.map(cond => {
        if (cond.id === conditionId) {
          return { ...cond, operations: cond.operations.filter(op => op.id !== opId) };
        }
        return cond;
      });
      handleUpdate({ ...rule, conditions: updatedConditions });
    } else {
      handleUpdate({ ...rule, defaultOperations: rule.defaultOperations.filter(op => op.id !== opId) });
    }
  };

  const addCondition = () => {
    const newCondition: ConditionalRule = {
      id: `cond-${Date.now()}`,
      attribute: '',
      value: '',
      operations: []
    };
    handleUpdate({ ...rule, conditions: [...rule.conditions, newCondition] });
  };

  const updateCondition = (condId: string, updates: Partial<ConditionalRule>) => {
    const updatedConditions = rule.conditions.map(cond =>
      cond.id === condId ? { ...cond, ...updates } : cond
    );
    handleUpdate({ ...rule, conditions: updatedConditions });
  };

  const removeCondition = (condId: string) => {
    handleUpdate({ ...rule, conditions: rule.conditions.filter(cond => cond.id !== condId) });
  };

  const renderOperationBuilder = (operations: RuleOperation[], isCondition: boolean, conditionId?: string) => {
    return (
      <div className="space-y-2">
        {operations.map((op, index) => (
          <div key={op.id} className="flex items-start gap-2">
            <div className="flex-1 space-y-2">
              <div className="flex gap-2">
                <select
                  value={op.type}
                  onChange={(e) => updateOperation(op.id, { type: e.target.value as any }, isCondition, conditionId)}
                  className="px-3 py-2 bg-input-background border border-border rounded-[var(--radius)] focus:outline-none focus:ring-2 focus:ring-ring"
                  style={{ fontFamily: 'var(--font-dm-sans)' }}
                >
                  <option value="input">Input</option>
                  <option value="text">Text</option>
                  <option value="concat">Concatenate</option>
                  <option value="substring">Substring</option>
                  <option value="regex">Regex</option>
                  <option value="transform">Transform</option>
                </select>

                {op.type === 'input' && (
                  <div className="flex-1">
                    <SearchableSelect
                      value={op.value}
                      onChange={(value) => updateOperation(op.id, { value }, isCondition, conditionId)}
                      options={availableInputs}
                      placeholder="Select input attribute"
                      allowClear
                    />
                  </div>
                )}

                {op.type === 'text' && (
                  <input
                    type="text"
                    value={op.value}
                    onChange={(e) => updateOperation(op.id, { value: e.target.value }, isCondition, conditionId)}
                    placeholder="Enter text literal"
                    className="flex-1 px-3 py-2 bg-input-background border border-border rounded-[var(--radius)] focus:outline-none focus:ring-2 focus:ring-ring"
                    style={{ fontFamily: 'var(--font-dm-sans)' }}
                  />
                )}

                {op.type === 'substring' && (
                  <div className="flex-1 flex gap-2">
                    <input
                      type="number"
                      value={op.params?.start || '0'}
                      onChange={(e) => updateOperation(op.id, { params: { ...op.params, start: e.target.value } }, isCondition, conditionId)}
                      placeholder="Start"
                      className="w-24 px-3 py-2 bg-input-background border border-border rounded-[var(--radius)] focus:outline-none focus:ring-2 focus:ring-ring"
                      style={{ fontFamily: 'var(--font-dm-sans)' }}
                    />
                    <input
                      type="number"
                      value={op.params?.length || ''}
                      onChange={(e) => updateOperation(op.id, { params: { ...op.params, length: e.target.value } }, isCondition, conditionId)}
                      placeholder="Length"
                      className="w-24 px-3 py-2 bg-input-background border border-border rounded-[var(--radius)] focus:outline-none focus:ring-2 focus:ring-ring"
                      style={{ fontFamily: 'var(--font-dm-sans)' }}
                    />
                  </div>
                )}

                {op.type === 'regex' && (
                  <div className="flex-1 flex gap-2">
                    <input
                      type="text"
                      value={op.params?.pattern || ''}
                      onChange={(e) => updateOperation(op.id, { params: { ...op.params, pattern: e.target.value } }, isCondition, conditionId)}
                      placeholder="Pattern"
                      className="flex-1 px-3 py-2 bg-input-background border border-border rounded-[var(--radius)] focus:outline-none focus:ring-2 focus:ring-ring"
                      style={{ fontFamily: 'var(--font-dm-sans)' }}
                    />
                    <input
                      type="text"
                      value={op.params?.replacement || ''}
                      onChange={(e) => updateOperation(op.id, { params: { ...op.params, replacement: e.target.value } }, isCondition, conditionId)}
                      placeholder="Replacement"
                      className="flex-1 px-3 py-2 bg-input-background border border-border rounded-[var(--radius)] focus:outline-none focus:ring-2 focus:ring-ring"
                      style={{ fontFamily: 'var(--font-dm-sans)' }}
                    />
                  </div>
                )}

                {op.type === 'transform' && (
                  <select
                    value={op.params?.transformType || 'lowercase'}
                    onChange={(e) => updateOperation(op.id, { params: { ...op.params, transformType: e.target.value } }, isCondition, conditionId)}
                    className="flex-1 px-3 py-2 bg-input-background border border-border rounded-[var(--radius)] focus:outline-none focus:ring-2 focus:ring-ring"
                    style={{ fontFamily: 'var(--font-dm-sans)' }}
                  >
                    <option value="lowercase">Lowercase</option>
                    <option value="uppercase">Uppercase</option>
                    <option value="capitalize">Capitalize First Letter</option>
                  </select>
                )}
              </div>
            </div>

            <button
              onClick={() => removeOperation(op.id, isCondition, conditionId)}
              className="p-2 hover:bg-destructive/10 text-destructive rounded-[var(--radius)] transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        ))}

        <button
          onClick={() => addOperation(operations, isCondition, conditionId)}
          className="flex items-center gap-2 px-3 py-2 text-primary hover:bg-muted rounded-[var(--radius)] transition-colors"
          style={{ fontFamily: 'var(--font-dm-sans)' }}
        >
          <Plus className="w-4 h-4" />
          Add Operation
        </button>
      </div>
    );
  };

  return (
    <div className="border border-border rounded-[var(--radius)] bg-card">
      <div
        className="flex items-center gap-3 px-4 py-3 cursor-pointer hover:bg-muted/50 transition-colors"
        onClick={() => setIsExpanded(!isExpanded)}
      >
        <button className="p-1">
          {isExpanded ? (
            <ChevronUp className="w-5 h-5 text-muted-foreground" />
          ) : (
            <ChevronDown className="w-5 h-5 text-muted-foreground" />
          )}
        </button>
        <div className="flex-1">
          <h4 className="text-foreground">{rule.attributeName || 'New Attribute'}</h4>
          {rule.inheritedFrom && (
            <p className="text-muted-foreground" style={{ fontSize: 'var(--text-xs)', fontFamily: 'var(--font-dm-sans)' }}>
              Inherited from: {rule.inheritedFrom}
            </p>
          )}
        </div>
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

      {isExpanded && (
        <div className="px-4 py-4 border-t border-border space-y-4">
          {/* Attribute Name */}
          <div>
            <label className="block mb-2 text-text-secondary font-medium">Attribute Name</label>
            <input
              type="text"
              value={rule.attributeName}
              onChange={(e) => handleUpdate({ ...rule, attributeName: e.target.value })}
              placeholder="e.g., samaccountname, upn, email"
              className="w-full px-3 py-2 bg-input-background border border-border rounded-[var(--radius)] focus:outline-none focus:ring-2 focus:ring-ring"
              style={{ fontFamily: 'var(--font-dm-sans)' }}
            />
          </div>

          {/* Inherit from another app */}
          <div>
            <label className="block mb-2 text-text-secondary font-medium">Inherit From Application</label>
            <DropdownButton
              value={rule.inheritedFrom || ''}
              onChange={(value) => handleUpdate({ ...rule, inheritedFrom: value || undefined })}
              groupedOptions={inheritanceOptions()}
              placeholder="None - Create new rule"
            />
          </div>

          {/* Uniqueness */}
          <div className="flex items-center gap-4">
            <label className="flex items-center gap-2 cursor-pointer">
              <Checkbox
                checked={rule.isUnique}
                onCheckedChange={(checked) => handleUpdate({ isUnique: checked as boolean })}
              />
              <span className="text-text-secondary text-sm font-medium" style={{ fontFamily: 'var(--font-dm-sans)' }}>Force Uniqueness</span>
            </label>

            {rule.isUnique && (
              <div className="flex items-center gap-2">
                <label className="text-text-secondary font-medium" style={{ fontFamily: 'var(--font-dm-sans)' }}>Incrementer:</label>
                <input
                  type="text"
                  value={rule.incrementer}
                  onChange={(e) => handleUpdate({ ...rule, incrementer: e.target.value })}
                  placeholder="e.g., 2, 3, 4..."
                  className="w-32 px-3 py-2 bg-input-background border border-border rounded-[var(--radius)] focus:outline-none focus:ring-2 focus:ring-ring"
                  style={{ fontFamily: 'var(--font-dm-sans)' }}
                />
              </div>
            )}
          </div>

          {/* Default Operations */}
          <div>
            <label className="block mb-3 text-text-secondary font-medium">
              {rule.conditions.length > 0 ? 'Default Operations (when no conditions match)' : 'Operations'}
            </label>
            {renderOperationBuilder(rule.defaultOperations, false)}
          </div>

          {/* Conditional Rules */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <label className="text-text-secondary font-medium">Conditional Rules</label>
              <button
                onClick={addCondition}
                className="flex items-center gap-2 px-3 py-1.5 text-primary hover:bg-muted rounded-[var(--radius)] transition-colors"
                style={{ fontFamily: 'var(--font-dm-sans)', fontSize: 'var(--text-sm)' }}
              >
                <Plus className="w-4 h-4" />
                Add Condition
              </button>
            </div>

            {rule.conditions.map((condition) => (
              <div key={condition.id} className="p-3 mb-3 bg-muted rounded-[var(--radius)] space-y-3">
                <div className="flex items-center gap-2">
                  <span className="text-foreground" style={{ fontFamily: 'var(--font-dm-sans)' }}>If</span>
                  <SearchableSelect
                    value={condition.attribute}
                    onChange={(value) => updateCondition(condition.id, { attribute: value })}
                    options={availableInputs}
                    placeholder="Select attribute"
                  />
                  <span className="text-foreground" style={{ fontFamily: 'var(--font-dm-sans)' }}>equals</span>
                  <input
                    type="text"
                    value={condition.value}
                    onChange={(e) => updateCondition(condition.id, { value: e.target.value })}
                    placeholder="value"
                    className="flex-1 px-3 py-2 bg-input-background border border-border rounded-[var(--radius)] focus:outline-none focus:ring-2 focus:ring-ring"
                    style={{ fontFamily: 'var(--font-dm-sans)' }}
                  />
                  <button
                    onClick={() => removeCondition(condition.id)}
                    className="p-2 hover:bg-destructive/10 text-destructive rounded-[var(--radius)] transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <div className="pl-4 border-l-2 border-primary/30">
                  <label className="block mb-2 text-text-secondary font-medium" style={{ fontSize: 'var(--text-sm)' }}>Then apply:</label>
                  {renderOperationBuilder(condition.operations, true, condition.id)}
                </div>
              </div>
            ))}
          </div>

          {/* Save Controls Footer */}
          <div className="pt-4 border-t border-border">
            <div className="flex items-center justify-between">
              {/* Status Indicator */}
              <div className="flex items-center gap-2">
                {!rule.isSaved && (
                  <div className="flex items-center gap-2 text-muted-foreground" style={{ fontFamily: 'var(--font-dm-sans)', fontSize: 'var(--text-sm)' }}>
                    <div className="w-2 h-2 rounded-full bg-muted-foreground" />
                    <span>Not saved yet</span>
                  </div>
                )}
                {rule.isSaved && !hasUnsavedChanges && rule.lastSaved && (
                  <div className="flex items-center gap-2 text-[#23b26a]" style={{ fontFamily: 'var(--font-dm-sans)', fontSize: 'var(--text-sm)' }}>
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>Saved {formatLastSaved(rule.lastSaved)}</span>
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
                  disabled={isSaving || (!hasUnsavedChanges && rule.isSaved)}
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
      )}
    </div>
  );
}