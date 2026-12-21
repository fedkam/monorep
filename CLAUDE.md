# monorep

Монорепозиторий на pnpm workspaces: один git-репозиторий, один `pnpm-lock.yaml` в корне.

## Структура

- `apps/*` — приложения. Сейчас `apps/be` (NestJS). Фронтенд будет в `apps/fe`.
- `packages/*` — общий код и конфиги (контракты API, базовые tsconfig). Пока пусто.
- Корневого `tsconfig.json` нет и не нужно: у каждого пакета свой.
- Коллекции Postman: `apps/<app>/postman/`, Postman workspace привязан к папке приложения (Native Git, `apps/<app>/.postman/resources.yaml`). Окружение `local` без секретов.

## Правила

- Вложенных `.git` не создавать: весь код в одной истории.
- Зависимости ставить в конкретный пакет: `pnpm --filter <app> add <pkg>`. Локальные пакеты подключать через `workspace:*`, не через относительные пути `../`.
- Команды из корня: `pnpm build`, `pnpm lint`, `pnpm test`, `pnpm test:e2e` (по всем пакетам); для одного приложения `pnpm --filter <app> <script>`, для бэкенда короче `pnpm be <script>`.
- Конфиги инструментов (`.oxlintrc.json`, `.prettierrc`, `tsconfig*.json`, `vitest.config*.ts`, `.gitignore`) лежат в пакете и действуют для него.

## Правила приложений

У каждого приложения свои `CLAUDE.md`, `AGENTS.md` и `.claude/skills`. Claude Code грузит их не при старте из корня, а когда читает или редактирует файл в этом приложении.

- Перед любой задачей в `apps/<app>` прочитай инструментом Read `apps/<app>/AGENTS.md` и следуй ему: так загрузятся и `apps/<app>/CLAUDE.md`, и skills приложения. Чтение через Bash (`cat`) может их не загрузить.
- Для долгой работы только над одним приложением можно стартовать сессию прямо в `apps/<app>`: тогда его правила и skills доступны сразу.
