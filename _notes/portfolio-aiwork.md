# AI Work — заметки для следующей сессии

Файл для агента (и для себя): что это за страница, где что лежит и как её дополнять,
чтобы через два месяца не собирать контекст заново. Папка `_notes/` не публикуется
на GitHub Pages (Jekyll игнорирует каталоги с `_`).

## Что это

- EN: `/portfolio/AIWork/`
- RU: `/ru/portfolio/AIWork/`
- Панель-тизер со ссылкой на кейс-бук в секции «Портфолио» на главной: `index.html`, `ru/index.html`.

На странице: hero + «Case book» (оглавление), 6 компетенций, 6 кейсов
(широкая карточка + 4 обычных + широкая MediaWorkers), блок «Остальное портфолио»,
процесс, «как читать страницу», футер.

## Файлы

| Что | Где |
| --- | --- |
| EN-страница | `portfolio/AIWork/index.html` |
| RU-страница | `ru/portfolio/AIWork/index.html` |
| Стили (все классы `.aiwork-*`) | `static/css/style.css`, блок в конце файла `/* ---------- AI-assisted engineering ---------- */` |
| Обложки | `static/img/aiwork/*.jpg` — 1200×750; `og.jpg` — 1200×630 |
| Тизер на главной | `index.html`, `ru/index.html` — `<a class="aiwork-teaser">` |
| Эти заметки | `_notes/portfolio-aiwork.md` |

## Структура страницы (якоря)

`#capabilities`, `#cases`, `#more`, `#process`, `#transparency`;
карточки: `#case-board-games`, `#case-auth`, `#case-site`, `#case-visual`,
`#case-kat`, `#case-media`.

## Как добавить кейс

1. Собери факты: `git log`, `git tag`, прогон тестов, живой URL. Ничего не выдумывать.
2. Обложка: снимок живой страницы, кроп 16:10 → 1200×750 JPG (~60–80 КБ).
   Для CLI/инфраструктуры можно собрать дизайн-обложку (как `mediaworkers.jpg`).
3. EN: вставить карточку в `#cases` перед блоком `.aiwork-grid--2` (или внутрь него).
4. RU: то же самое в `ru/portfolio/AIWork/index.html`, тексты перевести, не копировать английский.
5. Добавить строку в `<nav class="aiwork-index">` (EN + RU), перенумеровать.
6. Обновить счётчики: `<li><b>6</b><span>projects</span></li>`, заголовок
   «Six projects, one workflow», `meta description`, `og:description`, тизер на главной.
7. Проверить на 390 / 768 / 1024 / 1440 px.

Шаблон карточки:

```html
<article id="case-name" class="aiwork-case">
  <div class="aiwork-case-media">
    <img src="/static/img/aiwork/name.jpg" width="1200" height="750"
         alt="Что видно на картинке" loading="lazy" decoding="async">
  </div>
  <div class="aiwork-case-body">
    <p class="aiwork-case-kicker">СТЕК · ТИП</p>
    <h3>Название</h3>
    <p class="aiwork-case-lead">Одна фраза: что это и для кого.</p>
    <ul class="aiwork-points">
      <li>Факт с цифрой или механизмом.</li>
      <li>Факт.</li>
      <li>Факт.</li>
    </ul>
    <ul class="aiwork-chips"><li>Технология</li><li>Технология</li></ul>
    <div class="aiwork-case-foot">
      <span class="aiwork-result">метрика · метрика</span>
      <a class="aiwork-link" href="https://..." target="_blank" rel="noopener">Live ↗</a>
    </div>
  </div>
</article>
```

Особые варианты: `class="aiwork-case aiwork-case--featured"` — широкая первая карточка,
`class="aiwork-case aiwork-case--wide"` — широкая последняя, текст слева, обложка справа
(внутри `.aiwork-grid--2`, растягивается на всю строку).

## Откуда берутся цифры

- 18 дней, 1074 запроса, 37.6M / 5.8M токенов, $6.48 — локальная история OpenCode
  (сессии с 6 по 23 ноября 2026). Стоимость — нижняя оценка: часть запусков была на бесплатных моделях.
