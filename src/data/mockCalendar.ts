import type { CalendarPageData } from '../types/f1';

/**
 * Computes a deterministic future ISO timestamp (4d 11h 32m 08s from module load)
 * so the timestamp-based countdown always starts live without stale past dates.
 */
const INITIAL_OFFSET_MS =
  (4 * 86_400 + 11 * 3_600 + 32 * 60 + 8) * 1000;

export const mockCalendarData: CalendarPageData = {
  nextSession: {
    grandPrixName: 'Australian Grand Prix',
    tftGrandPrixLabel: 'AUSTRALIAN GP',
    sessionType: 'RACE',
    circuitLocation: 'Albert Park Circuit • Melbourne, Australia',
    status: 'confirmed',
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
      imageUrl:
        'https://lh3.googleusercontent.com/aida/ALJJyrAjuUQt6jzETbbM4BbTSVEbD3DXV7JWrIQamLdKqu9-JWMekX3SL7A-EHegZactn5DVNNU1yvFFKKQi9vCVsfk5ymRAnTIxa5yiHfe9YxVf2t4GkhXZrg7s6HxUPBDXEENcSKeD7JiyjLBACNNFzX3YKDU2lw1JTulnZZz839yNXvAmLdMqvdAFWAkAyvkTPQGL1n5FMbfAAVEdXxfBALO2EH_ZwbcR1Ftf3sc8wZJ66oswnkMUnw',
      imageAlt: 'Shanghai International Circuit at dusk',
    },
    {
      id: 'japan-2026',
      roundLabel: 'ROUND 03',
      countryDateLabel: 'JAPAN • MAR 27–29',
      grandPrixName: 'Japanese Grand Prix',
      circuitName: 'Suzuka International Racing Course',
      sessionCountLabel: '5 SESSIONS',
      isSprint: false,
      imageUrl:
        'https://lh3.googleusercontent.com/aida/ALJJyrAmELoLlkjya2EFVBGt49FvRzAZHDF2ujv0JrEqI8OTAVfiLS33q8TQz-FU0O4FmtZlxWOiBWWbXVu38kMJrLNW9rLKxJZn5L9392u2D1EtRzSpjN86l9Dc6LQs3S8vgocTckEO3d-36L-8M8UCaXdSavU2T7RyTroHO_mqaIEy0ymVfWJyEf6gFZnqq8wVtNKm7Q1u_bUW7edQ1BGifVQo0YNTzciQ3T96UIR4N6MByTvYxyLY',
      imageAlt: 'Suzuka International Racing Course at twilight',
    },
    {
      id: 'bahrain-2026',
      roundLabel: 'ROUND 04',
      countryDateLabel: 'BAHRAIN • APR 10–12',
      grandPrixName: 'Bahrain Grand Prix',
      circuitName: 'Bahrain International Circuit',
      sessionCountLabel: '5 SESSIONS',
      isSprint: false,
      imageUrl:
        'https://lh3.googleusercontent.com/aida/ALJJyrDiMD_dOC-YjHamaEaw7oZIL4RSEt0U6wUe2KRIraHzmwa6PwNpctTwYEA6j1UsiuY-trulg2A5fmcJXbqZzMwDohPeaHsrEelJpFGDM0eDiJ7P6tFqKn2I7A3RP-LHiSNalNbVUNOiM1kWVTpv0DsNolQcrJelW0R6in9gl-8NZ3y2qyHLb94fJifskcnrPwxcup9zJ1qrr4BoQ9oeuF0kbMGVneJ_oTOJi5MGOj3XSEcinEZ_m3V_nw',
      imageAlt: 'Bahrain International Circuit floodlit at night',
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
        },
        {
          id: 'aus-fp2',
          name: 'Practice 2',
          dayLabel: 'Fri, Mar 13',
          timeLabel: '16:00',
          status: 'confirmed',
        },
        {
          id: 'aus-fp3',
          name: 'Practice 3',
          dayLabel: 'Sat, Mar 14',
          timeLabel: '12:30',
          status: 'confirmed',
        },
        {
          id: 'aus-quali',
          name: 'Qualifying',
          dayLabel: 'Sat, Mar 14',
          timeLabel: '16:00',
          status: 'confirmed',
        },
        {
          id: 'aus-race',
          name: 'Race',
          dayLabel: 'Sun, Mar 15',
          timeLabel: '15:00',
          status: 'confirmed',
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
        },
        {
          id: 'chn-sq',
          name: 'Sprint Qualifying',
          dayLabel: 'Fri, Mar 20',
          timeLabel: '15:30',
          status: 'confirmed',
        },
        {
          id: 'chn-sprint',
          name: 'Sprint',
          dayLabel: 'Sat, Mar 21',
          timeLabel: '11:00',
          status: 'confirmed',
        },
        {
          id: 'chn-quali',
          name: 'Qualifying',
          dayLabel: 'Sat, Mar 21',
          timeLabel: '15:00',
          status: 'confirmed',
        },
        {
          id: 'chn-race',
          name: 'Race',
          dayLabel: 'Sun, Mar 22',
          timeLabel: '--:--',
          status: 'tba',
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
    heroImageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrDq0bOxuQ8UjjiuvXA9QBjW8xs9z2IrOIy6wievEdCQTeeN-gsUx3mWURV210qehnz6FjtKCCTpHtkgZE1s_ZrisvgwsZ_fJAUKH70CEbE_P8I4Bdp51gQrrAi-wNr7b3gVBZAmnKOgYFf95pD8J6SuM5YMB0fJnJaRAwWyoyCdk7lgDvK24Y0aEuvkn0TFh0aaW72NYdTs2JVFJn2mTE64Q1s-pi4eXLbe7lVXIRUSBQBhOTc',
    heroImageAlt:
      'F1 Session Alarm compact desk hardware with rectangular TFT display showing upcoming session and countdown',
    showcaseImageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrA_dDfCC33nfKsIlOJX80wum9juCzptD7YexERWvdnPizegkIVd_TMcJA4f5jZUp0hIhjzbhQNRY_pYL4uoOoiadUXQzUOk4V38c2mbiezsZ2s6JHTz3uWj0o48nb-k27h8k6-qyJb-a-r3zuZVQPrvONtIZts7NAQO-CtGx16rz6j6l51Qb8U09L7DUtRhwLSzp5M1qqob14jPEfZf52cQFOUAIeBbtsHV8vIeQ6r6JTcPTdjPSxjb',
    showcaseImageAlt: 'Close-up studio photograph of the F1 Session Alarm desk device',
    alertOffsetLabel: 'DEVICE ARMED • -15 MIN ALERT',
    tftAlertLabel: 'ALERT -15M',
    unitLabel: 'DESK UNIT',
    alarmArmed: true,
  },
};
