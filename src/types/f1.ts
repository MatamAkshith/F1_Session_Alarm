export type SessionStatus = 'confirmed' | 'tba';

export type WeekendFormat = 'standard' | 'sprint';

export interface SessionItem {
  id: string;
  name: string;
  dayLabel: string;
  timeLabel: string;
  status: SessionStatus;
  isPrimary?: boolean;
}

export interface WeekendSchedule {
  format: WeekendFormat;
  grandPrixTitle: string;
  timezoneLabel: string;
  sessions: SessionItem[];
}

export interface RaceWeekend {
  id: string;
  roundLabel: string;
  countryDateLabel: string;
  grandPrixName: string;
  circuitName: string;
  sessionCountLabel: string;
  isSprint: boolean;
  imageUrl: string;
  imageAlt: string;
}

export interface NextSession {
  grandPrixName: string;
  tftGrandPrixLabel: string;
  sessionType: string;
  circuitLocation: string;
  status: SessionStatus;
  startTimeLabel: string;
  tftStartTimeLabel: string;
  /** ISO 8601 timestamp used by the live countdown calculation. */
  targetTimestamp: string;
}

export interface DeviceShowcaseData {
  heroImageUrl: string;
  heroImageAlt: string;
  showcaseImageUrl: string;
  showcaseImageAlt: string;
  alertOffsetLabel: string;
  tftAlertLabel: string;
  unitLabel: string;
  alarmArmed: boolean;
}

export interface HowItWorksStep {
  stepNumber: string;
  title: string;
  description: string;
  diagramId: 'sync' | 'reminder' | 'alert';
}

export interface CalendarPageData {
  nextSession: NextSession;
  upcomingWeekends: RaceWeekend[];
  schedules: Record<WeekendFormat, WeekendSchedule>;
  device: DeviceShowcaseData;
  howItWorks: HowItWorksStep[];
}
