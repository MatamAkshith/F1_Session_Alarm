import type { SessionStatus } from '../types/f1';

interface StatusBadgeProps {
  status: SessionStatus;
  label?: string;
  showDot?: boolean;
  surfaceVariant?: 'high' | 'base';
}

export function StatusBadge({
  status,
  label,
  showDot = false,
  surfaceVariant = 'high',
}: StatusBadgeProps) {
  const isConfirmed = status === 'confirmed';
  const bgClass =
    surfaceVariant === 'base'
      ? 'bg-surface-container'
      : 'bg-surface-container-high';
  const toneClass = isConfirmed
    ? 'border-confirmed text-confirmed'
    : 'border-tba text-tba';
  const dotClass = isConfirmed ? 'bg-confirmed' : 'bg-tba';

  return (
    <span
      role="status"
      className={`inline-flex items-center gap-gutter-xs px-2.5 py-1 rounded-sm border font-mono text-label-sm uppercase whitespace-nowrap ${bgClass} ${toneClass}`}
    >
      {showDot && (
        <span
          className={`w-1.5 h-1.5 rounded-full ${dotClass}`}
          aria-hidden="true"
        />
      )}
      <span>{label ?? (isConfirmed ? 'CONFIRMED' : 'TBA')}</span>
    </span>
  );
}
