# testsoulja.github.io

Personal site: a resume and a portfolio. Static GitHub Pages — no build step,
no framework, no package manager.

**Live:** https://testsoulja.github.io/ (EN) · https://testsoulja.github.io/ru/ (RU)

## What is where

| Path | Contents |
| --- | --- |
| `index.html` | home page: resume, AI-work teaser, short portfolio, contacts |
| `ru/` | Russian mirror of the home page and the portfolio pages |
| `portfolio/` | project pages: `AIWork/` (case book), `PersonalProjects/`, `SocialCasino/`, `TelegramBots/` |
| `static/css/style.css` | one stylesheet for both languages: neutral graphite palette, warm orange accent, system fonts, no external font requests |
| `static/img/` | icons, project screenshots; `aiwork/` holds the case-book covers (1200×750) |
| `static/pdf/` | resume PDFs, EN and RU |
| `static/js/`, `static/assets/` | site scripts and vendored icons/fonts |
| `_notes/` | notes for the next session: content rules, how the numbers are counted, deploy steps |
| `.gitignore` | what must never be published: the agent file and template leftovers |

`_notes/` is not published: GitHub Pages runs Jekyll, and Jekyll ignores directories
whose name starts with `_` (checked 27.11.2026: `/_notes/portfolio-aiwork.md` gives 404).
`AGENTS.md` stays on disk but is ignored by Git — it is a working file, not a page;
until 27.11.2026 it was served at `/AGENTS.md` with 200. `/form` and `/data/` were
template leftovers no page linked to; they are untracked for the same reason.

## Local preview

```powershell
cd C:\VS\TestSoulja.github.io
python -m http.server 8777 --bind 127.0.0.1
# http://127.0.0.1:8777/
```

Serve from the repository root: all links are absolute (`/static/…`), so a server
started inside a subdirectory gives 404s for styles and images.

Check before pushing: the console is clean, every `<img>` has `naturalWidth > 0`,
there is no horizontal scroll at 390 / 768 / 1024 / 1440 px.

## Deploy

Commit to `main` and push. GitHub Pages publishes from the branch root in one to two
minutes; then the live pages are worth a look:

- https://testsoulja.github.io/
- https://testsoulja.github.io/portfolio/AIWork/
- https://testsoulja.github.io/ru/portfolio/AIWork/

There is no staging copy: what is pushed is what is live.

## Rules that are easy to break

- **The public site has 10 HTML pages:** two home pages (`/` and `/ru/`) and eight
  portfolio/case-book pages in EN and RU.
- **EN and RU are mirrors.** A change in one language is repeated in the other, translated,
  not copied.
- **The stylesheet is cached by version.** `style.css?v=9` in the `<link>`: after editing
  the CSS, raise the number on every page that uses it, or browsers keep the old file.
  `main.js?v=4` is loaded by both home pages only.
- **The home page is a normal scrolling document.** Navigation uses native `#header`,
  `#resume`, `#portfolio`, `#contact` anchors; sections are not overlays and are all visible.
  The EN↔RU switcher keeps the current hash and proportional scroll position through
  `sessionStorage`. Mobile navigation and the lightbox stay in `main.js`.
- **Numbers come from commands, not from memory.** The AI-work case book states counts of
  projects, releases and tests; `_notes/portfolio-aiwork.md` records the exact queries
  behind them and what to update when a number changes. Days worked, prompt counts,
  tokens and API cost are deliberately not published.
- **Nothing personal in public files.** No real records, passwords, addresses or diary
  entries on screenshots: sample data only.

## The AI-work case book

`/portfolio/AIWork/` — eleven projects in two parts: nine own projects, each with the task, what was built,
the stack, a check and a live link, plus two anonymized client tasks (mail authentication and a
WordPress canonical and speed fix) with no client names, domains or contacts. The home-page teaser is split
into two links — own projects to `#cases`, client work to `#clients` — and the case-book nav and metrics
show nine own projects and two client tasks separately. Case covers are real screenshots of the running
apps, mounted on the app's own palette; the data on them is synthetic, and the two client cases use drawn
covers instead. The newest own case is Psybase, a knowledge base on mental disorders.

Numbers currently on the page: 9 own projects, 2 client tasks (11 total), 168 tagged releases,
1,310 automated tests, 208 E2E scenarios. Releases, tests and E2E come from the nine own projects;
the two client cases add to the project count only.
