<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# Проект

Портфолио-сайт с блогом. Next.js App Router + React + TypeScript + Tailwind CSS.

## Команды

```bash
npm run dev      # разработка
npm run build    # прод-сборка
npm run start    # прод-сервер
npm run lint     # eslint
```

Известные грабли: кэш Turbopack в `.next` иногда переживает правки `app/globals.css` (стили на диске есть, а сервер отдаёт старый бандл). Лечение: остановить dev-сервер, удалить папку `.next`, запустить заново.

## Структура файлов (держим иерархию собранной, не разбрасываем куски)

```
app/[locale]/           маршруты (App Router) — только композиция, логика в components/lib
components/<страница>/  секции и компоненты конкретной страницы (components/home/, components/blog/)
components/layout/      каркас сайта: header, footer, nav
components/ui/          глобальные переиспользуемые компоненты (sectionHeading, brandIcons)
i18n/                   конфиг next-intl (routing, request, navigation)
messages/               словари переводов: en.json (основной), ru.json, ko.json
lib/                    данные и утилиты (content.ts; позже posts.ts для блога)
proxy.ts                локале-роутинг next-intl (в этой версии Next.js это бывший middleware.ts)
public/                 статика (изображения, favicon)
```

Все тексты интерфейса — только через словари `messages/` (ключи в `lib/content.ts` и компонентах), никаких захардкоженных строк. Новый текст добавляется сразу во все три языка.

Перед созданием нового файла — сначала определи его место в этой структуре, не клади в корень проекта или временную папку. Файлы одной фичи должны лежать рядом друг с другом: компоненты страницы — в её папке внутри `components/`, общие — в `ui/` или `layout/`.

## Style guide

- Компоненты: PascalCase-экспорт, один компонент — один файл, именованные экспорты
- Файлы компонентов: camelCase (`aboutSection.tsx`, не `about-section.tsx` и не `AboutSection.tsx`)
- Кастомные хуки: префикс `use`
- `any` — только с комментарием, почему без него нельзя

## Роадмап (реализуем поэтапно, в этом порядке)

1. ~~**Мультиязычность**~~ — сделано: `next-intl`, `app/[locale]/`, en/ru/ko, en без префикса в URL.
2. **Блог** — посты в MDX (`content/posts/*.mdx`), доступ через `lib/posts.ts`, страницы `app/[locale]/blog/` и `app/[locale]/blog/[slug]/`. Посты версионируются в git.
3. **Админка** — `app/admin` + auth + БД. Только когда git-процесс редактирования MDX станет реально тесен: для персонального блога правка MDX в редакторе часто достаточна, БД раньше времени не заводим.

## Качество кода

- Минимальная правильная архитектура: не добавлять абстракции/зависимости "про запас" (YAGNI), но и не резать углы костылями ради скорости
- Осознанное упрощение оформляется комментарием: что упрощено и когда апгрейдить
- После нетривиальной правки — прогнать `npm run lint` / `npm run build`, не полагаться на "должно работать"

## Git — источник истины

- `.env*` уже в `.gitignore` — никогда не коммитить секреты
- Коммитить логическими порциями с понятным сообщением, не копить недокоммиченные изменения
- Указывать конкретные пути в `git add`, не стейджить всё вслепую

## Red lines

1. Не коммитить `.env` файлы и секреты
2. Не отключать eslint-правила без комментария-обоснования
3. Не делать fetch данных внутри client components — через `lib/` или server components
4. Не хранить чувствительные данные в `localStorage`

