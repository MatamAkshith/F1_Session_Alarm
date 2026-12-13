import { AnimatePresence, motion } from 'framer-motion';
import type { WeekendSchedule } from '../types/f1';
import { StatusBadge } from './StatusBadge';

interface SessionScheduleSectionProps {
  selectedEventId: string | null;
  schedulesByEventId: Record<string, WeekendSchedule>;
  isLoading: boolean;
  errorMessage?: string | null;
}

export function SessionScheduleSection({
  selectedEventId,
  schedulesByEventId,
  isLoading,
  errorMessage,
}: SessionScheduleSectionProps) {
  const activeSchedule = selectedEventId
    ? schedulesByEventId[selectedEventId]
    : undefined;

  return (
    <section
      id="schedule"
      className="border-b border-outline-variant bg-surface-container-lowest"
    >
      <div className="max-w-7xl mx-auto px-gutter-md sm:px-gutter-lg lg:px-gutter-xl py-section-sm md:py-section flex flex-col gap-gutter-xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md">
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-mono text-label-lg uppercase text-accent-text">
              WEEKEND SCHEDULE
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
              Session Schedule
            </h2>
          </div>
          <p className="font-body text-body-md text-on-surface-variant max-w-md text-pretty">
            Select any Grand Prix weekend above to inspect its official
            session order, local start times, and confirmation status.
          </p>
        </div>

        <div className="flex flex-col gap-gutter-lg">
          {!isLoading && activeSchedule && (
            <div className="flex flex-wrap items-center gap-gutter-sm">
              <span className="px-2.5 py-1 rounded-sm bg-surface-container border border-outline-variant font-mono text-label-sm uppercase text-on-surface-variant">
                {activeSchedule.roundLabel}
              </span>
              <span
                className={`px-2.5 py-1 rounded-sm font-mono text-label-sm uppercase ${
                  activeSchedule.format === 'sprint'
                    ? 'bg-primary text-on-primary'
                    : 'bg-surface-container border border-outline-variant text-on-surface'
                }`}
              >
                {activeSchedule.format === 'sprint'
                  ? 'SPRINT WEEKEND'
                  : 'STANDARD WEEKEND'}
              </span>
            </div>
          )}

          <AnimatePresence mode="wait">
            <motion.div
              key={selectedEventId ?? 'empty'}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.24, ease: [0.2, 0, 0, 1] }}
              className="bg-surface-container border border-outline-variant rounded-md overflow-hidden"
            >
              {isLoading ? (
                <div className="p-gutter-xl">
                  <div className="h-48 bg-surface-container-high rounded animate-pulse" />
                </div>
              ) : !activeSchedule ? (
                <div className="p-gutter-xl flex flex-col gap-gutter-xs">
                  <span className="font-mono text-label-sm uppercase text-tba">
                    {errorMessage ? 'SCHEDULE UNAVAILABLE' : 'NO EVENT SELECTED'}
                  </span>
                  <p className="font-body text-body-md text-on-surface-variant">
                    {errorMessage
                      ? errorMessage
                      : 'Select a Grand Prix weekend to view its session schedule.'}
                  </p>
                </div>
              ) : (
                <>
                  <div className="px-gutter-md sm:px-gutter-lg py-gutter-md border-b border-outline-variant flex flex-wrap items-center justify-between gap-gutter-sm bg-surface-container-high">
                    <span className="font-headline text-headline-sm text-on-surface">
                      {activeSchedule.grandPrixTitle}
                    </span>
                    <span className="font-mono text-label-sm uppercase text-on-surface-variant">
                      {activeSchedule.timezoneLabel}
                    </span>
                  </div>

                  <div className="divide-y divide-outline-variant">
                    {activeSchedule.sessions.map((session) => (
                      <div
                        key={session.id}
                        className={`px-gutter-md sm:px-gutter-lg py-gutter-md grid grid-cols-12 items-center gap-gutter-sm sm:gap-gutter-md ${
                          session.isPrimary ? 'bg-surface-container-high' : ''
                        }`}
                      >
                        <div className="col-span-12 sm:col-span-5 flex items-center gap-gutter-sm">
                          {session.isPrimary && (
                            <span
                              className="w-1.5 h-5 bg-primary-container rounded-sm shrink-0"
                              aria-hidden="true"
                            />
                          )}
                          <span
                            className={`font-headline text-headline-sm ${
                              session.status === 'cancelled'
                                ? 'line-through text-on-surface-variant'
                                : 'text-on-surface'
                            }`}
                          >
                            {session.name}
                          </span>
                        </div>

                        <span
                          className={`col-span-5 sm:col-span-3 font-mono text-mono-md tabular-nums ${
                            session.isPrimary
                              ? 'text-on-surface'
                              : 'text-on-surface-variant'
                          }`}
                        >
                          {session.dayLabel}
                        </span>

                        <span
                          className={`col-span-3 sm:col-span-2 font-mono text-mono-md tabular-nums ${
                            session.status === 'tba' ||
                            session.status === 'cancelled'
                              ? 'text-on-surface-variant'
                              : 'text-on-surface'
                          }`}
                        >
                          {session.timeLabel}
                        </span>

                        <div className="col-span-4 sm:col-span-2 flex justify-end">
                          <StatusBadge
                            status={session.status}
                            label={session.statusLabel}
                            surfaceVariant={session.isPrimary ? 'base' : 'high'}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
