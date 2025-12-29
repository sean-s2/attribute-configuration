import { useState, useEffect } from 'react';
import { Plus } from 'lucide-react';
import { DndProvider } from 'react-dnd';
import { HTML5Backend } from 'react-dnd-html5-backend';
import { MenuContainer, UtilityHeader, PageHeaderSection, HorizontalTabsSection } from './components/LayoutComponents';
import { RuleSetSelector } from './components/RuleSetSelector';
import { CreateRuleSetModal } from './components/CreateRuleSetModal';
import { AttributeCard } from './components/AttributeCard';
import { TestPanel } from './components/TestPanel';
import { RuleSet, AttributeMapping } from './components/types';
import { AVAILABLE_INPUTS, AVAILABLE_APPS, MOCK_IDENTITIES } from './data/mockData';
import { Checkbox } from './components/ui/checkbox';

const STORAGE_KEY = 'clarity-rule-sets';

// Default rule set attributes
const DEFAULT_ATTRIBUTES: AttributeMapping[] = [
  {
    id: 'attr-samaccountname',
    attributeName: 'samaccountname',
    isUnique: false,
    incrementer: '',
    operations: [
      { id: 'op-1', type: 'input', value: 'identity.firstname' },
      { id: 'op-2', type: 'text', value: '.' },
      { id: 'op-3', type: 'input', value: 'identity.lastname' },
      { id: 'op-4', type: 'transform', value: '', params: { transformType: 'lowercase' } }
    ],
    isOverridden: true
  },
  {
    id: 'attr-userPrincipalName',
    attributeName: 'userPrincipalName',
    isUnique: false,
    incrementer: '',
    operations: [
      { id: 'op-5', type: 'input', value: 'identity.firstname' },
      { id: 'op-6', type: 'text', value: '.' },
      { id: 'op-7', type: 'input', value: 'identity.lastname' },
      { id: 'op-8', type: 'text', value: '@company.com' },
      { id: 'op-9', type: 'transform', value: '', params: { transformType: 'lowercase' } }
    ],
    isOverridden: true
  },
  {
    id: 'attr-mail',
    attributeName: 'mail',
    isUnique: false,
    incrementer: '',
    operations: [
      { id: 'op-10', type: 'input', value: 'identity.firstname' },
      { id: 'op-11', type: 'text', value: '.' },
      { id: 'op-12', type: 'input', value: 'identity.lastname' },
      { id: 'op-13', type: 'text', value: '@company.com' },
      { id: 'op-14', type: 'transform', value: '', params: { transformType: 'lowercase' } }
    ],
    isOverridden: true
  },
  {
    id: 'attr-displayName',
    attributeName: 'displayName',
    isUnique: false,
    incrementer: '',
    operations: [
      { id: 'op-15', type: 'input', value: 'identity.firstname' },
      { id: 'op-16', type: 'text', value: ' ' },
      { id: 'op-17', type: 'input', value: 'identity.lastname' }
    ],
    isOverridden: true
  },
  {
    id: 'attr-department',
    attributeName: 'department',
    isUnique: false,
    incrementer: '',
    operations: [
      { id: 'op-18', type: 'input', value: 'identity.department' }
    ],
    isOverridden: true
  },
  {
    id: 'attr-title',
    attributeName: 'title',
    isUnique: false,
    incrementer: '',
    operations: [
      { id: 'op-19', type: 'input', value: 'identity.title' }
    ],
    isOverridden: true
  },
  {
    id: 'attr-manager',
    attributeName: 'manager',
    isUnique: false,
    incrementer: '',
    operations: [
      { id: 'op-20', type: 'input', value: 'identity.manager' }
    ],
    isOverridden: true
  },
  {
    id: 'attr-telephoneNumber',
    attributeName: 'telephoneNumber',
    isUnique: false,
    incrementer: '',
    operations: [
      { id: 'op-21', type: 'input', value: 'identity.phone' }
    ],
    isOverridden: true
  },
  {
    id: 'attr-mobile',
    attributeName: 'mobile',
    isUnique: false,
    incrementer: '',
    operations: [
      { id: 'op-22', type: 'input', value: 'identity.mobile' }
    ],
    isOverridden: true
  },
  {
    id: 'attr-description',
    attributeName: 'description',
    isUnique: false,
    incrementer: '',
    operations: [
      { id: 'op-23', type: 'input', value: 'identity.description' }
    ],
    isOverridden: true
  },
  {
    id: 'attr-company',
    attributeName: 'company',
    isUnique: false,
    incrementer: '',
    operations: [
      { id: 'op-24', type: 'text', value: 'Acme Corporation' }
    ],
    isOverridden: true
  },
  {
    id: 'attr-OfficeName',
    attributeName: 'OfficeName',
    isUnique: false,
    incrementer: '',
    operations: [
      { id: 'op-25', type: 'input', value: 'identity.office' }
    ],
    isOverridden: true
  }
];

