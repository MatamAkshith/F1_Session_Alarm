import { mockCalendarData } from '../data/mockCalendar';
import type {
  BackendCalendar,
  BackendEvent,
  BackendNextSessionResponse,
  BackendSeasonsResponse,
  BackendSession,
  BackendSessionStatus,
  BackendSessionType,
  CalendarPageData,
  NextSession,
  RaceWeekend,
  SessionItem,
  SessionStatus,
  WeekendFormat,
  WeekendSchedule,
} from '../types/f1';
import { ApiError, apiGet } from './api';

const SESSION_LABELS: Record<BackendSessionType, string> = {
  PRACTICE_1: 'Practice 1',
  PRACTICE_2: 'Practice 2',
  PRACTICE_3: 'Practice 3',
  SPRINT_QUALIFYING: 'Sprint Qualifying',
  SPRINT: 'Sprint',
  QUALIFYING: 'Qualifying',
  RACE: 'Race',
};

function mapSessionStatus(status: BackendSessionStatus): SessionStatus {
  switch (status) {
    case 'CONFIRMED':
      return 'confirmed';
    case 'RESCHEDULED':
      return 'rescheduled';
    case 'CANCELLED':
      return 'cancelled';
    case 'COMPLETED':
      return 'completed';
    case 'TBA':
    default:
      return 'tba';
  }
}

function formatInTimezone(
  isoUtc: string,
  timeZone: string,
  options: Intl.DateTimeFormatOptions,
): string {
  try {
    return new Intl.DateTimeFormat('en-US', { ...options, timeZone }).format(
      new Date(isoUtc),
    );
  } catch {
    return new Intl.DateTimeFormat('en-US', {
      ...options,
      timeZone: 'UTC',
    }).format(new Date(isoUtc));
  }
}

function getTimezoneAbbr(isoUtc: string, timeZone: string): string {
  try {
    const parts = new Intl.DateTimeFormat('en-US', {
      timeZone,
      timeZoneName: 'short',
    }).formatToParts(new Date(isoUtc));
    return parts.find((p) => p.type === 'timeZoneName')?.value ?? 'LOCAL';
  } catch {
    return 'UTC';
  }
}

function formatDateRange(
  startDate: string | null,
  endDate: string | null,
): string {
  if (!startDate || !endDate) return 'DATES TBA';
  const start = new Date(`${startDate}T00:00:00Z`);
  const end = new Date(`${endDate}T00:00:00Z`);
  const monthStart = new Intl.DateTimeFormat('en-US', {
    month: 'short',
    timeZone: 'UTC',
  })
    .format(start)
    .toUpperCase();
  const monthEnd = new Intl.DateTimeFormat('en-US', {
    month: 'short',
    timeZone: 'UTC',
  })
    .format(end)
    .toUpperCase();
  const d1 = start.getUTCDate();
  const d2 = end.getUTCDate();
  return monthStart === monthEnd
    ? `${monthStart} ${d1}–${d2}`
    : `${monthStart} ${d1}–${monthEnd} ${d2}`;
}

const CIRCUIT_MAP_BY_EVENT_ID: Record<string, string> = {
  '2027-bahrain': '/images/circuits/bahrain-circuit-map.png',
  '2027-saudi-arabia': '/images/circuits/jeddah-circuit-map.png',
  '2027-australia': '/images/circuits/albert-park-circuit-map.png',
  '2027-japan': '/images/circuits/suzuka-circuit-map.png',
  '2027-china': '/images/circuits/shanghai-circuit-map.png',
  '2027-miami': '/images/circuits/miami-circuit-map.png',
  '2027-canada': '/images/circuits/montreal-circuit-map.png',
  '2027-monaco': '/images/circuits/monaco-circuit-map.png',
  '2027-portugal': '/images/circuits/algarve-circuit-map.svg',
  '2027-great-britain': '/images/circuits/silverstone-circuit-map.png',
  '2027-austria': '/images/circuits/austria-circuit-map.png',
  '2027-belgium': '/images/circuits/spa-circuit-map.png',
  '2027-hungary': '/images/circuits/hungaroring-circuit-map.png',
  '2027-italy': '/images/circuits/monza-circuit-map.png',
  '2027-spain': '/images/circuits/madrid-circuit-map.png',
  '2027-azerbaijan': '/images/circuits/baku-circuit-map.png',
  '2027-turkiye': '/images/circuits/istanbul-circuit-map.png',
  '2027-singapore': '/images/circuits/singapore-circuit-map.png',
  '2027-united-states': '/images/circuits/cota-circuit-map.png',
  '2027-mexico': '/images/circuits/mexico-circuit-map.png',
  '2027-brazil': '/images/circuits/interlagos-circuit-map.png',
  '2027-las-vegas': '/images/circuits/las-vegas-circuit-map.png',
  '2027-qatar': '/images/circuits/lusail-circuit-map.png',
  '2027-abu-dhabi': '/images/circuits/yas-marina-circuit-map.png',
};

