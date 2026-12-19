# Backend integration

Requests go through `ApiService` to `/api/v1`; the dev server proxies it to `localhost:8080` (`proxy.conf.json`). The API is only called in the browser, so prerendered pages show their loading state.

| Service        | Endpoint                      | Type                                                  |
| -------------- | ----------------------------- | ----------------------------------------------------- |
| MemberService  | `GET /users`                  | `ApiUser[]`, mapped to `Member`                       |
| EventsService  | `GET /events/upcoming?limit=` | `{ events: SlotbotEvent[] }` (not in the backend yet) |
| MedienService  | `GET /twitch/streams`         | `TwitchStream[]` (not in the backend yet)             |
| DiscordService | Discord widget API            | `DiscordWidgetData`                                   |

Types are in `src/app/shared/types/`. `MemberService` keeps members from Gast to Offizier and also derives the member count from that list; until the API carries a role code, it recognises the rank by its Authentik group name. On errors the Aufstellung page shows a retry button; everything else falls back to an empty state.
