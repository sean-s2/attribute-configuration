import { useState, useRef, useEffect } from 'react';
import { createPortal } from 'react-dom';
import svgPaths from '../../../imports/svg-1bso93992p';

export interface DropdownOption {
  value: string;
  label: string;
}

export interface DropdownOptionGroup {
  groupLabel: string;
  options: DropdownOption[];
}

interface DropdownButtonProps {
  value: string;
  onChange: (value: string) => void;
  options?: DropdownOption[];
  groupedOptions?: DropdownOptionGroup[];
  placeholder?: string;
  disabled?: boolean;
  className?: string;
}

export function DropdownButton({
  value,
  onChange,
  options,
  groupedOptions,
  placeholder = 'Select...',
  disabled = false,
  className = ''
}: DropdownButtonProps) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const [dropdownPosition, setDropdownPosition] = useState({ top: 0, left: 0, width: 0 });

  // Find selected option in either flat or grouped options
  const selectedOption = options 
    ? options.find(opt => opt.value === value)
    : groupedOptions?.flatMap(g => g.options).find(opt => opt.value === value);
  
  const displayText = selectedOption ? selectedOption.label : placeholder;

  // Calculate dropdown position
  useEffect(() => {
    if (isOpen && buttonRef.current) {
      const rect = buttonRef.current.getBoundingClientRect();
      setDropdownPosition({
        top: rect.bottom + window.scrollY + 8,
        left: rect.left + window.scrollX,
        width: rect.width
      });
    }
  }, [isOpen]);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        dropdownRef.current && 
        !dropdownRef.current.contains(event.target as Node) &&
        buttonRef.current &&
        !buttonRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    }

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

  const handleSelect = (optionValue: string) => {
    onChange(optionValue);
    setIsOpen(false);
  };

  return (
    <div ref={containerRef} className={`relative inline-block ${className}`}>
      <button
        ref={buttonRef}
        type="button"
        onClick={() => !disabled && setIsOpen(!isOpen)}
        disabled={disabled}
        className="bg-secondary relative rounded-[var(--radius)] hover:bg-muted transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
      >
        <div 
          aria-hidden="true" 
          className="absolute border border-border inset-0 pointer-events-none rounded-[var(--radius)]" 
        />
        <div className="flex flex-row items-center">
          <div className="w-full flex items-center justify-between p-3 relative gap-2">
            <p 
              className={`relative flex-1 text-nowrap ${!selectedOption ? 'text-muted-foreground' : 'text-card-foreground'}`}
              style={{ 
                fontFamily: 'var(--font-dm-sans)', 
                fontSize: 'var(--text-sm)',
                fontWeight: 'var(--font-weight-medium)',
                lineHeight: '20px'
              }}
            >
              {displayText}
            </p>
            <div className="relative shrink-0 size-4">
              <svg 
                className={`block size-full transition-transform ${isOpen ? 'rotate-180' : ''}`} 
                fill="none" 
                preserveAspectRatio="none" 
                viewBox="0 0 16 16"
              >
                <path 
                  clipRule="evenodd" 
                  d={svgPaths.p26a9e400} 
                  fill="var(--card-foreground)" 
                  fillRule="evenodd" 
                />
              </svg>
            </div>
          </div>
        </div>
      </button>

      {isOpen && (
        createPortal(
          <div 
            ref={dropdownRef}
            className="absolute z-50 w-max" 
            style={{ 
              top: dropdownPosition.top, 
              left: dropdownPosition.left, 
              minWidth: dropdownPosition.width 
            }}
          >
            <div className="relative rounded-[var(--radius)] bg-secondary">
              <div className="content-stretch flex flex-col items-start overflow-clip relative rounded-[inherit] max-h-60 overflow-y-auto">
                {/* Render flat options */}
                {options && options.map((option, index) => (
                  <button
                    key={option.value}
                    type="button"
                    onClick={() => handleSelect(option.value)}
                    className={`w-full px-4 py-2 text-left hover:bg-muted transition-colors ${
                      index === 0 ? 'rounded-t-[var(--radius)]' : ''
                    } ${
                      index === options.length - 1 ? 'rounded-b-[var(--radius)]' : ''
                    } ${
                      option.value === value ? 'bg-muted' : ''
                    }`}
                    style={{ 
                      fontFamily: 'var(--font-inter)', 
                      fontSize: 'var(--text-sm)',
                      fontWeight: 'var(--font-weight-medium)',
                      lineHeight: '1.5',
                      color: 'var(--text-tertiary)'
                    }}
                  >
                    {option.label}
                  </button>
                ))}

                {/* Render grouped options */}
                {groupedOptions && groupedOptions.map((group, groupIndex) => (
                  <div key={groupIndex} className="w-full">
                    {/* Group header */}
                    <div className="bg-secondary w-full">
                      <div className="flex flex-row items-center size-full">
                        <div className="content-stretch flex items-center px-4 py-2 w-full">
                          <p 
                            className="shrink-0 text-nowrap"
                            style={{
                              fontFamily: 'var(--font-inter)',
                              fontSize: 'var(--text-sm)',
                              fontWeight: 'var(--font-weight-semibold)',
                              lineHeight: '1.5',
                              color: 'var(--card-foreground)'
                            }}
                          >
                            {group.groupLabel}
                          </p>
                        </div>
                      </div>
                    </div>
                    
                    {/* Group items */}
                    {group.options.map((option, optionIndex) => {
                      const isLastGroup = groupIndex === groupedOptions.length - 1;
                      const isLastOption = optionIndex === group.options.length - 1;
                      return (
                        <button
                          key={option.value}
                          type="button"
                          onClick={() => handleSelect(option.value)}
                          className={`w-full px-4 py-2 text-left hover:bg-muted transition-colors ${
                            isLastGroup && isLastOption ? 'rounded-b-[var(--radius)]' : ''
                          } ${
                            option.value === value ? 'bg-muted' : ''
                          }`}
                          style={{ 
                            fontFamily: 'var(--font-inter)', 
                            fontSize: 'var(--text-sm)',
                            fontWeight: 'var(--font-weight-medium)',
                            lineHeight: '1.5',
                            color: 'var(--text-tertiary)'
                          }}
                        >
                          {option.label}
                        </button>
                      );
                    })}
                  </div>
                ))}
              </div>
              
              {/* Border overlay */}
              <div 
                aria-hidden="true" 
                className="absolute border border-border inset-0 pointer-events-none rounded-[var(--radius)] shadow-[0px_2px_4px_0px_rgba(81,88,112,0.15)]" 
              />
            </div>
          </div>,
          document.body
        )
      )}
    </div>
  );
}