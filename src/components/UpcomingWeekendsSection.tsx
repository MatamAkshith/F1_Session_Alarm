import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import type { RaceWeekend } from '../types/f1';
import { SafeImage } from './SafeImage';

interface UpcomingWeekendsSectionProps {
  season: number | null;
  weekends: RaceWeekend[];
  selectedEventId: string | null;
  isLoading: boolean;
  errorMessage?: string | null;
  onSelectWeekend?: (weekendId: string) => void;
}

export function UpcomingWeekendsSection({
  season,
  weekends,
  selectedEventId,
  isLoading,
  errorMessage,
  onSelectWeekend,
}: UpcomingWeekendsSectionProps) {
  const [showAll, setShowAll] = useState(false);
  const visibleWeekends = showAll ? weekends : weekends.slice(0, 3);
  const hasMore = weekends.length > 3;

  return (
    <section id="calendar" className="border-b border-outline-variant">
      <div className="max-w-7xl mx-auto px-gutter-md sm:px-gutter-lg lg:px-gutter-xl py-section-sm md:py-section flex flex-col gap-gutter-xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md">
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-mono text-label-lg uppercase text-accent-text">
              {season ? `${season} RACE CALENDAR` : 'RACE CALENDAR'}
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
              Upcoming Race Weekends
            </h2>
          </div>
          <div className="flex flex-col sm:flex-row sm:items-center gap-gutter-md">
            <p className="font-body text-body-md text-on-surface-variant max-w-md text-pretty">
              Explore upcoming Grand Prix rounds, weekend formats, and session
              schedules in Indian Standard Time.
            </p>
            {hasMore && (
              <button
                type="button"
                onClick={() => setShowAll((prev) => !prev)}
                className="self-start sm:self-auto shrink-0 px-gutter-md py-2 rounded border border-outline-variant hover:border-outline bg-surface-container hover:bg-surface-container-high font-mono text-label-sm uppercase text-on-surface transition-colors duration-state-change"
              >
                {showAll ? 'Show Next 3' : `View All ${weekends.length} Rounds`}
              </button>
            )}
          </div>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg">
            {[0, 1, 2].map((idx) => (
              <div
                key={idx}
                className="h-80 bg-surface-container border border-outline-variant rounded-md animate-pulse"
              />
            ))}
          </div>
        ) : weekends.length === 0 ? (
          <div className="bg-surface-container border border-outline-variant rounded-md p-gutter-xl flex flex-col gap-gutter-xs">
            <span className="font-mono text-label-sm uppercase text-tba">
              {errorMessage ? 'API UNAVAILABLE' : 'NO UPCOMING ROUNDS'}
            </span>
            <p className="font-body text-body-md text-on-surface-variant">
              {errorMessage
                ? errorMessage
                : 'No upcoming Grand Prix weekends are currently published in the active season.'}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch">
            {visibleWeekends.map((weekend) => {
              const isSelected = weekend.id === selectedEventId;
              return (
                <a
                  key={weekend.id}
                  href="#schedule"
                  aria-current={isSelected ? 'true' : undefined}
                  onClick={() => onSelectWeekend?.(weekend.id)}
                  className={`group flex flex-col h-full bg-surface-container hover:bg-surface-container-high border rounded-md overflow-hidden transition-colors duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary ${
                    isSelected
                      ? 'border-primary-container'
                      : 'border-outline-variant hover:border-outline'
                  }`}
                >
                  <div className="relative aspect-video w-full bg-secondary overflow-hidden p-gutter-md">
                    <SafeImage
                      src={weekend.imageUrl}
                      alt={weekend.imageAlt}
                      fallbackTitle={weekend.roundLabel}
                      className="w-full h-full object-contain object-center transition-transform duration-surface-enter ease-surface-enter group-hover:scale-[1.02]"
                      loading="lazy"
                    />
                    <span className="absolute top-3 left-3 px-2.5 py-1 rounded-sm bg-surface-container-lowest text-on-surface font-mono text-label-sm uppercase border border-outline-variant">
                      {weekend.roundLabel}
                    </span>
                    {weekend.isSprint && (
                      <span className="absolute top-3 right-3 px-2.5 py-1 rounded-sm bg-primary text-on-primary font-mono text-label-sm uppercase">
                        SPRINT
                      </span>
                    )}
                  </div>

                  <div className="flex flex-col flex-1 p-gutter-lg gap-gutter-md">
                    <header className="flex flex-col gap-gutter-xs">
                      <span className="font-mono text-label-sm uppercase text-accent-text">
                        {weekend.countryDateLabel}
                      </span>
                      <h3 className="font-headline text-headline-md text-on-surface">
                        {weekend.grandPrixName}
                      </h3>
                      <p className="font-body text-body-sm text-on-surface-variant">
                        {weekend.circuitName}
                      </p>
                    </header>

                    <footer className="mt-auto pt-gutter-md border-t border-outline-variant flex items-center justify-between gap-gutter-sm">
                      <span className="font-mono text-label-sm text-on-surface-variant tabular-nums">
                        {weekend.sessionCountLabel}
                      </span>
                      <span className="inline-flex items-center gap-1 font-mono text-label-sm uppercase text-on-surface group-hover:text-accent-text transition-colors duration-state-change">
                        Weekend Schedule
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </span>
                    </footer>
                  </div>
                </a>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
