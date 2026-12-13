import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import {
  IST_TIMEZONE,
  IST_TIMEZONE_LABEL,
  formatISTDate,
  formatISTHeroDateTime,
  formatISTTftDateTime,
  formatISTTime,
  formatISTWeekdayAndDate,
} from './dateTime.ts';

test('IST constants are explicit Asia/Kolkata', () => {
  assert.equal(IST_TIMEZONE, 'Asia/Kolkata');
  assert.equal(IST_TIMEZONE_LABEL, 'ALL TIMES IN IST (UTC+05:30)');
});

test('Test 1: Bahrain official 2027 sessions convert accurately to IST', () => {
  assert.equal(formatISTTime('2027-03-12T16:00:00Z'), '21:30');
  assert.equal(formatISTDate('2027-03-12T16:00:00Z'), '12 March');
  assert.equal(formatISTWeekdayAndDate('2027-03-12T16:00:00Z'), 'Fri, Mar 12');
  assert.equal(
    formatISTHeroDateTime('2027-03-12T16:00:00Z'),
    'FRI, MAR 12 • 21:30 IST',
  );
  assert.equal(
    formatISTTftDateTime('2027-03-12T16:00:00Z'),
    'FRI MAR 12 • 21:30 IST',
  );

  assert.equal(formatISTTime('2027-03-13T12:00:00Z'), '17:30');
  assert.equal(formatISTDate('2027-03-13T12:00:00Z'), '13 March');

  assert.equal(formatISTTime('2027-03-13T16:00:00Z'), '21:30');
  assert.equal(formatISTDate('2027-03-13T16:00:00Z'), '13 March');

  assert.equal(formatISTTime('2027-03-14T15:00:00Z'), '20:30');
  assert.equal(formatISTDate('2027-03-14T15:00:00Z'), '14 March');
});

test('Test 2: Date rollover into next calendar day in IST', () => {
  // Miami Race: Sun May 2 16:00 EDT = 20:00 UTC -> Mon May 3 01:30 IST
  assert.equal(formatISTTime('2027-05-02T20:00:00Z'), '01:30');
  assert.equal(formatISTWeekdayAndDate('2027-05-02T20:00:00Z'), 'Mon, May 3');
  assert.equal(
    formatISTHeroDateTime('2027-05-02T20:00:00Z'),
    'MON, MAY 3 • 01:30 IST',
  );

  // Midnight boundary in IST: 18:30 UTC -> 00:00 next day IST
  assert.equal(formatISTTime('2027-06-05T18:30:00Z'), '00:00');
  assert.equal(formatISTWeekdayAndDate('2027-06-05T18:30:00Z'), 'Sun, Jun 6');
});

test('Test 3: Australia, Japan, Great Britain, United States, and Las Vegas convert to IST', () => {
  // Australia Race: 05:00 UTC -> 10:30 IST
  assert.equal(formatISTTime('2027-04-04T05:00:00Z'), '10:30');
  assert.equal(formatISTWeekdayAndDate('2027-04-04T05:00:00Z'), 'Sun, Apr 4');

  // Japan Race: 06:00 UTC -> 11:30 IST
  assert.equal(formatISTTime('2027-04-11T06:00:00Z'), '11:30');
  assert.equal(formatISTWeekdayAndDate('2027-04-11T06:00:00Z'), 'Sun, Apr 11');

  // Great Britain Race: 14:00 UTC -> 19:30 IST
  assert.equal(formatISTTime('2027-07-04T14:00:00Z'), '19:30');
  assert.equal(formatISTWeekdayAndDate('2027-07-04T14:00:00Z'), 'Sun, Jul 4');

  // United States Race: 20:00 UTC -> Mon Oct 25 01:30 IST
  assert.equal(formatISTTime('2027-10-24T20:00:00Z'), '01:30');
  assert.equal(formatISTWeekdayAndDate('2027-10-24T20:00:00Z'), 'Mon, Oct 25');

  // Las Vegas Race: Sat Nov 20 20:00 PST = Sun Nov 21 04:00 UTC -> Sun Nov 21 09:30 IST
  assert.equal(formatISTTime('2027-11-21T04:00:00Z'), '09:30');
  assert.equal(formatISTWeekdayAndDate('2027-11-21T04:00:00Z'), 'Sun, Nov 21');
});

test('Test 4: TBA / invalid timestamps do not produce Invalid Date', () => {
  assert.equal(formatISTTime(''), '--:--');
  assert.equal(formatISTWeekdayAndDate('not-a-date'), 'TBA');
  assert.equal(formatISTDate(''), 'TBA');
  assert.equal(formatISTHeroDateTime(''), 'TIME TBA');
  assert.equal(formatISTTftDateTime(''), 'TIME TBA');
});

test('Test 5: Countdown calculates from raw UTC timestamp without manual IST offset math', () => {
  const countdownSource = readFileSync(
    new URL('../components/Countdown.tsx', import.meta.url),
    'utf8',
  );
  assert.equal(countdownSource.includes('Date.now()'), true);
  assert.equal(countdownSource.includes('Asia/Kolkata'), false);
  assert.equal(countdownSource.includes('19800'), false);
});
