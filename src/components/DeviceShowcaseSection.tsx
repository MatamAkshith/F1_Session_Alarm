import type { DeviceShowcaseData, NextSession } from '../types/f1';
import { Countdown } from './Countdown';
import { SafeImage } from './SafeImage';

interface DeviceShowcaseSectionProps {
  device: DeviceShowcaseData;
  nextSession: NextSession | null;
}

export function DeviceShowcaseSection({
  device,
  nextSession,
}: DeviceShowcaseSectionProps) {
  return (
    <section
      id="device"
      className="border-b border-outline-variant bg-surface-container-lowest"
    >
      <div className="max-w-7xl mx-auto px-gutter-md sm:px-gutter-lg lg:px-gutter-xl py-section-sm md:py-section grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
        <div className="lg:col-span-7 flex flex-col gap-gutter-lg">
          <div className="rounded-lg overflow-hidden border border-outline-variant bg-surface-container aspect-video">
            <SafeImage
              src={device.showcaseImageUrl}
              alt={device.showcaseImageAlt}
              fallbackTitle="DESK UNIT"
              className="w-full h-full object-cover object-center"
              loading="lazy"
            />
          </div>
        </div>

        <div className="lg:col-span-5 flex flex-col gap-gutter-lg">
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-mono text-label-lg uppercase text-accent-text">
              DEDICATED HARDWARE
            </span>
            <h2 className="font-headline text-display-md-mobile md:text-display-md text-on-surface text-balance">
              Built for your desk. Focused on lights out.
            </h2>
            <p className="font-body text-body-lg text-on-surface-variant text-pretty">
              A compact physical companion with a crisp rectangular TFT display
              that keeps the next Formula 1 session, live countdown, and alarm
              status in view without phone distractions.
            </p>
          </div>

          {/* Close-up TFT Screen Readout */}
          <div className="bg-surface-container border border-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-md">
            <div className="flex items-center justify-between gap-gutter-sm border-b border-outline-variant pb-gutter-sm">
              <span className="font-mono text-label-sm uppercase text-on-surface-variant">
                TFT DISPLAY PREVIEW
              </span>
              <span className="inline-flex items-center gap-gutter-xs font-mono text-label-sm uppercase text-on-surface-variant">
                <span
                  className="w-2 h-2 rounded-full bg-primary-container"
                  aria-hidden="true"
                />
                DESK COMPANION
              </span>
            </div>

            <div className="bg-surface-container-lowest border border-outline-variant rounded p-gutter-md flex flex-col gap-gutter-sm">
              <div className="flex items-center justify-between gap-gutter-sm">
                <span className="font-mono text-label-sm uppercase text-accent-text">
                  {nextSession?.tftGrandPrixLabel ?? 'NEXT SESSION'}
                </span>
                <span className="font-mono text-label-sm uppercase text-on-surface">
                  {nextSession?.sessionType ?? 'TBA'}
                </span>
              </div>

              <Countdown
                targetTimestamp={nextSession?.targetTimestamp ?? null}
                variant="tft"
              />

              <div className="flex items-center justify-between gap-gutter-sm pt-gutter-xs border-t border-outline-variant">
                <span className="font-mono text-label-sm text-on-surface-variant tabular-nums">
                  {nextSession?.tftStartTimeLabel ?? 'AWAITING SCHEDULE'}
                </span>
                <span className="font-mono text-label-sm text-on-surface-variant">
                  {device.tftAlertLabel}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
