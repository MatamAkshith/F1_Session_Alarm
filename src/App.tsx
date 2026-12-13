import { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { DeviceShowcaseSection } from './components/DeviceShowcaseSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { HowItWorksSection } from './components/HowItWorksSection';
import { Navbar } from './components/Navbar';
import { SessionScheduleSection } from './components/SessionScheduleSection';
import { UpcomingWeekendsSection } from './components/UpcomingWeekendsSection';
import { mockCalendarData } from './data/mockCalendar';
import { ApiError } from './services/api';
import { calendarService } from './services/calendarService';
import type { CalendarPageData } from './types/f1';

const COLD_START_NOTICE_DELAY_MS = 4_000;

export function App() {
  const [data, setData] = useState<CalendarPageData>({
    season: null,
    defaultEventId: null,
    nextSession: null,
    upcomingWeekends: [],
    schedulesByEventId: {},
    device: mockCalendarData.device,
    howItWorks: mockCalendarData.howItWorks,
  });
  const [isLoading, setIsLoading] = useState(true);
  const [isColdStartSlow, setIsColdStartSlow] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [selectedEventId, setSelectedEventId] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    const slowTimerId = window.setTimeout(() => {
      setIsColdStartSlow(true);
    }, COLD_START_NOTICE_DELAY_MS);

    calendarService
      .fetchLiveCalendarPageData(controller.signal)
      .then((loaded) => {
        setData(loaded);
        setSelectedEventId(loaded.defaultEventId);
        setErrorMessage(null);
      })
      .catch((err) => {
        if (err instanceof DOMException && err.name === 'AbortError') return;
        const message =
          err instanceof ApiError
            ? err.message
            : 'Unable to load live schedule from the backend API.';
        setErrorMessage(message);
      })
      .finally(() => {
        window.clearTimeout(slowTimerId);
        if (!controller.signal.aborted) {
          setIsColdStartSlow(false);
          setIsLoading(false);
        }
      });

    return () => {
      window.clearTimeout(slowTimerId);
      controller.abort();
    };
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-surface text-on-surface">
        <Navbar />
        <main className="flex-1">
          {isLoading && isColdStartSlow && (
            <div
              role="status"
              aria-live="polite"
              className="border-b border-outline-variant bg-surface-container-low"
            >
              <div className="max-w-7xl mx-auto px-gutter-md sm:px-gutter-lg lg:px-gutter-xl py-gutter-sm flex flex-wrap items-center justify-between gap-gutter-sm">
                <span className="font-mono text-label-sm uppercase text-on-surface">
                  WAKING UP BACKEND SERVICE — LOADING LIVE 2027 SCHEDULE...
                </span>
                <span className="font-mono text-label-sm text-on-surface-variant">
                  COLD START MAY TAKE ~50S
                </span>
              </div>
            </div>
          )}

          {errorMessage && (
            <div
              role="alert"
              className="border-b border-outline-variant bg-surface-container-low"
            >
              <div className="max-w-7xl mx-auto px-gutter-md sm:px-gutter-lg lg:px-gutter-xl py-gutter-sm flex flex-wrap items-center justify-between gap-gutter-sm">
                <span className="font-mono text-label-sm uppercase text-tba">
                  BACKEND STATUS: {errorMessage}
                </span>
                <span className="font-mono text-label-sm text-on-surface-variant">
                  LIVE SCHEDULE UNAVAILABLE
                </span>
              </div>
            </div>
          )}

          <HeroSection
            nextSession={data.nextSession}
            device={data.device}
            isLoading={isLoading}
            errorMessage={errorMessage}
          />
          <UpcomingWeekendsSection
            season={data.season}
            weekends={data.upcomingWeekends}
            selectedEventId={selectedEventId}
            isLoading={isLoading}
            errorMessage={errorMessage}
            onSelectWeekend={setSelectedEventId}
          />
          <SessionScheduleSection
            selectedEventId={selectedEventId}
            schedulesByEventId={data.schedulesByEventId}
            isLoading={isLoading}
            errorMessage={errorMessage}
          />
          <HowItWorksSection steps={data.howItWorks} />
          <DeviceShowcaseSection
            device={data.device}
            nextSession={data.nextSession}
          />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}

export default App;
