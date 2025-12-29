import { useState, useRef, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { ChevronDown, X } from 'lucide-react';

interface SearchableSelectProps {
  value: string;
  onChange: (value: string) => void;
  options: { value: string; label: string; category?: string }[];
  placeholder?: string;
  allowClear?: boolean;
}

export function SearchableSelect({
  value,
  onChange,
  options,
  placeholder = "Select...",
  allowClear = false
}: SearchableSelectProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [dropdownPosition, setDropdownPosition] = useState<'bottom' | 'top'>('bottom');
  const [dropdownStyle, setDropdownStyle] = useState<{ top: number; left: number; width: number }>({ top: 0, left: 0, width: 0 });
  const containerRef = useRef<HTMLDivElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Calculate dropdown position based on viewport
  useEffect(() => {
    if (isOpen && containerRef.current) {
      const containerRect = containerRef.current.getBoundingClientRect();
      const dropdownHeight = 300; // max-height of dropdown
      const viewportHeight = window.innerHeight;
      const spaceBelow = viewportHeight - containerRect.bottom;
      const spaceAbove = containerRect.top;

      // If not enough space below but more space above, position dropdown above
      if (spaceBelow < dropdownHeight && spaceAbove > spaceBelow) {
        setDropdownPosition('top');
        setDropdownStyle({
          top: containerRect.top + window.scrollY - dropdownHeight - 4,
          left: containerRect.left + window.scrollX,
          width: containerRect.width
        });
      } else {
        setDropdownPosition('bottom');
        setDropdownStyle({
          top: containerRect.bottom + window.scrollY + 4,
          left: containerRect.left + window.scrollX,
          width: containerRect.width
        });
      }
    }
  }, [isOpen]);

  // Update position on scroll/resize
  useEffect(() => {
    if (!isOpen) return;

    const updatePosition = () => {
      if (containerRef.current) {
        const containerRect = containerRef.current.getBoundingClientRect();
        const dropdownHeight = 300;
        const viewportHeight = window.innerHeight;
        const spaceBelow = viewportHeight - containerRect.bottom;
        const spaceAbove = containerRect.top;

        if (spaceBelow < dropdownHeight && spaceAbove > spaceBelow) {
          setDropdownPosition('top');
          setDropdownStyle({
            top: containerRect.top + window.scrollY - dropdownHeight - 4,
            left: containerRect.left + window.scrollX,
            width: containerRect.width
          });
        } else {
          setDropdownPosition('bottom');
          setDropdownStyle({
            top: containerRect.bottom + window.scrollY + 4,
            left: containerRect.left + window.scrollX,
            width: containerRect.width
          });
        }
      }
    };

    window.addEventListener('scroll', updatePosition, true);
    window.addEventListener('resize', updatePosition);

    return () => {
      window.removeEventListener('scroll', updatePosition, true);
      window.removeEventListener('resize', updatePosition);
    };
  }, [isOpen]);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        containerRef.current && 
        !containerRef.current.contains(event.target as Node) &&
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
        setSearchTerm('');
      }
    }

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const filteredOptions = options.filter(option =>
    option.label.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const selectedOption = options.find(opt => opt.value === value);

  return (
    <div ref={containerRef} className="relative">
      <div
        className="flex items-center gap-2 px-3 py-2 bg-input-background border border-border rounded-[var(--radius)] cursor-pointer hover:border-ring transition-colors"
        onClick={() => setIsOpen(!isOpen)}
      >
        <span className="flex-1 text-foreground" style={{ fontFamily: 'var(--font-dm-sans)' }}>
          {selectedOption ? selectedOption.label : placeholder}
        </span>
        <div className="flex items-center gap-1">
          {allowClear && value && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                onChange('');
              }}
              className="p-1 hover:bg-muted rounded transition-colors"
            >
              <X className="w-4 h-4 text-muted-foreground" />
            </button>
          )}
          <ChevronDown className={`w-4 h-4 text-muted-foreground transition-transform ${isOpen ? 'rotate-180' : ''}`} />
        </div>
      </div>

      {isOpen && (
        createPortal(
          <div
            ref={dropdownRef}
            className="fixed z-[9999] bg-card border border-border rounded-[var(--radius)] shadow-[var(--elevation-sm)] max-h-[300px] overflow-hidden"
            style={{
              top: `${dropdownStyle.top}px`,
              left: `${dropdownStyle.left}px`,
              width: `${dropdownStyle.width}px`
            }}
          >
            <div className="p-2 border-b border-border">
              <input
                type="text"
                className="w-full px-3 py-2 bg-input-background border border-border rounded-[var(--radius)] focus:outline-none focus:ring-2 focus:ring-ring"
                placeholder="Search..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                onClick={(e) => e.stopPropagation()}
                autoFocus
              />
            </div>
            <div className="overflow-y-auto max-h-[240px]">
              {filteredOptions.length === 0 ? (
                <div className="px-3 py-2 text-muted-foreground" style={{ fontFamily: 'var(--font-dm-sans)' }}>
                  No results found
                </div>
              ) : (
                filteredOptions.map((option) => (
                  <div
                    key={option.value}
                    className={`px-3 py-2 cursor-pointer hover:bg-muted transition-colors ${
                      option.value === value ? 'bg-accent text-accent-foreground' : 'text-foreground'
                    }`}
                    style={{ fontFamily: 'var(--font-dm-sans)' }}
                    onClick={() => {
                      onChange(option.value);
                      setIsOpen(false);
                      setSearchTerm('');
                    }}
                  >
                    {option.category && (
                      <div className="text-xs text-muted-foreground mb-1" style={{ fontFamily: 'var(--font-dm-sans)' }}>
                        {option.category}
                      </div>
                    )}
                    {option.label}
                  </div>
                ))
              )}
            </div>
          </div>,
          document.body
        )
      )}
    </div>
  );
}