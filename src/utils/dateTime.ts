export const IST_TIMEZONE = 'Asia/Kolkata';

export const IST_TIMEZONE_LABEL = 'ALL TIMES IN IST (UTC+05:30)';

function toValidDate(utcTimestamp: string): Date | null {
  const ms = Date.parse(utcTimestamp);
  return Number.isFinite(ms) ? new Date(ms) : null;
}

/**
 * Formats a UTC ISO timestamp as 24-hour HH:MM in Indian Standard Time (Asia/Kolkata).
 */
export function formatISTTime(utcTimestamp: string): string {
  const date = toValidDate(utcTimestamp);
  if (!date) return '--:--';

  const parts = new Intl.DateTimeFormat('en-IN', {
    timeZone: IST_TIMEZONE,
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).formatToParts(date);

  const hourRaw = parts.find((p) => p.type === 'hour')?.value ?? '00';
  const minute = parts.find((p) => p.type === 'minute')?.value ?? '00';
  const hour = hourRaw === '24' ? '00' : hourRaw;

  return `${hour}:${minute}`;
}

/**
 * Formats a UTC ISO timestamp as "Fri, Mar 12" in Indian Standard Time (Asia/Kolkata).
 */
export function formatISTWeekdayAndDate(utcTimestamp: string): string {
  const date = toValidDate(utcTimestamp);
  if (!date) return 'TBA';

  return new Intl.DateTimeFormat('en-US', {
    timeZone: IST_TIMEZONE,
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  }).format(date);
}

/**
 * Formats a UTC ISO timestamp as "12 March" in Indian Standard Time (Asia/Kolkata).
 */
export function formatISTDate(utcTimestamp: string): string {
  const date = toValidDate(utcTimestamp);
  if (!date) return 'TBA';

  return new Intl.DateTimeFormat('en-IN', {
    timeZone: IST_TIMEZONE,
    day: 'numeric',
    month: 'long',
  }).format(date);
}

/**
 * Formats a UTC ISO timestamp as "FRI, MAR 12 • 21:30 IST" for the Hero countdown header.
 */
export function formatISTHeroDateTime(utcTimestamp: string): string {
  const date = toValidDate(utcTimestamp);
  if (!date) return 'TIME TBA';

  const weekday = new Intl.DateTimeFormat('en-US', {
    timeZone: IST_TIMEZONE,
    weekday: 'short',
  })
    .format(date)
    .toUpperCase();

  const monthDay = new Intl.DateTimeFormat('en-US', {
    timeZone: IST_TIMEZONE,
    month: 'short',
    day: 'numeric',
  })
    .format(date)
    .toUpperCase();

  const time = formatISTTime(utcTimestamp);
  return `${weekday}, ${monthDay} • ${time} IST`;
}

/**
 * Formats a UTC ISO timestamp as "FRI MAR 12 • 21:30 IST" for the compact TFT preview.
 */
export function formatISTTftDateTime(utcTimestamp: string): string {
  const date = toValidDate(utcTimestamp);
  if (!date) return 'TIME TBA';

  const weekday = new Intl.DateTimeFormat('en-US', {
    timeZone: IST_TIMEZONE,
    weekday: 'short',
  })
    .format(date)
    .toUpperCase();

  const monthDay = new Intl.DateTimeFormat('en-US', {
    timeZone: IST_TIMEZONE,
    month: 'short',
    day: 'numeric',
  })
    .format(date)
    .toUpperCase();

  const time = formatISTTime(utcTimestamp);
  return `${weekday} ${monthDay} • ${time} IST`;
}
