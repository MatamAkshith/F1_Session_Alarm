import { useEffect, useState } from 'react';

interface CountdownParts {
  days: string;
  hours: string;
  minutes: string;
  seconds: string;
}

const UNKNOWN_PARTS: CountdownParts = {
  days: '--',
  hours: '--',
  minutes: '--',
  seconds: '--',
};

function padTwo(value: number): string {
  return value < 10 ? `0${value}` : String(value);
}

function calculateRemaining(targetMs: number): CountdownParts {
  if (!Number.isFinite(targetMs)) {
    return UNKNOWN_PARTS;
  }
  const diffSeconds = Math.max(0, Math.floor((targetMs - Date.now()) / 1000));
  const days = Math.floor(diffSeconds / 86_400);
  const hours = Math.floor((diffSeconds % 86_400) / 3_600);
  const minutes = Math.floor((diffSeconds % 3_600) / 60);
  const seconds = diffSeconds % 60;

  return {
    days: padTwo(days),
    hours: padTwo(hours),
    minutes: padTwo(minutes),
    seconds: padTwo(seconds),
  };
}

interface CountdownProps {
  targetTimestamp: string | null;
  variant?: 'hero' | 'tft';
}

export function Countdown({
  targetTimestamp,
  variant = 'hero',
}: CountdownProps) {
  const targetMs = targetTimestamp ? new Date(targetTimestamp).getTime() : NaN;
  const [remaining, setRemaining] = useState<CountdownParts>(() =>
    calculateRemaining(targetMs),
  );

  useEffect(() => {
    if (!Number.isFinite(targetMs)) {
      setRemaining(UNKNOWN_PARTS);
      return;
    }

    setRemaining(calculateRemaining(targetMs));

    const timerId = window.setInterval(() => {
      setRemaining(calculateRemaining(targetMs));
    }, 1000);

    return () => window.clearInterval(timerId);
  }, [targetMs]);

  if (variant === 'tft') {
    return (
      <div
        aria-live="polite"
        className="font-mono text-headline-lg-mobile md:text-headline-lg text-on-surface tabular-nums"
      >
        {remaining.days}D {remaining.hours}H {remaining.minutes}M{' '}
        {remaining.seconds}S
      </div>
    );
  }

  const segments = [
    { label: 'DAYS', value: remaining.days, isAccent: false },
    { label: 'HOURS', value: remaining.hours, isAccent: false },
    { label: 'MINUTES', value: remaining.minutes, isAccent: false },
    { label: 'SECONDS', value: remaining.seconds, isAccent: true },
  ];

  return (
    <div
      className="grid grid-cols-4 gap-gutter-sm sm:gap-gutter-md"
      aria-live="polite"
    >
      {segments.map((segment) => (
        <div key={segment.label} className="flex flex-col gap-gutter-xs">
          <span
            className={`font-mono text-mono-lg-mobile md:text-mono-lg tabular-nums ${
              segment.isAccent ? 'text-accent-text' : 'text-on-surface'
            }`}
          >
            {segment.value}
          </span>
          <span className="font-mono text-label-sm uppercase text-on-surface-variant">
            {segment.label}
          </span>
        </div>
      ))}
    </div>
  );
}
