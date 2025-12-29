import svgPaths from "../../../imports/svg-77hwv8zbqv";

interface VariableProps {
  children: React.ReactNode;
  onRemove?: () => void;
  className?: string;
}

export function Variable({ children, onRemove, className = '' }: VariableProps) {
  return (
    <div 
      className={`bg-surface-secondary content-stretch flex gap-1 items-center justify-center px-2 py-0.5 relative shrink-0 ${className}`}
      style={{ borderRadius: 'var(--radius-full)' }}
      data-name="Variable"
    >
      <div 
        className="flex flex-col justify-center leading-[0] not-italic relative shrink-0 text-center text-nowrap"
        style={{
          fontFamily: 'var(--font-dm-mono)',
          fontSize: 'var(--text-xs)',
          color: 'var(--text-primary)',
          lineHeight: '18px'
        }}
      >
        {children}
      </div>
      {onRemove && (
        <button
          onClick={onRemove}
          className="relative shrink-0 size-2 hover:opacity-70 transition-opacity"
          aria-label="Remove"
        >
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8 8">
            <path d={svgPaths.p29d79a00} fill="var(--text-primary)" />
          </svg>
        </button>
      )}
    </div>
  );
}
