# AI Work — заметки для следующей сессии

Файл для агента (и для себя): что это за страница, где что лежит и как её дополнять,
чтобы через два месяца не собирать контекст заново. Папка `_notes/` не публикуется
на GitHub Pages (Jekyll игнорирует каталоги с `_`).

## Что это

- EN: `/portfolio/AIWork/`
- RU: `/ru/portfolio/AIWork/`
- Панель-тизер со ссылкой на кейс-бук в секции «Портфолио» на главной: `index.html`, `ru/index.html`.

На странице: hero + «Case book» (оглавление), 6 компетенций, 9 кейсов
(широкая карточка + 6 обычных + две широкие: Psybase и MediaWorkers), блок «Остальное портфолио»,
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
`#case-kat`, `#case-kluchiki`, `#case-opora`, `#case-psybase`, `#case-media`.

## Как добавить кейс

1. Собери факты: `git log`, `git tag`, прогон тестов, живой URL. Ничего не выдумывать.
2. Обложка: снимок живой страницы, кроп 16:10 → 1200×750 JPG (~60–80 КБ).
   Для CLI/инфраструктуры можно собрать дизайн-обложку (как `mediaworkers.jpg`).
3. EN: вставить карточку в `#cases` перед блоком `.aiwork-grid--2` (или внутрь него).
4. RU: то же самое в `ru/portfolio/AIWork/index.html`, тексты перевести, не копировать английский.
5. Добавить строку в `<nav class="aiwork-index">` (EN + RU), перенумеровать.
6. Обновить счётчики: `<li><b>9</b><span>projects</span></li>`, заголовок
   «Nine projects» / «Девять проектов», `meta description`, `og:description`, тизер на главной.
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

Правило: каждая цифра в полосе `.aiwork-metrics` воспроизводится командой ниже.
Если цифра изменилась — менять её в полосе, в футере карточки, в тезисе на главной
и в `<title>`/`meta`/`og:description`.

**Решение владельца 27.11.2026: дни работы, число запросов, токены, чтения кэша
и стоимость API не публикуются.** Это личная статистика расхода, а не итог работы.
Страница и эти заметки очищены: цифр больше нет ни в одном файле репозитория,
считать их заново не нужно. В полосе остались проекты, релизы, тесты и E2E.

- **168 релизов** (сверено 04.12.2026) — сумма тегов `v*` по пяти репозиториям:
  105 (`board-games-online`) + 2 (`auth`) + 19 (`visual-lab-staging`) + 12 (`kluchi-staging`) +
  30 (`prl-helper-staging`). У сайта, Psybase, MediaWorkers и бота тегов нет, в сумму они не входят.
- **1 310 автотестов** (сверено 04.12.2026) — 770 (`board-games-online`, прогон `node --test`,
  TAP-репортер) + 68 (`auth`, прогон) + 218 (`kluchi-staging 0.11.0`, прогон `node --test tests/`) +
  9 (`MediaWorkers`, объявления `def test_`: pytest в окружении не стоит) +
  201 (`prl-helper-staging 0.15.0`, прогон `npm test`) + 44 (`psybase-staging`, `npm run check`).
  Браузерные прогоны (`208` E2E у платформы) в эту сумму не входят.
- **208 E2E** — `npx playwright test --list -c e2e/playwright.config.js` в `board-games-online`
  («Total: 208 tests in 33 files»).
- Числа на странице — сумма карточек, а не отдельная оценка: если тесты одного проекта
  пересчитаны, меняется и полоса. Полоса сходится с футерами карточек.
- Количество коммитов по просьбе владельца не публикуется. Не возвращать.

Русские числа в полосе пишутся с неразрывным пробелом между разрядами
(«1 310»), английские — с запятой («1,310»): иначе «1310» читается как одно слово.

## Решения, которые не надо отменять

- Кейс Unreal / Summer Engine убран по просьбе владельца (мало веса).
- Три старых проекта (Personal Projects, Social Casino, Telegram Bots) живут в блоке
  «Остальное портфолио» на странице кейс-бука. Плиток этих проектов на главной больше нет —
  не возвращать, секция «Портфолио» на главной короткая by design.
- Приватные репозитории — без ссылок на код, «demo on request». Секреты, токены,
  личные данные из логов и скриншотов не публиковать.
- Честная рамка: владелец ставит задачи, принимает архитектуру и ревьюит; AI — исполнение.
- Тон — отчёт, а не реклама. Владелец попросил убрать пафос (коммит `e5d75ad`): не писать
  «real projects», «copilot», «доказывает», «демонстрирует», «исполнительный слой», «напарник»,
  «цикл, который держит скорость». Заголовки простые: «Nine projects», «What I did in these projects»,
  «How the work went». В тексте — что сделано и чем проверено; если фраза звучит как презентация
  инвесторам, переписать как отчёт. Короткие команды — в кавычках («план», «коммит»),
  а не выдуманный синтаксис в `<code>`.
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
- У `style.css` в HTML стоит `?v=5`. После правок CSS поднять версию в обоих `index.html`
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
- `C:\VS\visual-lab-staging` — Visual Lab, Next.js 16.4.6 / React 19.3.0 / Tailwind 4.3.3,
  live: https://visual-lab.testersoulja.space/ (старый `testsoulja.github.io/visual-lab/` — 404)
- `C:\VS\kluchi-staging` — Kluchiki: источник в приватном репозитории, публикуется
  только артефакт; live: https://kluchiki.testersoulja.space/
- `C:\VS\prl-helper-staging` — «Опора»; live: https://testsoulja.github.io/prl-helper/
- `C:\VS\psybase-staging` — Psybase, сборка `dist/` выкладывается на GitHub Pages;
  live: https://testsoulja.github.io/psybase/
- сайт: `C:\VS\TestSoulja.github.io`

## Обложки новых кейсов

`psybase.jpg` — кроп живой страницы `https://testsoulja.github.io/psybase/` (блок «Что есть
в базе»: 11 тем, 610 карточек источников, 14 страниц сборки), 1200×750, ~81 КБ. Данные
на снимке — счётчики самой сборки, правок в кадре нет.

`kluchiki.jpg` и `opora.jpg` собраны не скриншотом страницы, а тремя настоящими
снимками экранов на фоне палитры приложения: снимки `app/img/*.png` (Kluchiki,
их делает `npm run shots` в проекте) и `site/img/*.png` («Опора»), три «телефона»
в 1200×750, центр приподнят. Данные на снимках синтетические: «Пример: почта»,
«Пример: банк», пароль `тест-пароль-для-снимка`. Ничего настоящего в кадр не попадает.

Обновить обложку: заменить исходные PNG в проекте, пересобрать снимки, затем
собрать картинку 1200×750 (headless Chrome, JPEG ~80 КБ). Проверить, что в кадре
нет новых подписей, которых нет на живой странице.
