# monorep

Монорепозиторий на pnpm workspaces.

- `apps/be` — бэкенд на NestJS, см. [apps/be/README.md](apps/be/README.md).
- `packages/` — общий код (пока пусто).

```bash
pnpm install        # зависимости всех пакетов, один lockfile
pnpm be start:dev   # бэкенд в режиме разработки
pnpm test           # unit-тесты всех пакетов
pnpm test:e2e       # e2e-тесты всех пакетов
pnpm lint
pnpm build
```
