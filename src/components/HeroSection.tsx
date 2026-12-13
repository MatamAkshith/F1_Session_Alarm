import { Clock } from 'lucide-react';
import { motion } from 'framer-motion';
import type { DeviceShowcaseData, NextSession } from '../types/f1';
import { Countdown } from './Countdown';
import { SafeImage } from './SafeImage';
import { StatusBadge } from './StatusBadge';

interface HeroSectionProps {
  nextSession: NextSession | null;
  device: DeviceShowcaseData;
  isLoading: boolean;
  errorMessage?: string | null;
}

export function HeroSection({
  nextSession,
  device,
  isLoading,
  errorMessage,
}: HeroSectionProps) {
  return (
    <section
      id="home"
      className="border-b border-outline-variant bg-surface-container-lowest"
    >
      <div className="max-w-7xl mx-auto px-gutter-md sm:px-gutter-lg lg:px-gutter-xl py-section-sm md:py-section grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
        {/* Left Column: Session Details & Live Countdown */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.24, ease: [0.2, 0, 0, 1] }}
          className="lg:col-span-7 flex flex-col gap-gutter-lg"
        >
          <div className="flex flex-wrap items-center gap-gutter-sm">
            <span className="font-mono text-label-lg uppercase text-accent-text">
              NEXT SESSION
            </span>
            <span className="text-on-surface-variant" aria-hidden="true">
              •
            </span>
            {isLoading ? (
              <span className="font-mono text-label-sm uppercase text-on-surface-variant">
                SYNCING...
              </span>
            ) : nextSession ? (
              <StatusBadge
                status={nextSession.status}
                label={nextSession.statusLabel}
                showDot
              />
            ) : (
              <StatusBadge status="tba" label="TBA" showDot />
            )}
          </div>

          {isLoading ? (
            <div className="flex flex-col gap-gutter-sm" aria-busy="true">
              <div className="h-12 md:h-16 w-3/4 bg-surface-container rounded animate-pulse" />
              <div className="h-7 w-1/2 bg-surface-container rounded animate-pulse" />
            </div>
          ) : nextSession ? (
            <div className="flex flex-col gap-gutter-sm">
              <h1 className="font-headline text-display-lg-mobile md:text-display-lg text-on-surface text-balance">
                {nextSession.grandPrixName}
              </h1>
              <div className="flex flex-wrap items-center gap-gutter-md">
                <span className="px-3 py-1 rounded-sm bg-surface-container-high border border-primary-container text-accent-text font-mono text-label-lg uppercase whitespace-nowrap">
                  {nextSession.sessionType}
                </span>
                <span className="font-body text-body-lg text-on-surface-variant">
                  {nextSession.circuitLocation}
                </span>
              </div>
            </div>
          ) : (
            <div className="flex flex-col gap-gutter-sm">
              <h1 className="font-headline text-display-lg-mobile md:text-display-lg text-on-surface text-balance">
                {errorMessage ? 'Schedule Unavailable' : 'Session Schedule TBA'}
              </h1>
              <p className="font-body text-body-lg text-on-surface-variant text-pretty">
                {errorMessage
                  ? errorMessage
                  : 'No upcoming confirmed Formula 1 session is currently published.'}
              </p>
            </div>
          )}

          {/* Live Countdown Block */}
          <div className="bg-surface-container border border-outline-variant rounded-md p-gutter-md sm:p-gutter-lg flex flex-col gap-gutter-md">
            <div className="flex flex-wrap items-center justify-between gap-gutter-sm border-b border-outline-variant pb-gutter-sm">
              <span className="font-mono text-label-sm uppercase text-on-surface-variant">
                COUNTDOWN TO LIGHTS OUT
              </span>
              <span className="font-mono text-label-sm text-on-surface tabular-nums">
                {isLoading
                  ? 'LOADING...'
                  : nextSession?.startTimeLabel ?? 'AWAITING SCHEDULE'}
              </span>
            </div>

            <Countdown
              targetTimestamp={nextSession?.targetTimestamp ?? null}
              variant="hero"
            />
          </div>

          <div className="flex flex-wrap items-center gap-gutter-md">
            <a
              href="#schedule"
              className="inline-flex items-center justify-center gap-gutter-sm bg-primary hover:bg-primary-container text-on-primary px-gutter-lg py-3 rounded transition-colors duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary"
            >
              <Clock className="w-4 h-4" aria-hidden="true" />
              <span className="font-mono text-label-lg uppercase whitespace-nowrap">
                View Weekend Schedule
              </span>
            </a>

            <a
              href="#calendar"
              className="inline-flex items-center justify-center gap-gutter-sm bg-surface-container hover:bg-surface-container-high text-on-surface border border-outline-variant hover:border-outline px-gutter-lg py-3 rounded transition-colors duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary"
            >
              <span className="font-mono text-label-lg uppercase whitespace-nowrap">
                View Full Calendar
              </span>
            </a>
          </div>
        </motion.div>

        {/* Right Column: Physical F1 Session Alarm Desk Device */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.24, delay: 0.06, ease: [0.2, 0, 0, 1] }}
          className="lg:col-span-5"
        >
          <figure className="bg-surface-container border border-outline-variant rounded-lg overflow-hidden">
            <div className="aspect-[4/3] w-full bg-surface-container-lowest overflow-hidden">
              <SafeImage
                src={device.heroImageUrl}
                alt={device.heroImageAlt}
                fallbackTitle="DESK UNIT"
                className="w-full h-full object-cover object-center"
              />
            </div>
            <figcaption className="p-gutter-md border-t border-outline-variant flex items-center justify-between gap-gutter-sm">
              <div className="flex items-center gap-gutter-sm">
                <span
                  className="w-2 h-2 rounded-full bg-primary-container"
                  aria-hidden="true"
                />
                <span className="font-mono text-label-sm uppercase text-on-surface">
                  {device.alertOffsetLabel}
                </span>
              </div>
              <span className="font-mono text-label-sm text-on-surface-variant">
                {device.unitLabel}
              </span>
            </figcaption>
          </figure>
        </motion.div>
      </div>
    </section>
  );
}
