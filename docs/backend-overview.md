# Backend integration

All requests go through `ApiService` (`src/app/core/services/api.service.ts`). The base URL is `environment.apiBaseUrl` (`/api/v1`); the dev server proxies it to `localhost:8080` via `proxy.conf.json`.

Pages are prerendered at build time. `ApiService` does not call the API on the server, so prerendered pages show loading or placeholder states and the browser loads live data.

## Endpoints

| Service        | Endpoint                      | Response                                                      |
| -------------- | ----------------------------- | ------------------------------------------------------------- |
| MemberService  | `GET /members`                | `MemberResponse`                                              |
| MemberService  | `GET /members/stats`          | `MemberStatsResponse` (`totalMembers` for Home and Mitmachen) |
| EventsService  | `GET /events/upcoming?limit=` | `{ events: SlotbotEvent[] }`                                  |
| MedienService  | `GET /twitch/streams`         | `TwitchStream[]`                                              |
| DiscordService | Discord widget API (external) | `DiscordWidgetData`                                           |

Types live in `src/app/shared/types/`.

## Error handling

Events, Twitch and Discord fall back to an empty state on errors. The member count on Home and Mitmachen shows `–` while it loads or when the backend is unreachable. `MemberService.getAllMembers()` propagates errors, and the Aufstellung page shows its error state with a retry button.

## Status

The Aufstellung page, the member count on Home and Mitmachen and the events sidebar read live data from the backend; there is no dummy data. The livestreams stay commented out until the Twitch API exists.
