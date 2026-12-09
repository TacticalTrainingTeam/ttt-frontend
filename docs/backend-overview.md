# Backend integration

Requests go through `ApiService` to `/api/v1`; the dev server proxies it to `localhost:8080` (`proxy.conf.json`). The API is only called in the browser, so prerendered pages show their loading state.

| Service        | Endpoint                      | Type                                      |
| -------------- | ----------------------------- | ----------------------------------------- |
| MemberService  | `GET /members`                | `MemberResponse`                          |
| MemberService  | `GET /members/stats`          | `MemberStatsResponse`                     |
| EventsService  | `GET /events/upcoming?limit=` | `{ events: SlotbotEvent[] }`              |
| MedienService  | `GET /twitch/streams`         | `TwitchStream[]` (not in the backend yet) |
| DiscordService | Discord widget API            | `DiscordWidgetData`                       |

Types are in `src/app/shared/types/`. On errors the Aufstellung page shows a retry button; everything else falls back to an empty state.
