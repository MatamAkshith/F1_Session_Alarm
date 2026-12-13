import type { CalendarPageData } from '../types/f1';

/**
 * Computes a deterministic future ISO timestamp (4d 11h 32m 08s from module load)
 * so the timestamp-based countdown always starts live without stale past dates.
 */
const INITIAL_OFFSET_MS =
  (4 * 86_400 + 11 * 3_600 + 32 * 60 + 8) * 1000;

export const mockCalendarData: CalendarPageData = {
  season: 2026,
  nextSession: {
    grandPrixName: 'Australian Grand Prix',
    tftGrandPrixLabel: 'AUSTRALIAN GP',
    sessionType: 'RACE',
    circuitLocation: 'Albert Park Circuit • Melbourne, Australia',
    status: 'confirmed',
    statusLabel: 'CONFIRMED',
    startTimeLabel: 'SUN, MAR 15 • 15:00 AEDT (LOCAL)',
    tftStartTimeLabel: 'SUN MAR 15 • 15:00',
    targetTimestamp: new Date(Date.now() + INITIAL_OFFSET_MS).toISOString(),
  },
  upcomingWeekends: [
    {
      id: 'china-2026',
      roundLabel: 'ROUND 02',
      countryDateLabel: 'CHINA • MAR 20–22',
      grandPrixName: 'Chinese Grand Prix',
      circuitName: 'Shanghai International Circuit',
      sessionCountLabel: '5 SESSIONS',
      isSprint: true,
      imageUrl: '/images/circuits/shanghai-circuit.jpg',
      imageAlt: 'Shanghai International Circuit main grandstand and track',
    },
    {
      id: 'japan-2026',
      roundLabel: 'ROUND 03',
      countryDateLabel: 'JAPAN • MAR 27–29',
      grandPrixName: 'Japanese Grand Prix',
      circuitName: 'Suzuka International Racing Course',
      sessionCountLabel: '5 SESSIONS',
      isSprint: false,
      imageUrl: '/images/circuits/suzuka-circuit.jpg',
      imageAlt: 'Aerial view of Suzuka International Racing Course',
    },
    {
      id: 'bahrain-2026',
      roundLabel: 'ROUND 04',
      countryDateLabel: 'BAHRAIN • APR 10–12',
      grandPrixName: 'Bahrain Grand Prix',
      circuitName: 'Bahrain International Circuit',
      sessionCountLabel: '5 SESSIONS',
      isSprint: false,
      imageUrl: '/images/circuits/bahrain-circuit.jpg',
      imageAlt: 'Bahrain International Circuit pit straight and grandstand',
    },
  ],
  schedules: {
    standard: {
      format: 'standard',
      grandPrixTitle: 'Australian Grand Prix — Standard Format',
      timezoneLabel: 'LOCAL TIME (AEDT)',
      sessions: [
        {
          id: 'aus-fp1',
          name: 'Practice 1',
          dayLabel: 'Fri, Mar 13',
          timeLabel: '12:30',
          status: 'confirmed',
          statusLabel: 'CONFIRMED',
        },
        {
          id: 'aus-fp2',
          name: 'Practice 2',
          dayLabel: 'Fri, Mar 13',
          timeLabel: '16:00',
          status: 'confirmed',
          statusLabel: 'CONFIRMED',
        },
        {
          id: 'aus-fp3',
          name: 'Practice 3',
          dayLabel: 'Sat, Mar 14',
          timeLabel: '12:30',
          status: 'confirmed',
          statusLabel: 'CONFIRMED',
        },
        {
          id: 'aus-quali',
          name: 'Qualifying',
          dayLabel: 'Sat, Mar 14',
          timeLabel: '16:00',
          status: 'confirmed',
          statusLabel: 'CONFIRMED',
        },
        {
          id: 'aus-race',
          name: 'Race',
          dayLabel: 'Sun, Mar 15',
          timeLabel: '15:00',
          status: 'confirmed',
          statusLabel: 'CONFIRMED',
          isPrimary: true,
        },
      ],
    },
    sprint: {
      format: 'sprint',
      grandPrixTitle: 'Chinese Grand Prix — Sprint Format',
      timezoneLabel: 'LOCAL TIME (CST)',
      sessions: [
        {
          id: 'chn-fp1',
          name: 'Practice 1',
          dayLabel: 'Fri, Mar 20',
          timeLabel: '11:30',
          status: 'confirmed',
          statusLabel: 'CONFIRMED',
        },
        {
          id: 'chn-sq',
          name: 'Sprint Qualifying',
          dayLabel: 'Fri, Mar 20',
          timeLabel: '15:30',
          status: 'confirmed',
          statusLabel: 'CONFIRMED',
        },
        {
          id: 'chn-sprint',
          name: 'Sprint',
          dayLabel: 'Sat, Mar 21',
          timeLabel: '11:00',
          status: 'confirmed',
          statusLabel: 'CONFIRMED',
        },
        {
          id: 'chn-quali',
          name: 'Qualifying',
          dayLabel: 'Sat, Mar 21',
          timeLabel: '15:00',
          status: 'confirmed',
          statusLabel: 'CONFIRMED',
        },
        {
          id: 'chn-race',
          name: 'Race',
          dayLabel: 'Sun, Mar 22',
          timeLabel: '--:--',
          status: 'tba',
          statusLabel: 'TBA',
          isPrimary: true,
        },
      ],
    },
  },
  howItWorks: [
    {
      stepNumber: 'STEP 01',
      title: 'Stay Updated',
      description: 'The device receives the latest available F1 session schedule.',
      diagramId: 'sync',
    },
    {
      stepNumber: 'STEP 02',
      title: 'Set Your Reminder',
      description: 'Choose how early you want to be reminded.',
      diagramId: 'reminder',
    },
    {
      stepNumber: 'STEP 03',
      title: 'Never Miss a Session',
      description: 'The device alerts you before the session begins.',
      diagramId: 'alert',
    },
  ],
  device: {
    heroImageUrl: '/images/device/desk-unit-hero.svg',
    heroImageAlt:
      'F1 Session Alarm compact desk hardware technical placeholder showing rectangular TFT display and countdown',
    showcaseImageUrl: '/images/device/desk-unit-showcase.svg',
    showcaseImageAlt:
      'Technical elevation placeholder of the F1 Session Alarm desk device',
    alertOffsetLabel: 'DEDICATED REMINDER UNIT',
    tftAlertLabel: 'REMINDER DISPLAY',
    unitLabel: 'DESK UNIT',
    alarmArmed: false,
  },
};
