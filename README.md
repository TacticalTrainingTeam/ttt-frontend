# TTT-Frontend

Website of the Tactical Training Team (Angular, Optimus UI, Tailwind CSS).

## Development

```bash
pnpm install
pnpm start:local    # dev server, /api is proxied to localhost:8080
pnpm start:staging  # same with backend-staging.tacticalteam.de
pnpm start:prod     # same with backend.tacticalteam.de
pnpm build          # production build into dist/
pnpm test           # unit tests (Vitest)
pnpm lint           # ESLint
pnpm prettier       # formatting
pnpm generate:api   # API client from contracts/; start:*, build and test run it too
```

## Structure

```
src/app/
├── api/         generated API client, not committed
├── core/        services and HTTP interceptors
├── shared/      reusable components, directives, types, constants
└── components/  header, footer, sidebars and the pages under main/
```

More docs: [Backend integration](docs/backend-overview.md), [Security](docs/security.md)
