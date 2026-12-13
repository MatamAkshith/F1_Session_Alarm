import { mockCalendarData } from '../data/mockCalendar';
import type {
  CalendarPageData,
  NextSession,
  RaceWeekend,
  WeekendFormat,
  WeekendSchedule,
} from '../types/f1';

/**
 * Service abstraction for F1 Session Alarm calendar data.
 * Currently backed by static mock data; designed to swap in HTTP fetch calls
 * without changing UI components.
 */
export const calendarService = {
  async getCalendarPageData(): Promise<CalendarPageData> {
    return mockCalendarData;
  },

  async getNextSession(): Promise<NextSession> {
    return mockCalendarData.nextSession;
  },

  async getUpcomingWeekends(): Promise<RaceWeekend[]> {
    return mockCalendarData.upcomingWeekends;
  },

  async getWeekendSchedule(format: WeekendFormat): Promise<WeekendSchedule> {
    return mockCalendarData.schedules[format];
  },
};
