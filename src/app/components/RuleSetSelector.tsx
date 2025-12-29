import { Plus } from 'lucide-react';
import { RuleSet } from './types';

interface RuleSetSelectorProps {
  ruleSets: RuleSet[];
  activeRuleSetId: string;
  onSelectRuleSet: (id: string) => void;
  onCreateRuleSet: () => void;
  onEditRuleSet: () => void;
}

export function RuleSetSelector({
  ruleSets,
  activeRuleSetId,
  onSelectRuleSet,
  onCreateRuleSet,
  onEditRuleSet
}: RuleSetSelectorProps) {
  const activeRuleSet = ruleSets.find(rs => rs.id === activeRuleSetId);
  const parentRuleSet = activeRuleSet?.inheritsFrom 
    ? ruleSets.find(rs => rs.id === activeRuleSet.inheritsFrom)
    : null;

  return (
    <>
      {activeRuleSet?.inheritsFrom !== null && (
        <div className="border border-border rounded-[8px] bg-card h-[114px]">
          <div className="size-full">
            {activeRuleSet?.inheritsFrom !== null && (
              <div className="flex flex-col items-start pt-[16px] pb-[16px] relative size-full pr-[16px] pl-[16px]">
                {/* Container with Condition/Inherits and Edit Button - h-[80px] */}
                <div className="relative w-full h-[80px]">
                  {/* Condition and Inherits From - h-[47px] */}
                  <div className="absolute top-0 left-0 w-full flex flex-col gap-1 h-[47px]">
                    {/* Condition */}
                    {activeRuleSet?.conditions && activeRuleSet.conditions.length > 0 && (
                      <div className="flex items-center gap-1">
                        <span 
                          className="text-text-tertiary"
                          style={{ fontFamily: 'var(--font-dm-sans)', fontSize: 'var(--text-sm)', fontWeight: 500, lineHeight: '21px' }}
                        >
                          Condition:
                        </span>
                        <div className="flex items-center gap-2">
                          {activeRuleSet.conditions.map((cond, index) => (
                            <div key={index} className="flex items-center gap-2">
                              {index > 0 && (
                                <span 
                                  className="text-text-tertiary"
                                  style={{ fontFamily: 'var(--font-dm-sans)', fontSize: 'var(--text-sm)', fontWeight: 500, lineHeight: '18.5px' }}
                                >
                                  AND
                                </span>
                              )}
                              <div className="flex items-center gap-1">
                                <span 
                                  className="text-text-primary"
                                  style={{ fontFamily: 'var(--font-dm-sans)', fontSize: 'var(--text-sm)', fontWeight: 500, lineHeight: '20px' }}
                                >
                                  {cond.field} {cond.operator}
                                </span>
                                <div className="bg-[#ebe9fe] px-2 py-0.5 rounded-[20px] flex items-center justify-center h-[22px]">
                                  <span 
                                    className="text-[#4a1fb8]"
                                    style={{ fontFamily: 'var(--font-dm-mono)', fontSize: '12px', lineHeight: '18px' }}
                                  >
                                    {cond.value}
                                  </span>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Inherits From */}
                    {parentRuleSet && (
                      <div className="flex items-center gap-1">
                        <span 
                          className="text-text-tertiary"
                          style={{ fontFamily: 'var(--font-dm-sans)', fontSize: 'var(--text-sm)', fontWeight: 500, lineHeight: '21px' }}
                        >
                          Inherits From:
                        </span>
                        <span 
                          className="text-text-primary"
                          style={{ fontFamily: 'var(--font-dm-sans)', fontSize: 'var(--text-sm)', fontWeight: 500, lineHeight: '20px' }}
                        >
                          {parentRuleSet.name}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Edit Button - positioned at top-[59px] with h-[21px] */}
                  <button
                    onClick={onEditRuleSet}
                    className="absolute top-[59px] left-0 text-primary hover:text-primary/80 transition-colors cursor-pointer h-[21px]"
                    style={{ fontFamily: 'var(--font-dm-sans)', fontSize: 'var(--text-sm)', fontWeight: 600, lineHeight: '21px' }}
                  >
                    Edit Rule Set
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}