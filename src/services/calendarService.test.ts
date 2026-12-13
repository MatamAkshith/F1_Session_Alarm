import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import type { BackendCalendar } from '../types/f1.ts';

const SPRINT_SESSIONS = [
  'Practice 1',
  'Sprint Qualifying',
  'Sprint',
  'Qualifying',
  'Race',
];
const STANDARD_SESSIONS = [
  'Practice 1',
  'Practice 2',
  'Practice 3',
  'Qualifying',
  'Race',
];

test('all 24 rounds derive schedule format exclusively from backend weekend_type', async () => {
  const res = await fetch('http://localhost:3001/api/v1/seasons/2027');
  assert.equal(res.status, 200);
  const calendar = (await res.json()) as BackendCalendar;
  assert.equal(calendar.events.length, 24);

  let sprintCount = 0;
  let standardCount = 0;

  for (const event of calendar.events) {
    const derivedFormat =
      event.weekend_type === 'sprint' ? 'sprint' : 'standard';
    const sessionNames = event.sessions.map((s) => {
      switch (s.type) {
        case 'PRACTICE_1':
          return 'Practice 1';
        case 'PRACTICE_2':
          return 'Practice 2';
        case 'PRACTICE_3':
          return 'Practice 3';
        case 'SPRINT_QUALIFYING':
          return 'Sprint Qualifying';
        case 'SPRINT':
          return 'Sprint';
        case 'QUALIFYING':
          return 'Qualifying';
        case 'RACE':
          return 'Race';
      }
    });

    if (derivedFormat === 'sprint') {
      sprintCount++;
      assert.deepEqual(sessionNames, SPRINT_SESSIONS, event.event_id);
    } else {
      standardCount++;
      assert.deepEqual(sessionNames, STANDARD_SESSIONS, event.event_id);
    }
  }

  assert.equal(sprintCount, 10);
  assert.equal(standardCount, 14);

  // Explicit regressions: Bahrain (R01 Sprint), Saudi Arabia (R02 Standard), Brazil (R21 Sprint), Las Vegas (R22 Standard)
  const byId = Object.fromEntries(calendar.events.map((e) => [e.event_id, e]));
  assert.equal(byId['2027-bahrain'].weekend_type, 'sprint');
  assert.equal(
    byId['2027-bahrain'].sessions.find((s) => s.type === 'PRACTICE_1')?.status,
    'TBA',
  );
  assert.equal(
    byId['2027-bahrain'].sessions.find((s) => s.type === 'SPRINT_QUALIFYING')
      ?.status,
    'CONFIRMED',
  );
  assert.equal(byId['2027-saudi-arabia'].weekend_type, 'standard');
  assert.equal(byId['2027-brazil'].weekend_type, 'sprint');
  assert.equal(byId['2027-las-vegas'].weekend_type, 'standard');
});

test('SessionScheduleSection has no manual Standard/Sprint tab switcher', () => {
  const source = readFileSync(
    new URL('../components/SessionScheduleSection.tsx', import.meta.url),
    'utf8',
  );
  assert.equal(source.includes('role="tablist"'), false);
  assert.equal(source.includes('role="tab"'), false);
  assert.equal(source.includes('onSelectFormat'), false);
});