function resolveCircuitImage(event: BackendEvent): {
  imageUrl: string;
  imageAlt: string;
} {
  const mappedUrl = CIRCUIT_MAP_BY_EVENT_ID[event.event_id];
  if (mappedUrl) {
    return {
      imageUrl: mappedUrl,
      imageAlt: `${event.circuit ?? event.name} circuit layout map`,
    };
  }

  return {
    imageUrl: '/images/circuits/circuit-fallback.svg',
    imageAlt: `${event.circuit ?? event.name} circuit graphic`,
  };
}

function mapNextSession(
  payload: BackendNextSessionResponse | null,
): NextSession | null {
  if (!payload) return null;
  const { event, session } = payload;
  const isCountdownEligible =
    session.status === 'CONFIRMED' || session.status === 'RESCHEDULED';
  const startUtc = isCountdownEligible ? session.start_time_utc : null;

  let startTimeLabel = 'TIME TBA';
  let tftStartTimeLabel = 'TIME TBA';
  if (startUtc) {
    const weekday = formatInTimezone(startUtc, event.timezone, {
      weekday: 'short',
    }).toUpperCase();
    const monthDay = formatInTimezone(startUtc, event.timezone, {
      month: 'short',
      day: 'numeric',
    }).toUpperCase();
    const time24 = formatInTimezone(startUtc, event.timezone, {
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    });
    const tzAbbr = getTimezoneAbbr(startUtc, event.timezone);
    startTimeLabel = `${weekday}, ${monthDay} • ${time24} ${tzAbbr} (LOCAL)`;
    tftStartTimeLabel = `${weekday} ${monthDay} • ${time24}`;
  }

  return {
    grandPrixName: event.name,
    tftGrandPrixLabel: event.name.replace(/Grand Prix/i, 'GP').toUpperCase(),
    sessionType: SESSION_LABELS[session.type].toUpperCase(),
    circuitLocation: event.circuit
      ? `${event.circuit} • ${event.country}`
      : event.country,
    status: mapSessionStatus(session.status),
    statusLabel: session.status,
    startTimeLabel,
    tftStartTimeLabel,
    targetTimestamp: startUtc,
  };
}

function mapRaceWeekend(event: BackendEvent): RaceWeekend {
  const { imageUrl, imageAlt } = resolveCircuitImage(event);
  return {
    id: event.event_id,
    roundLabel: `ROUND ${String(event.round).padStart(2, '0')}`,
    countryDateLabel: `${event.country.toUpperCase()} • ${formatDateRange(
      event.weekend_start_date,
      event.weekend_end_date,
    )}`,
    grandPrixName: event.name,
    circuitName: event.circuit ?? `${event.country} (Circuit TBA)`,
    sessionCountLabel: `${event.sessions.length} SESSIONS`,
    isSprint: event.weekend_type === 'sprint',
    imageUrl,
    imageAlt,
  };
}

