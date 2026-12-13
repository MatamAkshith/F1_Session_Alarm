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
import type { CalendarPageData, WeekendFormat } from './types/f1';

export function App() {
  const [data, setData] = useState<CalendarPageData>({
    season: null,
    nextSession: null,
    upcomingWeekends: [],
    schedules: {},
    schedulesByEventId: {},
    device: mockCalendarData.device,
    howItWorks: mockCalendarData.howItWorks,
  });
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [selectedFormat, setSelectedFormat] =
    useState<WeekendFormat>('sprint');
  const [selectedEventId, setSelectedEventId] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    calendarService
      .fetchLiveCalendarPageData(controller.signal)
      .then((loaded) => {
        setData(loaded);
        setErrorMessage(null);
        if (!loaded.schedules.sprint && loaded.schedules.standard) {
          setSelectedFormat('standard');
        }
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
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      });

    return () => {
      controller.abort();
    };
  }, []);

  function handleSelectWeekend(weekendId: string, format: WeekendFormat) {
    setSelectedEventId(weekendId);
    setSelectedFormat(format);
  }

  function handleSelectFormat(format: WeekendFormat) {
    setSelectedEventId(null);
    setSelectedFormat(format);
  }

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-surface text-on-surface">
        <Navbar />
        <main className="flex-1">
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
            isLoading={isLoading}
            errorMessage={errorMessage}
            onSelectWeekend={handleSelectWeekend}
          />
          <SessionScheduleSection
            selectedFormat={selectedFormat}
            selectedEventId={selectedEventId}
            onSelectFormat={handleSelectFormat}
            schedules={data.schedules}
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
