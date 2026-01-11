interface SectionHeaderProps {
  label: string;
  align?: 'left' | 'center';
  color?: string;
  lineMaxWidth?: string;
}

export default function SectionHeader({ 
  label, 
  align = 'left', 
  color = '#9a9a9a',
  lineMaxWidth 
}: SectionHeaderProps) {
  const containerClass = align === 'center' 
    ? 'flex items-center justify-center gap-3 mb-6 w-full' 
    : 'flex items-center gap-3 mb-6';
  
  const lineClass = lineMaxWidth 
    ? `h-px ${lineMaxWidth}` 
    : 'flex-1 h-px';

  return (
    <div className={containerClass}>
      <p className="typography-small uppercase tracking-wider" style={{ color }}>
        {label}
      </p>
      <div className={lineClass} style={{ backgroundColor: color }}></div>
    </div>
  );
}

