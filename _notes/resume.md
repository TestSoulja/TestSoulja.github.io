# Резюме — заметки для следующей сессии

Секция `#resume` на главной (EN `/`, RU `/ru/`) и два PDF в `static/pdf/`.
Папка `_notes/` не публикуется на GitHub Pages.

## Файлы

| Что | Где |
| --- | --- |
| Секция EN | `index.html`, `<section id="resume" class="about">` |
| Секция RU | `ru/index.html`, то же место |
| Стили | `static/css/style.css`: `.resume-*`, `.experience`, `.exp-points`, `.wrapper .when` |
| PDF EN | `static/pdf/SergeiEkker_en.pdf` |
| PDF RU | `static/pdf/SergeiEkker_ru.pdf` |
| Исходники PDF | `_notes/resume-src/resume-en.html`, `resume-ru.html`, `resume.css` |

## Структура секции

`about-me` (фото + краткое интро, 3 факта, кнопки PDF / кейсы / GitHub) →
`experience` (KamaGames, самостоятельные проекты) → `education` → `skills` → `interests`.

Опыт и образование используют один шаблон строки:

```html
<div class="wrapper">
  <div><svg class="icon"><use href="/static/img/icons.svg#bi-chevron-right"></use></svg> <b>Название</b> — должность</div>
  <div class="when">Город · 12.2021–05.2023</div>
</div>
```

`.wrapper` — две колонки на десктопе, одна на ≤767 px (`.when` уходит под строку).
Не возвращать инлайновый `style="text-align: right"` — на мобильных он ломает вёрстку.

## Правила контента

- Только проверяемые факты. Даты и роли: KamaGames 12.2021–05.2023 (из старого PDF),
  дальше — проекты с сайта, без выдуманных работодателей (решение владельца, ноябрь 2026).
- Цифры совпадают с кейс-буком: 14 игр, 770 тестов, 208 E2E; в кейс-буке 11 проектов
  (9 самостоятельных + 2 анонимных клиентских задачи).
- Тон — как в кейс-буке: что сделано и чем проверено, без «доказывает» и «напарник».
- EN и RU зеркальные: правка в одном языке повторяется в другом.
- Страница резюме ссылается на PDF своего языка: `SergeiEkker_en.pdf` / `SergeiEkker_ru.pdf`.

## Как пересобрать PDF

Источник — обычный HTML с печатным `resume.css` (`@page A4`). Рендер — headless Chrome:

```powershell
$chrome = "C:\Program Files\Google\Chrome\Application\chrome.exe"
$src = "C:\VS\TestSoulja.github.io\_notes\resume-src"
$out = "C:\VS\TestSoulja.github.io\static\pdf"
foreach ($l in @("en", "ru")) {
  & $chrome --headless=new --disable-gpu --no-first-run --no-pdf-header-footer `
    --user-data-dir="$env:TEMP\chrome-resume-$l" `
    --print-to-pdf="$out\SergeiEkker_$l.pdf" "file:///$($src.Replace('\','/'))/resume-$l.html"
}
```

Проверка после сборки: одна страница A4, текст извлекается, контакты и кириллица
не побились. Быстрый прогон: `python -c "import fitz; d=fitz.open('...'); print(d.page_count)"`.
PDF должен оставаться на одну страницу — при добавлении строк уменьшать кегль,
а не позволять перенос на вторую.

## Подводные камни

- Не переписывать `resume.css` через `Get-Content`/`Set-Content` в PowerShell 5.1:
  файл в UTF-8 без BOM, кириллица и `·` превращаются в мусор (`В·` → «B» в PDF).
  Править редактором с UTF-8.
- PDF-исходники лежат в `_notes/`, а не в `static/`, иначе они попадут на GitHub Pages.
- Кегль PDF — 10.2pt; при 11pt контент перестаёт влезать на одну страницу.
- Контакты в PDF: телефон `+7 915 101-64-99` и `testersoulja@gmail.com`. В шапке сайта
  телефона нет — там иконки Telegram, GitHub, VK и email (проверено по `index.html` 06.12.2026).
  Старый PDF от марта 2026 использовал другой адрес (`serzh.ekcker@yandex.ru`); не возвращать.