export default function App() {
  const [ruleSets, setRuleSets] = useState<RuleSet[]>([
    {
      id: 'default',
      name: 'Default',
      conditions: [], // Changed from condition to conditions
      inheritsFrom: null,
      attributes: DEFAULT_ATTRIBUTES
    }
  ]);
  const [activeRuleSetId, setActiveRuleSetId] = useState('default');
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [editingRuleSet, setEditingRuleSet] = useState<RuleSet | null>(null);
  const [showModifiedOnly, setShowModifiedOnly] = useState(false);

  // Load rule sets from localStorage on mount
  useEffect(() => {
    const savedData = localStorage.getItem(STORAGE_KEY);
    if (savedData) {
      try {
        const parsed = JSON.parse(savedData);
        // Always ensure Default rule set has the latest attributes from DEFAULT_ATTRIBUTES
        const updatedRuleSets = parsed.ruleSets.map((rs: RuleSet) => 
          rs.id === 'default' 
            ? { ...rs, attributes: DEFAULT_ATTRIBUTES }
            : rs
        );
        setRuleSets(updatedRuleSets);
        setActiveRuleSetId(parsed.activeRuleSetId);
      } catch (error) {
        console.error('Failed to load saved rule sets:', error);
      }
    }
  }, []);

  // Save to localStorage whenever rule sets change
  const saveToLocalStorage = (updatedRuleSets: RuleSet[], activeId: string) => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ ruleSets: updatedRuleSets, activeRuleSetId: activeId })
      );
    } catch (error) {
      console.error('Failed to save rule sets:', error);
    }
  };

  const createRuleSet = (newRuleSetData: Omit<RuleSet, 'id' | 'attributes'>) => {
    const newRuleSet: RuleSet = {
      ...newRuleSetData,
      id: `ruleset-${Date.now()}`,
      attributes: [] // Start with no overridden attributes - all inherited
    };

    const updatedRuleSets = [...ruleSets, newRuleSet];
    setRuleSets(updatedRuleSets);
    setActiveRuleSetId(newRuleSet.id);
    saveToLocalStorage(updatedRuleSets, newRuleSet.id);
  };

  const updateRuleSet = (ruleSetId: string, updates: Partial<RuleSet>) => {
    const updatedRuleSets = ruleSets.map((rs) =>
      rs.id === ruleSetId ? { ...rs, ...updates } : rs
    );
    setRuleSets(updatedRuleSets);
    saveToLocalStorage(updatedRuleSets, activeRuleSetId);
  };

  const editRuleSet = (ruleSetId: string, updates: Omit<RuleSet, 'id' | 'attributes'>) => {
    const updatedRuleSets = ruleSets.map((rs) =>
      rs.id === ruleSetId ? { ...rs, ...updates } : rs
    );
    setRuleSets(updatedRuleSets);
    saveToLocalStorage(updatedRuleSets, activeRuleSetId);
  };

  const deleteRuleSet = (ruleSetId: string) => {
    // Don't allow deleting the default rule set
    if (ruleSetId === 'default') return;

    const updatedRuleSets = ruleSets.filter((rs) => rs.id !== ruleSetId);
    
    // If the deleted rule set was active, switch to default
    const newActiveId = activeRuleSetId === ruleSetId ? 'default' : activeRuleSetId;
    
    setRuleSets(updatedRuleSets);
    setActiveRuleSetId(newActiveId);
    saveToLocalStorage(updatedRuleSets, newActiveId);
  };

  const addAttributeToRuleSet = () => {
    const activeRuleSet = ruleSets.find((rs) => rs.id === activeRuleSetId);
    if (!activeRuleSet) return;

    const newAttribute: AttributeMapping = {
      id: `attr-${Date.now()}`,
      attributeName: `newAttribute${activeRuleSet.attributes.length + 1}`,
      isUnique: false,
      incrementer: '',
      operations: [],
      isOverridden: true
    };

    updateRuleSet(activeRuleSetId, {
      attributes: [...activeRuleSet.attributes, newAttribute]
    });
  };

  const updateAttribute = (attributeName: string, updates: Partial<AttributeMapping>) => {
    const activeRuleSet = ruleSets.find((rs) => rs.id === activeRuleSetId);
    if (!activeRuleSet) return;

    const updatedAttributes = activeRuleSet.attributes.map((attr) =>
      attr.attributeName === attributeName ? { ...attr, ...updates } : attr
    );

    updateRuleSet(activeRuleSetId, { attributes: updatedAttributes });
  };

  const overrideAttribute = (attributeName: string) => {
    const activeRuleSet = ruleSets.find((rs) => rs.id === activeRuleSetId);
    if (!activeRuleSet) return;

    // Find the attribute in parent rule sets to copy its configuration
    const parentAttr = getInheritedAttribute(attributeName, activeRuleSet);
    
    const newAttribute: AttributeMapping = parentAttr
      ? { ...parentAttr, id: parentAttr.id || `attr-${Date.now()}`, isOverridden: true }
      : {
          id: `attr-${Date.now()}`,
          attributeName,
          isUnique: false,
          incrementer: '',
          operations: [],
          isOverridden: true
        };

    updateRuleSet(activeRuleSetId, {
      attributes: [...activeRuleSet.attributes, newAttribute]
    });
  };

  const revertAttribute = (attributeName: string) => {
    const activeRuleSet = ruleSets.find((rs) => rs.id === activeRuleSetId);
    if (!activeRuleSet) return;

    updateRuleSet(activeRuleSetId, {
      attributes: activeRuleSet.attributes.filter((attr) => attr.attributeName !== attributeName)
    });
  };

  const deleteAttribute = (attributeName: string) => {
    revertAttribute(attributeName);
  };

  const getInheritedAttribute = (attributeName: string, ruleSet: RuleSet): AttributeMapping | null => {
    if (ruleSet.inheritsFrom) {
      const parentRuleSet = ruleSets.find((rs) => rs.id === ruleSet.inheritsFrom);
      if (parentRuleSet) {
        const attr = parentRuleSet.attributes.find((a) => a.attributeName === attributeName);
        if (attr) return attr;
        return getInheritedAttribute(attributeName, parentRuleSet);
      }
    }
    return null;
  };

  // Get the immediate parent rule set name for an inherited attribute
  const getInheritedFromRuleSetName = (attributeName: string, ruleSet: RuleSet): string | null => {
    if (ruleSet.inheritsFrom) {
      const parentRuleSet = ruleSets.find((rs) => rs.id === ruleSet.inheritsFrom);
      if (parentRuleSet) {
        const attr = parentRuleSet.attributes.find((a) => a.attributeName === attributeName);
        if (attr) return parentRuleSet.name; // Found in immediate parent
        // Not found in immediate parent, recurse up
        return getInheritedFromRuleSetName(attributeName, parentRuleSet);
      }
    }
    return null;
  };

  const getAllAttributeNames = (): string[] => {
    const names = new Set<string>();
    ruleSets.forEach((rs) => {
      rs.attributes.forEach((attr) => names.add(attr.attributeName));
    });
    return Array.from(names);
  };

  const getInheritedPreview = (attributeName: string): string => {
    const activeRuleSet = ruleSets.find((rs) => rs.id === activeRuleSetId);
    if (!activeRuleSet) return '';

    const inheritedAttr = getInheritedAttribute(attributeName, activeRuleSet);
    if (!inheritedAttr) return '';

    // Generate preview from operations
    return inheritedAttr.operations
      .map((op) => {
        if (op.type === 'input') {
          return `{${op.value.replace('identity.', '')}}`;
        } else if (op.type === 'text') {
          return op.value;
        } else if (op.type === 'transform') {
          return `[${op.params?.transformType}]`;
        }
        return '';
      })
      .join('');
  };

  const activeRuleSet = ruleSets.find((rs) => rs.id === activeRuleSetId);
  const allAttributeNames = getAllAttributeNames();

  return (
    <DndProvider backend={HTML5Backend}>
      <div className="flex h-screen bg-background">
        {/* Left Sidebar Navigation */}
        <MenuContainer />

        {/* Main Content Area */}
        <div className="flex-1 flex flex-col overflow-hidden">
          {/* Top Utility Header */}
          <UtilityHeader />

          {/* Page Content */}
          <div className="flex-1 overflow-hidden flex flex-col">
            {/* Page Header Section */}
            <PageHeaderSection />

            {/* Tabs Section */}
            <HorizontalTabsSection activeTab="Application Attributes" />

            {/* Main Content with Test Panel */}
            <div className="flex-1 flex overflow-hidden bg-[#f8fafc]">
              {/* Main Content Area with 3 sections */}
              <div className="flex-1 flex gap-[16px] pt-[24px] p-[24px] pb-0 overflow-hidden">
                {/* Left Panel - Rule Sets Navigation */}
                <div className="w-[240px] shrink-0">
                  <div className="border border-[#dde6f1] bg-white rounded-[12px]">
                    <div className="w-full p-[12px] flex flex-col gap-[9px]">
                      <div className="flex items-center pl-[4px] h-[24px]">
                        <p className="text-black" style={{ fontFamily: 'var(--font-dm-sans)', fontSize: '16px', fontWeight: 600, lineHeight: '24px' }}>
                          Rule Sets
                        </p>
                      </div>
                      
                      {ruleSets.map((ruleSet) => (
                        <button
                          key={ruleSet.id}
                          onClick={() => setActiveRuleSetId(ruleSet.id)}
                          className={`w-full h-[40px] rounded-[8px] transition-colors cursor-pointer relative ${
                            activeRuleSetId === ruleSet.id
                              ? 'bg-[#1570ef]'
                              : 'bg-white'
                          }`}
                        >
                          <div className="flex items-center px-[14px] h-full">
                            <p 
                              className={`overflow-hidden text-ellipsis whitespace-nowrap ${
                                activeRuleSetId === ruleSet.id ? 'text-white' : 'text-[#4b5565]'
                              }`}
                              style={{ fontFamily: 'var(--font-dm-sans)', fontSize: '14px', fontWeight: 400, lineHeight: '20px' }}
                            >
                              {ruleSet.name}
                            </p>
                          </div>
                          {activeRuleSetId !== ruleSet.id && (
                            <div aria-hidden="true" className="absolute border border-[#dde6f1] border-solid inset-0 pointer-events-none rounded-[8px]" />
                          )}
                        </button>
                      ))}
                      
                      <button
                        onClick={() => setShowCreateModal(true)}
                        className="w-full h-[40px] bg-white rounded-[8px] transition-colors cursor-pointer relative"
                      >
                        <div className="flex items-center px-[14px] h-full gap-[6px]">
                          <Plus className="w-3 h-3" style={{ color: 'var(--action-button)' }} />
                          <p style={{ fontFamily: 'var(--font-dm-sans)', fontSize: '14px', fontWeight: 400, lineHeight: '20px', color: 'var(--action-button)' }}>
                            Add Rule Set
                          </p>
                        </div>
                        <div aria-hidden="true" className="absolute border border-[#dde6f1] border-solid inset-0 pointer-events-none rounded-[8px]" />
                      </button>
                    </div>
                  </div>
                </div>

                {/* Middle Panel - Rules Configuration */}
                <div className="flex-1 bg-white rounded-[12px] relative overflow-hidden">
                  <div aria-hidden="true" className="absolute border border-[#dde6f1] border-solid inset-0 pointer-events-none rounded-[12px]" />
                  <div className="p-[16px] flex flex-col gap-[16px] h-full overflow-y-auto">
                    {/* Rule Set Selector */}
                    <RuleSetSelector
                      ruleSets={ruleSets}
                      activeRuleSetId={activeRuleSetId}
                      onSelectRuleSet={setActiveRuleSetId}
                      onCreateRuleSet={() => setShowCreateModal(true)}
                      onEditRuleSet={() => setEditingRuleSet(activeRuleSet || null)}
                    />

                    {/* Header */}
                    <div className="flex items-center justify-between h-[100px] mt-[12px] mr-[0px] mb-[0px] ml-[0px]">
                      <div className="flex flex-col gap-1 h-[92px]">
                        <h3 className="text-text-primary h-[30px]" style={{ fontFamily: 'var(--font-dm-sans)', fontSize: '20px', fontWeight: 500, lineHeight: '30px' }}>
                          Attribute Mappings
                        </h3>
                        <p className="text-text-tertiary h-[21px]" style={{ fontFamily: 'var(--font-dm-sans)', fontSize: 'var(--text-sm)', fontWeight: 400, lineHeight: '21px' }}>
                          Configure how identity attributes are mapped to application attributes
                        </p>
                        {/* Show Modified Only Filter - hide for Default rule set */}
                        {activeRuleSet?.inheritsFrom !== null && (
                          <div className="flex items-center gap-2 h-[21px] pt-[8px] pr-[0px] pb-[0px] pl-[0px]">
                            <Checkbox
                              id="show-modified-only"
                              checked={showModifiedOnly}
                              onCheckedChange={(checked) => setShowModifiedOnly(checked === true)}
                            />
                            <label
                              htmlFor="show-modified-only"
                              className="text-text-secondary cursor-pointer select-none"
                              style={{ fontFamily: 'var(--font-dm-sans)', fontSize: 'var(--text-sm)', fontWeight: 600, lineHeight: '21px' }}
                            >
                              Show Modified Only
                            </label>
                          </div>
                        )}
                      </div>
                      <button
                        onClick={addAttributeToRuleSet}
                        className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-[8px] hover:bg-primary/90 transition-colors shadow-[0px_1px_2px_0px_rgba(221,230,241,1)] cursor-pointer h-[37px] self-center"
                        style={{ fontFamily: 'var(--font-dm-sans)', fontSize: 'var(--text-sm)', fontWeight: 600 }}
                      >
                        <Plus className="w-4 h-4" />
                        Add Attribute
                      </button>
                    </div>

                    {/* Attributes List */}
                    <div className="flex flex-col gap-[12px]">
                      {allAttributeNames.map((attrName) => {
                        const overriddenAttr = activeRuleSet?.attributes.find(
                          (a) => a.attributeName === attrName && a.isOverridden
                        );

                        // If "Show Modified Only" is checked and this attribute is not overridden, skip it
                        if (showModifiedOnly && !overriddenAttr) {
                          return null;
                        }

                        if (overriddenAttr) {
                          // Show overridden state
                          return (
                            <AttributeCard
                              key={overriddenAttr.id || attrName}
                              attribute={overriddenAttr}
                              onOverride={() => {}}
                              onRevert={() => revertAttribute(attrName)}
                              onUpdate={(updates) => updateAttribute(attrName, updates)}
                              onDelete={() => deleteAttribute(attrName)}
                              availableInputs={AVAILABLE_INPUTS}
                              availableApps={AVAILABLE_APPS}
                              isDefaultRuleSet={activeRuleSet?.inheritsFrom === null}
                            />
                          );
                        } else {
                          // Show inherited state
                          const inheritedAttr = getInheritedAttribute(attrName, activeRuleSet!);
                          if (!inheritedAttr) return null;

                          const inheritedFromName = getInheritedFromRuleSetName(attrName, activeRuleSet!);

                          return (
                            <AttributeCard
                              key={inheritedAttr.id || attrName}
                              attribute={{ ...inheritedAttr, isOverridden: false }}
                              inheritedPreview={getInheritedPreview(attrName)}
                              inheritedFromRuleSetName={inheritedFromName || undefined}
                              onOverride={() => overrideAttribute(attrName)}
                              onRevert={() => {}}
                              onUpdate={() => {}}
                              onDelete={() => {}}
                              availableInputs={AVAILABLE_INPUTS}
                              availableApps={AVAILABLE_APPS}
                              isDefaultRuleSet={activeRuleSet?.inheritsFrom === null}
                            />
                          );
                        }
                      })}
                    </div>
                  </div>
                </div>

                {/* Right Panel - Test Panel */}
                <div className="w-[400px] bg-white rounded-[12px] relative shrink-0">
                  <div aria-hidden="true" className="absolute border border-[#dde6f1] border-solid inset-0 pointer-events-none rounded-[12px]" />
                  <div className="h-full overflow-y-auto">
                    <TestPanel ruleSets={ruleSets} identities={MOCK_IDENTITIES} activeRuleSetId={activeRuleSetId} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Create Rule Set Modal */}
        {showCreateModal && (
          <CreateRuleSetModal
            ruleSets={ruleSets}
            onClose={() => setShowCreateModal(false)}
            onCreate={createRuleSet}
            availableInputs={AVAILABLE_INPUTS}
          />
        )}

        {/* Edit Rule Set Modal */}
        {editingRuleSet && (
          <CreateRuleSetModal
            ruleSets={ruleSets}
            editingRuleSet={editingRuleSet}
            onClose={() => setEditingRuleSet(null)}
            onCreate={createRuleSet}
            onUpdate={editRuleSet}
            onDelete={deleteRuleSet}
            availableInputs={AVAILABLE_INPUTS}
          />
        )}
      </div>
    </DndProvider>
  );
}