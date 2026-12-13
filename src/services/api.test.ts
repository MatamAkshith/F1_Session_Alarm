import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { ApiError, DEFAULT_TIMEOUT_MS, apiGet } from './api.ts';

test('DEFAULT_TIMEOUT_MS is 65 seconds for Render cold starts', () => {
  assert.equal(DEFAULT_TIMEOUT_MS, 65_000);
});

test('apiGet parses normal 200 JSON responses', async () => {
  const originalFetch = globalThis.fetch;
  globalThis.fetch = (async () =>
    new Response(JSON.stringify({ seasons: [2027] }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    })) as typeof fetch;

  try {
    const data = await apiGet<{ seasons: number[] }>('/api/v1/seasons');
    assert.deepEqual(data, { seasons: [2027] });
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test('apiGet succeeds on slow responses within timeout', async () => {
  const originalFetch = globalThis.fetch;
  globalThis.fetch = (async (_input, init) => {
    await new Promise<void>((resolve, reject) => {
      const id = setTimeout(resolve, 25);
      init?.signal?.addEventListener('abort', () => {
        clearTimeout(id);
        reject(new DOMException('Aborted', 'AbortError'));
      });
    });
    return new Response(JSON.stringify({ ok: true }), { status: 200 });
  }) as typeof fetch;

  try {
    const data = await apiGet<{ ok: boolean }>('/health', undefined, 200);
    assert.deepEqual(data, { ok: true });
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test('apiGet throws ApiError 408 REQUEST_TIMEOUT when request exceeds timeout', async () => {
  const originalFetch = globalThis.fetch;
  globalThis.fetch = (async (_input, init) => {
    await new Promise<void>((_resolve, reject) => {
      init?.signal?.addEventListener('abort', () => {
        reject(new DOMException('Aborted', 'AbortError'));
      });
    });
    return new Response('{}', { status: 200 });
  }) as typeof fetch;

  try {
    await assert.rejects(
      () => apiGet('/api/v1/seasons', undefined, 20),
      (err: unknown) =>
        err instanceof ApiError &&
        err.status === 408 &&
        err.code === 'REQUEST_TIMEOUT',
    );
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test('apiGet throws ApiError 0 NETWORK_ERROR on network failure', async () => {
  const originalFetch = globalThis.fetch;
  globalThis.fetch = (async () => {
    throw new TypeError('Failed to fetch');
  }) as typeof fetch;

  try {
    await assert.rejects(
      () => apiGet('/api/v1/seasons'),
      (err: unknown) =>
        err instanceof ApiError &&
        err.status === 0 &&
        err.code === 'NETWORK_ERROR',
    );
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test('apiGet preserves backend JSON error code and message', async () => {
  const originalFetch = globalThis.fetch;
  globalThis.fetch = (async () =>
    new Response(
      JSON.stringify({
        detail: {
          code: 'STORAGE_UNAVAILABLE',
          message: 'MongoDB is unavailable.',
        },
      }),
      { status: 503, headers: { 'Content-Type': 'application/json' } },
    )) as typeof fetch;

  try {
    await assert.rejects(
      () => apiGet('/api/v1/seasons'),
      (err: unknown) =>
        err instanceof ApiError &&
        err.status === 503 &&
        err.code === 'STORAGE_UNAVAILABLE' &&
        err.message === 'MongoDB is unavailable.',
    );
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test('apiGet propagates external AbortError without converting to timeout', async () => {
  const originalFetch = globalThis.fetch;
  const external = new AbortController();
  globalThis.fetch = (async (_input, init) => {
    await new Promise<void>((_resolve, reject) => {
      init?.signal?.addEventListener('abort', () => {
        reject(new DOMException('Aborted', 'AbortError'));
      });
    });
    return new Response('{}', { status: 200 });
  }) as typeof fetch;

  try {
    setTimeout(() => external.abort(), 10);
    await assert.rejects(
      () => apiGet('/api/v1/seasons', external.signal, 5000),
      (err: unknown) => err instanceof DOMException && err.name === 'AbortError',
    );
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test('App.tsx wires 4s cold-start notice and clears it cleanly', () => {
  const appSource = readFileSync(
    new URL('../App.tsx', import.meta.url),
    'utf8',
  );
  assert.equal(appSource.includes('COLD_START_NOTICE_DELAY_MS = 4_000'), true);
  assert.equal(appSource.includes('isColdStartSlow'), true);
  assert.equal(appSource.includes('clearTimeout(slowTimerId)'), true);
});
