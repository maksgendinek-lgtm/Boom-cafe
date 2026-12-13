# Boom Cafe Landing

Публичная ссылка на сайт: https://maksgendinek-lgtm.github.io/Boom-cafe/

## Деплой

- **Живой сайт собирается из ветки `main`**: каждый пуш в `main` запускает
  GitHub Actions (`.github/workflows/deploy.yml`): `npm ci` → `npm run build` →
  публикация на GitHub Pages. Локальные серверы и туннели не нужны.
- Ветка по умолчанию в настройках репозитория — `master`, это старая версия
  (без workflow деплоя). Пуш в `master` сайт **не** обновляет.
- Ветка `gh-pages` — остаток старой ручной публикации, GitHub Pages её не использует.

## Локальная разработка

```bash
npm ci
npm run dev      # http://localhost:5173/Boom-cafe/
npm run build    # сборка в dist/ (base: '/Boom-cafe/')
npm run preview
```

## Галерея

Миниатюры лежат в `src/assets/gallery/thumbs/` (`*-500.webp`, `*-900.webp`)
и коммитятся в репозиторий — без них сетка будет грузить полноразмерные фото.
После добавления новых фотографий в `src/assets/gallery/` выполните:

```bash
npm run thumbs
```

Затем закоммитить результат вместе с новыми фото.
