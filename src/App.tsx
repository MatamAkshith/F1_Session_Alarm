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
import { calendarService } from './services/calendarService';
import type { CalendarPageData, WeekendFormat } from './types/f1';

export function App() {
  const [data, setData] = useState<CalendarPageData>(mockCalendarData);
  const [selectedFormat, setSelectedFormat] =
    useState<WeekendFormat>('standard');

  useEffect(() => {
    let active = true;
    calendarService.getCalendarPageData().then((loaded) => {
      if (active) {
        setData(loaded);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-surface text-on-surface">
        <Navbar />
        <main className="flex-1">
          <HeroSection nextSession={data.nextSession} device={data.device} />
          <UpcomingWeekendsSection
            weekends={data.upcomingWeekends}
            onSelectFormat={setSelectedFormat}
          />
          <SessionScheduleSection
            selectedFormat={selectedFormat}
            onSelectFormat={setSelectedFormat}
            schedules={data.schedules}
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
