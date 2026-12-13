import type { KeyboardEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import type { WeekendFormat, WeekendSchedule } from '../types/f1';
import { StatusBadge } from './StatusBadge';

interface SessionScheduleSectionProps {
  selectedFormat: WeekendFormat;
  selectedEventId: string | null;
  onSelectFormat: (format: WeekendFormat) => void;
  schedules: Partial<Record<WeekendFormat, WeekendSchedule>>;
  schedulesByEventId?: Record<string, WeekendSchedule>;
  isLoading: boolean;
  errorMessage?: string | null;
}

const FORMAT_TABS: { id: WeekendFormat; label: string }[] = [
  { id: 'standard', label: 'Standard Weekend' },
  { id: 'sprint', label: 'Sprint Weekend' },
];

export function SessionScheduleSection({
  selectedFormat,
  selectedEventId,
  onSelectFormat,
  schedules,
  schedulesByEventId,
  isLoading,
  errorMessage,
}: SessionScheduleSectionProps) {
  const selectedEventSchedule =
    selectedEventId && schedulesByEventId
      ? schedulesByEventId[selectedEventId]
      : undefined;
  const activeSchedule =
    selectedEventSchedule?.format === selectedFormat
      ? selectedEventSchedule
      : schedules[selectedFormat];

  function handleTabKeyDown(
    event: KeyboardEvent<HTMLButtonElement>,
    currentIndex: number,
  ) {
    if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
      event.preventDefault();
      const nextIndex =
        event.key === 'ArrowRight'
          ? (currentIndex + 1) % FORMAT_TABS.length
          : (currentIndex - 1 + FORMAT_TABS.length) % FORMAT_TABS.length;
      const nextFormat = FORMAT_TABS[nextIndex].id;
      onSelectFormat(nextFormat);
      document.getElementById(`tab-${nextFormat}`)?.focus();
    }
  }

  return (
    <section
      id="schedule"
      className="border-b border-outline-variant bg-surface-container-lowest"
    >
      <div className="max-w-7xl mx-auto px-gutter-md sm:px-gutter-lg lg:px-gutter-xl py-section-sm md:py-section flex flex-col gap-gutter-xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md">
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-mono text-label-lg uppercase text-accent-text">
              WEEKEND FORMATS
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
              Session Schedule
            </h2>
          </div>
          <p className="font-body text-body-md text-on-surface-variant max-w-md text-pretty">
            Switch between Standard and Sprint weekend formats to inspect
            session order, local start times, and confirmation status.
          </p>
        </div>

        <div className="flex flex-col gap-gutter-lg">
          <div
            role="tablist"
            aria-label="Weekend format"
            className="inline-flex p-1 bg-surface-container border border-outline-variant rounded self-start max-w-full overflow-x-auto"
          >
            {FORMAT_TABS.map((tab, index) => {
              const isSelected = selectedFormat === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  id={`tab-${tab.id}`}
                  aria-selected={isSelected}
                  aria-controls={`panel-${tab.id}`}
                  tabIndex={isSelected ? 0 : -1}
                  onClick={() => onSelectFormat(tab.id)}
                  onKeyDown={(e) => handleTabKeyDown(e, index)}
                  className={`px-gutter-md py-2 rounded-sm font-mono text-label-lg uppercase whitespace-nowrap transition-colors duration-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary ${
                    isSelected
                      ? 'bg-primary text-on-primary'
                      : 'text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={`${selectedFormat}-${selectedEventId ?? 'default'}`}
              role="tabpanel"
              id={`panel-${selectedFormat}`}
              aria-labelledby={`tab-${selectedFormat}`}
              tabIndex={0}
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
                    {errorMessage ? 'SCHEDULE UNAVAILABLE' : 'NO MATCHING WEEKEND'}
                  </span>
                  <p className="font-body text-body-md text-on-surface-variant">
                    {errorMessage
                      ? errorMessage
                      : `No upcoming ${selectedFormat} weekend schedule is available in the published calendar.`}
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