function mapSessionItem(
  session: BackendSession,
  timeZone: string,
): SessionItem {
  const status = mapSessionStatus(session.status);
  const hasTime =
    Boolean(session.start_time_utc) &&
    session.status !== 'TBA' &&
    session.status !== 'CANCELLED';

  return {
    id: session.session_id,
    name: SESSION_LABELS[session.type],
    dayLabel: hasTime
      ? formatInTimezone(session.start_time_utc!, timeZone, {
          weekday: 'short',
          month: 'short',
          day: 'numeric',
        })
      : 'TBA',
    timeLabel: hasTime
      ? formatInTimezone(session.start_time_utc!, timeZone, {
          hour: '2-digit',
          minute: '2-digit',
          hour12: false,
        })
      : '--:--',
    status,
    statusLabel: session.status,
    isPrimary: session.type === 'RACE',
  };
}

function mapWeekendSchedule(
  event: BackendEvent,
  format: WeekendFormat,
): WeekendSchedule {
  const formatTitle = format === 'sprint' ? 'Sprint Format' : 'Standard Format';
  const sampleSession = event.sessions.find((s) => s.start_time_utc);
  const tzAbbr = sampleSession?.start_time_utc
    ? getTimezoneAbbr(sampleSession.start_time_utc, event.timezone)
    : event.timezone;

  return {
    format,
    grandPrixTitle: `${event.name} — ${formatTitle}`,
    timezoneLabel: `LOCAL TIME (${tzAbbr})`,
    sessions: event.sessions.map((s) => mapSessionItem(s, event.timezone)),
  };
}

function selectUpcomingEvents(
  events: BackendEvent[],
  now = new Date(),
): BackendEvent[] {
  const todayIso = now.toISOString().slice(0, 10);
  return events
    .filter((event) => {
      if (event.weekend_end_date && event.weekend_end_date >= todayIso) {
        return true;
      }
      return event.sessions.some(
        (s) => s.start_time_utc && Date.parse(s.start_time_utc) > now.getTime(),
      );
    })
    .sort((a, b) => a.round - b.round);
}

export const calendarService = {
  async fetchLiveCalendarPageData(
    signal?: AbortSignal,
  ): Promise<CalendarPageData> {
    const { seasons } = await apiGet<BackendSeasonsResponse>(
      '/api/v1/seasons',
      signal,
    );

    if (seasons.length === 0) {
      return {
        season: null,
        nextSession: null,
        upcomingWeekends: [],
        schedules: {},
        schedulesByEventId: {},
        device: mockCalendarData.device,
        howItWorks: mockCalendarData.howItWorks,
      };
    }

    const activeSeason = seasons[0];
    const [calendar, nextSessionResult] = await Promise.all([
      apiGet<BackendCalendar>(`/api/v1/seasons/${activeSeason}`, signal),
      apiGet<BackendNextSessionResponse>(
        `/api/v1/seasons/${activeSeason}/next-session`,
        signal,
      ).catch((err) => {
        if (
          err instanceof ApiError &&
          err.status === 404 &&
          err.code === 'NO_UPCOMING_CONFIRMED_SESSION'
        ) {
          return null;
        }
        throw err;
      }),
    ]);

    const upcomingEvents = selectUpcomingEvents(calendar.events);
    const pool = upcomingEvents.length > 0 ? upcomingEvents : calendar.events;

    const standardEvent = pool.find((e) => e.weekend_type === 'standard');
    const sprintEvent = pool.find((e) => e.weekend_type === 'sprint');

    const schedules: Partial<Record<WeekendFormat, WeekendSchedule>> = {};
    if (standardEvent) {
      schedules.standard = mapWeekendSchedule(standardEvent, 'standard');
    }
    if (sprintEvent) {
      schedules.sprint = mapWeekendSchedule(sprintEvent, 'sprint');
    }

    const schedulesByEventId: Record<string, WeekendSchedule> = {};
    for (const event of calendar.events) {
      const format: WeekendFormat =
        event.weekend_type === 'sprint' ? 'sprint' : 'standard';
      schedulesByEventId[event.event_id] = mapWeekendSchedule(event, format);
    }

    return {
      season: calendar.season,
      nextSession: mapNextSession(nextSessionResult),
      upcomingWeekends: upcomingEvents.map(mapRaceWeekend),
      schedules,
      schedulesByEventId,
      device: mockCalendarData.device,
      howItWorks: mockCalendarData.howItWorks,
    };
  },
};
