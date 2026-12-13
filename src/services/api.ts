import type { BackendApiErrorBody } from '../types/f1';

export const DEFAULT_TIMEOUT_MS = 65_000;

export class ApiError extends Error {
  readonly status: number;
  readonly code: string;

  constructor(status: number, code: string, message: string) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.code = code;
  }
}

export function getApiBaseUrl(): string {
  const raw =
    typeof import.meta !== 'undefined' && import.meta.env
      ? import.meta.env.VITE_API_BASE_URL
      : undefined;
  if (typeof raw !== 'string') return '';
  return raw.trim().replace(/\/+$/, '');
}

export async function apiGet<T>(
  path: string,
  signal?: AbortSignal,
  timeoutMs: number = DEFAULT_TIMEOUT_MS,
): Promise<T> {
  const baseUrl = getApiBaseUrl();
  const url = `${baseUrl}${path}`;

  const controller = new AbortController();
  let timedOut = false;

  const onExternalAbort = () => controller.abort();
  if (signal) {
    if (signal.aborted) {
      controller.abort();
    } else {
      signal.addEventListener('abort', onExternalAbort, { once: true });
    }
  }

  const timeoutId = globalThis.setTimeout(() => {
    timedOut = true;
    controller.abort();
  }, timeoutMs);

  let response: Response;
  try {
    response = await fetch(url, {
      method: 'GET',
      headers: {
        Accept: 'application/json',
      },
      signal: controller.signal,
    });
  } catch (err) {
    if (timedOut) {
      throw new ApiError(
        408,
        'REQUEST_TIMEOUT',
        'Request timed out while contacting the F1 Session Alarm backend API.',
      );
    }
    if (err instanceof DOMException && err.name === 'AbortError') {
      throw err;
    }
    throw new ApiError(
      0,
      'NETWORK_ERROR',
      'Unable to reach the F1 Session Alarm backend API.',
    );
  } finally {
    globalThis.clearTimeout(timeoutId);
    signal?.removeEventListener('abort', onExternalAbort);
  }

  if (!response.ok) {
    let code = `HTTP_${response.status}`;
    let message =
      response.status >= 500
        ? 'Unable to reach the F1 Session Alarm backend API.'
        : `Request failed with status ${response.status}.`;
    try {
      const body = (await response.json()) as BackendApiErrorBody;
      if (body.detail?.code) code = body.detail.code;
      if (body.detail?.message) message = body.detail.message;
    } catch {
      // Non-JSON error body (e.g. Vite proxy 500 when backend is stopped)
    }
    throw new ApiError(response.status, code, message);
  }

  return (await response.json()) as T;
}
