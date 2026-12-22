# Design system

[globals.css](../src/app/globals.css) defines Tailwind breakpoints, section colors, typography, padding and grid geometry. Its opening comment differs from the active media queries. Use the declarations to determine current behavior.

## Layout

| Viewport width | Columns in `.grid-system` |
| --- | --- |
| Below 768px | 2 |
| 768–1023px | 6 |
| 1024–2559px | 8 |
| 2560px and up | 16 |

The grid uses 130px implicit rows with 30px row gaps and 24px column gaps. Row spans affect vertical space even when text wraps. [ResearchItem](../src/components/ResearchItem.tsx) illustrates how responsive spans occupy the full mobile grid and half of wider grids.

`.responsive-padding-1` consumes directional page variables. `.responsive-padding-2` scales from a clamped base unit. Check the wrapper used by the affected page before adjusting either.

## Visual references

- The [home page](../src/app/page.tsx) uses section-specific `--main-*` colors. Section backgrounds have separate `--background-*` tokens.
- The [layout](../src/app/layout.tsx) exposes Geist variables. Global font classes also reference [local fonts](../public/fonts/). Individual components set responsive sizes and line heights.
- [Article components](../src/components/mdx/) place figures and text within the shared grid.

**Unconfirmed.** The CSS describes the current layout. Approved visual baselines and the intended choice between padding helpers for new pages are undocumented.
