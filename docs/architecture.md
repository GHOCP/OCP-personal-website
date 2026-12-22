# Architecture

The [App Router](../src/app/) hosts a portfolio. The [root layout](../src/app/layout.tsx) loads global styles and wraps pages in [PageTransition](../src/components/PageTransition.tsx). The [home page](../src/app/page.tsx) links to four sections.

## Follow a request

1. A section's `page.tsx` calls `getArticles` in the [filesystem reader](../src/lib/reader.ts) on the server. Research renders items directly. The other sections pass metadata to their respective [client components](../src/components/) for category filtering.
2. Each listing item builds its own link. The section's `[slug]/page.tsx` awaits route parameters and calls `getArticle`.
3. The detail page renders the body with `MDXRemote` from `next-mdx-remote/rsc` and the [component registry](../src/components/mdx-components.tsx). See the [content model](content-model.md) and [image flow](image-management.md).

## Current route mismatches

Trace both the link and the reader argument when investigating navigation.

| Section | Item destination | Detail page reads |
| --- | --- | --- |
| [Research](../src/app/research/) | [ResearchItem](../src/components/ResearchItem.tsx) → `/research/<slug>` | research by default |
| [Photos](../src/app/photos/) | [PhotoItem](../src/components/PhotoItem.tsx) → `/photos/<slug>` | photos |
| [Design](../src/app/design/) | [DesignItem](../src/components/DesignItem.tsx) → `/designs/<slug>` | photos |
| [Writings](../src/app/writings/) | [WritingsItem](../src/components/WritingsItem.tsx) → `/research/<slug>` | photos |

The route directory is singular `design`. Missing article files can throw during reading. The detail pages have no explicit missing-article handling.

**Open question.** The Design and Writings folder names suggest matching detail routes and content folders. Their intended final behavior is unconfirmed.
