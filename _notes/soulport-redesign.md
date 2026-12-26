# SOULPORT redesign

Approved direction: abstract dark green wave background, lime accents, no interior or computer imagery. Preserve original EN/RU content, URLs, PDF, analytics and anchors. Restore home content from b379d35dff2a1c9650fbe1b2a1826b4ddde997a7.

## Stages
1. Audit current tree and historical home pages (done).
2. Restore both home pages, add scoped CSS, abstract SVG wave, five section shortcuts and responsive navigation.
3. Apply shared theme to eight portfolio pages without changing case content; keep images and links.
4. Refine AI Work gallery, resume details, legacy project layouts and native navigation. Optional graph only with verified relationships.
5. Test 390/768/1024/1440 widths, keyboard, reduced motion, links, images, console, language parity and Pages deployment.

## Motion
Entry 450ms, hover 200ms, native smooth anchors, cross-document view transitions 300ms where supported, wave 30s. Reduced motion disables animation. No JS dependency for navigation.

## Acceptance
No invented metrics, no removed content, no broken URLs. Compare original resume/portfolio/footer markup, check both languages, verify commit and live deployment. Keep experimental /soulport/ separate until migration is verified.

## Implementation checkpoint
All ten EN/RU pages migrated to soulport.css?v=4. Static audit at 99fd5caf769114c86558ca7def21f382ccb0014b: no missing local file references, same-page anchors or duplicate IDs. Browser QA remains open: runtime DNS cannot resolve GitHub Pages; deployment run 52017594189 was pending when checked. Do not mark visual acceptance complete until browser checks at target widths pass.
