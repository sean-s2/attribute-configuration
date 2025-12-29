import { useState } from 'react';
import { X, Plus, Trash2 } from 'lucide-react';
import { RuleSet, RuleSetCondition } from './types';
import { DropdownButton } from './ui/DropdownButton';

interface CreateRuleSetModalProps {
  ruleSets: RuleSet[];
  editingRuleSet?: RuleSet;
  onClose: () => void;
  onCreate: (ruleSet: Omit<RuleSet, 'id' | 'attributes'>) => void;
  onUpdate?: (ruleSetId: string, updates: Omit<RuleSet, 'id' | 'attributes'>) => void;
  onDelete?: (ruleSetId: string) => void;
  availableInputs?: { value: string; label: string; category?: string }[];
}

export function CreateRuleSetModal({ ruleSets, editingRuleSet, onClose, onCreate, onUpdate, onDelete, availableInputs = [] }: CreateRuleSetModalProps) {
  const [name, setName] = useState(editingRuleSet?.name || '');
  const [conditions, setConditions] = useState<RuleSetCondition[]>(
    editingRuleSet?.conditions && editingRuleSet.conditions.length > 0
      ? editingRuleSet.conditions
      : [{ field: 'identityType', operator: 'equals', value: '' }]
  );
  const [inheritsFrom, setInheritsFrom] = useState(editingRuleSet?.inheritsFrom || 'default');
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  const handleAddCondition = () => {
    setConditions([...conditions, { field: 'identityType', operator: 'equals', value: '' }]);
  };

  const handleRemoveCondition = (index: number) => {
    if (conditions.length > 1) {
      setConditions(conditions.filter((_, i) => i !== index));
    }
  };

  const handleUpdateCondition = (index: number, field: keyof RuleSetCondition, value: string) => {
    const updated = [...conditions];
    updated[index] = { ...updated[index], [field]: value };
    setConditions(updated);
  };

  const handleCreate = () => {
    if (!name.trim()) {
      alert('Please enter a rule set name');
      return;
    }

    onCreate({
      name: name.trim(),
      conditions,
      inheritsFrom
    });

    onClose();
  };

  const handleUpdate = () => {
    if (!name.trim()) {
      alert('Please enter a rule set name');
      return;
    }

    if (editingRuleSet) {
      onUpdate(editingRuleSet.id, {
        name: name.trim(),
        conditions,
        inheritsFrom
      });
    }

    onClose();
  };

  const handleDelete = () => {
    if (editingRuleSet) {
      onDelete(editingRuleSet.id);
    }

    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-card border border-border rounded-[var(--radius)] shadow-[var(--elevation-lg)] w-full max-w-lg max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-border">
          <h2 className="text-text-primary font-medium" style={{ fontFamily: 'var(--font-dm-sans)', fontSize: 'var(--text-lg)' }}>
            {editingRuleSet ? 'Edit Rule Set' : 'Create New Rule Set'}
          </h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-muted rounded-[var(--radius)] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5 text-muted-foreground" />
          </button>
        </div>

        {/* Body */}
        <div className="p-4 space-y-4">
          {/* Rule Set Name */}
          <div>
            <label className="block mb-2 text-text-secondary font-medium" style={{ fontFamily: 'var(--font-dm-sans)', fontSize: 'var(--text-sm)' }}>
              Rule Set Name
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g., Contractors, North America"
              className="w-full px-3 py-2 bg-input-background border border-border rounded-[var(--radius)] focus:outline-none focus:ring-2 focus:ring-ring text-text-primary"
              style={{ fontFamily: 'var(--font-dm-sans)' }}
              autoFocus
            />
          </div>

          {/* Conditions */}
          <div>
            <label className="block mb-2 text-text-secondary font-medium" style={{ fontFamily: 'var(--font-dm-sans)', fontSize: 'var(--text-sm)' }}>
              Conditions
            </label>
            {conditions.map((condition, index) => (
              <div key={index} className="flex gap-2 mb-2">
                <DropdownButton
                  value={condition.field}
                  onChange={(value) => handleUpdateCondition(index, 'field', value)}
                  options={
                    availableInputs.length > 0
                      ? availableInputs
                          .filter(input => input.value.startsWith('identity.'))
                          .map(input => ({
                            value: input.value.replace('identity.', ''),
                            label: input.label
                          }))
                      : [
                          { value: 'identityType', label: 'Identity Type' },
                          { value: 'department', label: 'Department' },
                          { value: 'division', label: 'Division' },
                          { value: 'location', label: 'Location' },
                          { value: 'employeeType', label: 'Employee Type' }
                        ]
                  }
                  className="flex-1"
                />

                <DropdownButton
                  value={condition.operator}
                  onChange={(value) => handleUpdateCondition(index, 'operator', value as any)}
                  options={[
                    { value: 'equals', label: 'equals' },
                    { value: 'notEquals', label: 'not equals' },
                    { value: 'contains', label: 'contains' }
                  ]}
                />

                <input
                  type="text"
                  value={condition.value}
                  onChange={(e) => handleUpdateCondition(index, 'value', e.target.value)}
                  placeholder="value"
                  className="flex-1 px-3 py-2 bg-input-background border border-border rounded-[var(--radius)] focus:outline-none focus:ring-2 focus:ring-ring text-text-primary"
                  style={{ fontFamily: 'var(--font-dm-sans)' }}
                />

                <button
                  onClick={() => handleRemoveCondition(index)}
                  className="p-2 hover:bg-muted rounded-[var(--radius)] transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5 text-muted-foreground" />
                </button>
              </div>
            ))}
            <button
              onClick={handleAddCondition}
              className="flex items-center gap-2 px-4 py-2 bg-secondary text-secondary-foreground border border-border rounded-[var(--radius-button)] hover:bg-muted transition-colors cursor-pointer"
              style={{ fontFamily: 'var(--font-dm-sans)', fontSize: 'var(--text-sm)', fontWeight: 600 }}
            >
              <Plus className="w-4 h-4" />
              Add AND Condition
            </button>
          </div>

          {/* Inherits From */}
          <div>
            <label className="block mb-2 text-text-secondary font-medium" style={{ fontFamily: 'var(--font-dm-sans)', fontSize: 'var(--text-sm)' }}>
              Inherits From
            </label>
            <DropdownButton
              value={inheritsFrom}
              onChange={setInheritsFrom}
              options={ruleSets
                .filter((rs) => !editingRuleSet || rs.id !== editingRuleSet.id)
                .map((rs) => ({
                  value: rs.id,
                  label: rs.name
                }))}
              className="w-full"
            />
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end gap-2 p-4 border-t border-border">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-secondary text-secondary-foreground border border-border rounded-[var(--radius-button)] hover:bg-muted transition-colors cursor-pointer"
            style={{ fontFamily: 'var(--font-dm-sans)', fontSize: 'var(--text-sm)', fontWeight: 600 }}
          >
            Cancel
          </button>
          {editingRuleSet ? (
            <>
              <button
                onClick={() => setShowDeleteConfirm(true)}
                className="px-4 py-2 bg-destructive text-destructive-foreground rounded-[var(--radius-button)] hover:bg-destructive/90 transition-colors flex items-center gap-2 cursor-pointer"
                style={{ fontFamily: 'var(--font-dm-sans)', fontSize: 'var(--text-sm)', fontWeight: 600 }}
              >
                <Trash2 className="w-4 h-4" />
                Delete
              </button>
              <button
                onClick={handleUpdate}
                className="px-4 py-2 bg-primary text-primary-foreground rounded-[var(--radius-button)] hover:bg-primary/90 transition-colors shadow-[var(--elevation-sm)] cursor-pointer"
                style={{ fontFamily: 'var(--font-dm-sans)', fontSize: 'var(--text-sm)', fontWeight: 600 }}
              >
                Update
              </button>
            </>
          ) : (
            <button
              onClick={handleCreate}
              className="px-4 py-2 bg-primary text-primary-foreground rounded-[var(--radius-button)] hover:bg-primary/90 transition-colors shadow-[var(--elevation-sm)] cursor-pointer"
              style={{ fontFamily: 'var(--font-dm-sans)', fontSize: 'var(--text-sm)', fontWeight: 600 }}
            >
              Create
            </button>
          )}
        </div>

        {/* Delete Confirmation */}
        {showDeleteConfirm && (
          <div className="absolute bottom-16 left-1/2 transform -translate-x-1/2 bg-card border border-border rounded-[var(--radius)] shadow-[var(--elevation-lg)] w-full max-w-lg mx-4">
            <div className="p-4 space-y-4">
              <h3 className="text-text-primary font-medium" style={{ fontFamily: 'var(--font-dm-sans)', fontSize: 'var(--text-lg)' }}>
                Confirm Delete
              </h3>
              <p className="text-text-secondary" style={{ fontFamily: 'var(--font-dm-sans)', fontSize: 'var(--text-sm)' }}>
                Are you sure you want to delete this rule set? This action cannot be undone.
              </p>
            </div>
            <div className="flex items-center justify-end gap-2 p-4 border-t border-border">
              <button
                onClick={() => setShowDeleteConfirm(false)}
                className="px-4 py-2 bg-secondary text-secondary-foreground border border-border rounded-[var(--radius-button)] hover:bg-muted transition-colors cursor-pointer"
                style={{ fontFamily: 'var(--font-dm-sans)', fontSize: 'var(--text-sm)', fontWeight: 600 }}
              >
                Cancel
              </button>
              <button
                onClick={handleDelete}
                className="px-4 py-2 bg-red-500 text-red-100 border border-border rounded-[var(--radius-button)] hover:bg-red-600 transition-colors cursor-pointer"
                style={{ fontFamily: 'var(--font-dm-sans)', fontSize: 'var(--text-sm)', fontWeight: 600 }}
              >
                Delete
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}