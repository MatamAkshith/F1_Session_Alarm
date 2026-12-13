import type { SessionStatus } from '../types/f1';

interface StatusBadgeProps {
  status: SessionStatus;
  label?: string;
  showDot?: boolean;
  surfaceVariant?: 'high' | 'base';
}

const TONE_STYLES: Record<
  SessionStatus,
  { borderText: string; dot: string; defaultLabel: string }
> = {
  confirmed: {
    borderText: 'border-confirmed text-confirmed',
    dot: 'bg-confirmed',
    defaultLabel: 'CONFIRMED',
  },
  rescheduled: {
    borderText: 'border-confirmed text-confirmed',
    dot: 'bg-confirmed',
    defaultLabel: 'RESCHEDULED',
  },
  tba: {
    borderText: 'border-tba text-tba',
    dot: 'bg-tba',
    defaultLabel: 'TBA',
  },
  cancelled: {
    borderText: 'border-error text-error',
    dot: 'bg-error',
    defaultLabel: 'CANCELLED',
  },
  completed: {
    borderText: 'border-outline text-on-surface-variant',
    dot: 'bg-outline',
    defaultLabel: 'COMPLETED',
  },
};

export function StatusBadge({
  status,
  label,
  showDot = false,
  surfaceVariant = 'high',
}: StatusBadgeProps) {
  const bgClass =
    surfaceVariant === 'base'
      ? 'bg-surface-container'
      : 'bg-surface-container-high';
  const style = TONE_STYLES[status];

  return (
    <span
      role="status"
      className={`inline-flex items-center gap-gutter-xs px-2.5 py-1 rounded-sm border font-mono text-label-sm uppercase whitespace-nowrap ${bgClass} ${style.borderText}`}
    >
      {showDot && (
        <span
          className={`w-1.5 h-1.5 rounded-full ${style.dot}`}
          aria-hidden="true"
        />
      )}
      <span>{label ?? style.defaultLabel}</span>
    </span>
  );
}