- 763 теста = 686 (`board-games-online`) + 68 (`auth`) + 9 (`MediaWorkers`).
- 192 E2E — `board-games-online` (Playwright).
- 68 релизов — количество тегов в `board-games-online` (`git tag | measure`).
- Количество коммитов по просьбе владельца не публикуется. Не возвращать.

Если цифра изменилась — меняй её в двух местах: полоса `.aiwork-metrics` и футер карточки,
плюс тизер на главной (`index.html` / `ru/index.html`).

## Решения, которые не надо отменять

- Кейс Unreal / Summer Engine убран по просьбе владельца (мало веса).
- Три старых проекта (Personal Projects, Social Casino, Telegram Bots) живут в блоке
  «Остальное портфолио» на странице кейс-бука. Плиток этих проектов на главной больше нет —
  не возвращать, секция «Портфолио» на главной короткая by design.
- Приватные репозитории — без ссылок на код, «demo on request». Секреты, токены,
  личные данные из логов и скриншотов не публиковать.
- Честная рамка: владелец ставит задачи, принимает архитектуру и ревьюит; AI — исполнение.
- Языки зеркальные: любое изменение в EN повторять в RU (и наоборот).

## Деплой

```powershell
cd C:\VS\TestSoulja.github.io
git status --short          # должно быть пусто перед началом
git add index.html ru/index.html portfolio/AIWork ru/portfolio/AIWork static/css/style.css static/img/aiwork
git commit -m "Add AI-assisted engineering case book"
git push origin main
```

GitHub Pages собирается 1–2 минуты. Потом проверить живые URL (должны отдавать 200):

- `https://testsoulja.github.io/portfolio/AIWork/`
- `https://testsoulja.github.io/ru/portfolio/AIWork/`
- `https://testsoulja.github.io/`

Не пушить, пока владелец не посмотрел превью.

## Проверка перед пушем

1. Локальный сервер из копии репозитория: `python -m http.server 8777 --bind 127.0.0.1`.
2. Консоль без ошибок, все `<img>` имеют `naturalWidth > 0`, нет горизонтального скролла.
3. Якоря карточек встают под фиксированный переключатель языка (`scroll-margin-top: 92px`).
4. Ссылки EN↔RU, «← Портфолио», «GitHub», живые проекты — 200.
5. Мобильные 390 и планшет 768: карточки в одну колонку, тизер не разъезжается.

## Подводные камни

- В `style.css` есть глобальное `section { position: absolute; opacity: 0 }` для главной.
  На странице кейсов это переопределено правилом `.aiwork-page section { position: static; opacity: 1 }`.
  Не удалять, иначе секции исчезнут.
- `body.page-post::before` ставит фон с питоном. Для кейс-бука переопределён
  `body.aiwork-page::before` (сетка + градиенты). Важна специфичность селектора с `body`.
- У `style.css` в HTML стоит `?v=3`. После правок CSS поднять версию в обоих `index.html`
  (и на страницах кейсов тоже), иначе браузер отдаст кэш.
- Обложки ленивые (`loading="lazy"`). При full-page скриншотах сначала прокрутить страницу,
  иначе картинки будут пустыми.
- `aiwork-case--featured` и `--wide` на ширине ≤1100/≤991/≤767 разворачиваются в колонку —
  проверять оба состояния.
- Секции на главной — оверлеи фиксированной высоты; короткая секция «Портфолио» показывает
  фоновую графику снизу, как «Контакты». Это нормально, не пытаться «заполнить» пустоту.

## Исходники фактов (пути могут переехать)

- `C:\VS\board-games-online` — 14 игр, тесты, теги, live: https://board-games-online.testersoulja.space/
- `C:\VS\auth` — сервис авторизации, live: https://auth.testersoulja.space/
- `C:\VS\kat-hair-bot` — Telegram-бот, демо по запросу
- `C:\VS\MediaWorkers` — Python-тулкит, https://github.com/TestSoulja/MediaWorkers
- `C:\VS\visual-lab` — live: https://testsoulja.github.io/visual-lab/
- сайт: `C:\VS\TestSoulja.github.io`
