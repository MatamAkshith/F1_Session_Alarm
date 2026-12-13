# F1 Session Alarm — Backend API Contract

Documented from the actual Next.js backend implementation in `backend/` (`https://github.com/MatamAkshith/F1_Session_Alarm_Backend`, commit `34a7118`).

## 1. Backend Architecture

- **Framework:** Next.js `16.5.1` (App Router Route Handlers, `runtime = "nodejs"`)
- **Language:** TypeScript `5.9`
- **Validation:** Zod `4.6.7` (`backend/src/lib/schedule.ts`)
- **Database:** MongoDB Atlas (`mongodb` `7.10.0`, `seasons` collection)
- **Local Dev Port:** `3001` (`npm run dev` -> `next dev -p 3001`)
- **Middleware / CORS:** No `middleware.ts` and no `Access-Control-Allow-Origin` headers are currently configured.

## 2. Public Read Endpoints (No Auth Required)

| Method | Path | Purpose | Success Status | Error Codes |
| --- | --- | --- | --- | --- |
| `GET` | `/health` | Check MongoDB connectivity | `200` | `503` (`{ status: "unavailable" }`) |
| `GET` | `/api/v1/seasons` | List published season years (desc) | `200` | `503 STORAGE_UNAVAILABLE` |
| `GET` | `/api/v1/seasons/{year}` | Get full season `Calendar` | `200` / `304` | `422 INVALID_SEASON`, `404 SEASON_NOT_FOUND`, `503 STORAGE_UNAVAILABLE` |
| `GET` | `/api/v1/seasons/{year}/version` | Get season version & `last_updated` | `200` | `422 INVALID_SEASON`, `404 SEASON_NOT_FOUND`, `503 STORAGE_UNAVAILABLE` |
| `GET` | `/api/v1/seasons/{year}/next-session` | Get next future `CONFIRMED` or `RESCHEDULED` session + parent event | `200` | `422 INVALID_SEASON`, `404 SEASON_NOT_FOUND`, `404 NO_UPCOMING_CONFIRMED_SESSION`, `503 STORAGE_UNAVAILABLE` |
| `GET` | `/api/v1/seasons/{year}/device-snapshot` | Get ESP32/device snapshot (`next_session`, `upcoming_sessions`, `alarm_config`, `server_time_utc`) | `200` / `304` | `422 INVALID_SEASON`, `404 SEASON_NOT_FOUND`, `503 STORAGE_UNAVAILABLE` |
| `GET` | `/api/v1/events/{eventId}` | Get single event by `event_id` (`YYYY-slug`) | `200` | `404 EVENT_NOT_FOUND`, `503 STORAGE_UNAVAILABLE` |
| `GET` | `/api/v1/sessions/{sessionId}` | Get single session + parent event by `session_id` | `200` | `404 SESSION_NOT_FOUND`, `503 STORAGE_UNAVAILABLE` |

> Admin routes (`/api/admin/session`, `/api/v1/admin/**`) require `Authorization: Bearer <ADMIN_API_TOKEN>` and are **not** used by the public frontend.

## 3. Data Models

### `Calendar` (`GET /api/v1/seasons/{year}`)
```json
{
  "season": 2026,
  "version": 1,
  "last_updated": "2026-03-01T00:00:00Z",
  "source": "formula1.com",
  "verification_status": "OFFICIAL",
  "events": []
}
```
- `verification_status`: `"OFFICIAL" | "THIRD_PARTY" | "MANUALLY_VERIFIED" | "SYNTHETIC"`

### `Event`
```json
{
  "event_id": "2026-australia",
  "round": 1,
  "name": "Australian Grand Prix",
  "country": "Australia",
  "circuit": "Albert Park Circuit",
  "weekend_type": "standard",
  "weekend_start_date": "2026-03-13",
  "weekend_end_date": "2026-03-15",
  "timezone": "Australia/Melbourne",
  "sessions": []
}
```
- `circuit`: `string | null`
- `weekend_type`: `"standard" | "sprint" | "TBA"`
- `weekend_start_date`, `weekend_end_date`: `YYYY-MM-DD | null`

### `Session`
```json
{
  "session_id": "2026-australia-race",
  "type": "RACE",
  "start_time_utc": "2026-03-15T04:00:00Z",
  "status": "CONFIRMED"
}
```
- `type`: `"PRACTICE_1" | "PRACTICE_2" | "PRACTICE_3" | "SPRINT_QUALIFYING" | "SPRINT" | "QUALIFYING" | "RACE"`
- `start_time_utc`: ISO 8601 UTC string or `null` (must be `null` when `status === "TBA"`, non-null when `CONFIRMED` / `RESCHEDULED` / `COMPLETED`)
- `status`: `"CONFIRMED" | "TBA" | "CANCELLED" | "RESCHEDULED" | "COMPLETED"`

### `NextSessionResponse` (`GET /api/v1/seasons/{year}/next-session`)
```json
{
  "season": 2026,
  "event": { "...Event" },
  "session": { "...Session" }
}
```

### `ApiError`
All `/api/v1/*` error responses use:
```json
{
  "detail": {
    "code": "SEASON_NOT_FOUND",
    "message": "Season is not published."
  }
}
```

## 4. CORS & Environment Configuration

- **Frontend (`VITE_API_BASE_URL`):**
  - Local dev with Vite proxy: leave `VITE_API_BASE_URL` empty (uses `/api/...` proxied to `http://localhost:3001` in `vite.config.ts`).
  - Direct/Vercel cross-origin: set `VITE_API_BASE_URL=https://<render-service>.onrender.com`.
- **CORS:** Implemented in `backend/middleware.ts` for `/health` and `/api/:path*`, reflecting `Access-Control-Allow-Origin` for configured `CORS_ALLOWED_ORIGINS` (plus `localhost` dev origins in non-production) and handling `OPTIONS` preflight requests.
- **Backend Environment Variables:** `MONGODB_URI`, `MONGODB_DATABASE` (defaults to `f1clock`), `ADMIN_API_TOKEN`, `ADMIN_EMAIL`, `CORS_ALLOWED_ORIGINS`.

## 5. Known Gaps / Ambiguities in Backend

1. **No CORS headers** on `/api/v1/*` or `/health` routes.
2. **Backend test failure:** `src/lib/schedule.test.ts` references `../data/2027.sample.json`, which is not present in the backend repository.
3. **No device-status endpoint:** The backend does not store physical desk unit connection/armed state (`alarmArmed`, `-15 MIN ALERT` UI copy); `device-snapshot` provides `alarm_config.pre_alert_seconds` and `next_session`.
