// ============================================================================
// Backend API Contract Types (source of truth: F1_Session_Alarm_Backend)
// ============================================================================

export type BackendSessionType =
  | 'PRACTICE_1'
  | 'PRACTICE_2'
  | 'PRACTICE_3'
  | 'SPRINT_QUALIFYING'
  | 'SPRINT'
  | 'QUALIFYING'
  | 'RACE';

export type BackendSessionStatus =
  | 'CONFIRMED'
  | 'TBA'
  | 'CANCELLED'
  | 'RESCHEDULED'
  | 'COMPLETED';

export type BackendWeekendType = 'standard' | 'sprint' | 'TBA';

export type BackendVerificationStatus =
  | 'OFFICIAL'
  | 'THIRD_PARTY'
  | 'MANUALLY_VERIFIED'
  | 'SYNTHETIC';

export interface BackendSession {
  session_id: string;
  type: BackendSessionType;
  start_time_utc: string | null;
  status: BackendSessionStatus;
}

export interface BackendEvent {
  event_id: string;
  round: number;
  name: string;
  country: string;
  circuit: string | null;
  weekend_type: BackendWeekendType;
  weekend_start_date: string | null;
  weekend_end_date: string | null;
  timezone: string;
  sessions: BackendSession[];
}

export interface BackendCalendar {
  season: number;
  version: number;
  last_updated: string;
  source: string;
  verification_status: BackendVerificationStatus;
  events: BackendEvent[];
}

export interface BackendSeasonsResponse {
  seasons: number[];
}

export interface BackendNextSessionResponse {
  season: number;
  event: BackendEvent;
  session: BackendSession;
}

export interface BackendApiErrorBody {
  detail?: {
    code?: string;
    message?: string;
  };
}

// ============================================================================
// Frontend Presentation Models
// ============================================================================

export type SessionStatus =
  | 'confirmed'
  | 'rescheduled'
  | 'tba'
  | 'cancelled'
  | 'completed';

export type WeekendFormat = 'standard' | 'sprint';

export interface SessionItem {
  id: string;
  name: string;
  dayLabel: string;
  timeLabel: string;
  status: SessionStatus;
  statusLabel: string;
  isPrimary?: boolean;
}

export interface WeekendSchedule {
  eventId: string;
  roundLabel: string;
  grandPrixName: string;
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
  eventId: string;
  grandPrixName: string;
  tftGrandPrixLabel: string;
  sessionType: string;
  circuitLocation: string;
  status: SessionStatus;
  statusLabel: string;
  startTimeLabel: string;
  tftStartTimeLabel: string;
  /** ISO 8601 UTC timestamp, or null when TBA/unconfirmed. */
  targetTimestamp: string | null;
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
  season: number | null;
  defaultEventId: string | null;
  nextSession: NextSession | null;
  upcomingWeekends: RaceWeekend[];
  schedulesByEventId: Record<string, WeekendSchedule>;
  device: DeviceShowcaseData;
  howItWorks: HowItWorksStep[];
}
