# Content model

The [reader](../src/lib/reader.ts) scans immediate `.mdx` files under each [content section](../src/content/). The filename without its extension becomes the slug, including spaces. Renaming a file changes its URL. There is no draft filter.

## Listing metadata

The reader uses `gray-matter`. Its TypeScript type describes the following fields without runtime schema validation.

| Field | Current use |
| --- | --- |
| `title`, `date` | Display strings. Detail reads normalize parsed dates while listings return the parsed value directly. |
| `number` | Optional descending order. Missing values sort first. Ties have no explicit secondary key. |
| `category` | Optional filter label. Only Photos currently supplies it. |
| `cover` | Optional [COS object key](image-management.md). |

## Article body

Compare [a photo article](../src/content/photos/guangxi.mdx) with [a research article](../src/content/research/mtp.mdx). Visible title and date props are independent of frontmatter. [MainTitle](../src/components/mdx/MainTitle.tsx) defaults its back link to `/research` when omitted.

The [registry](../src/components/mdx-components.tsx) lists available JSX names. Each [component implementation](../src/components/mdx/) defines its props. Research's [TOC](../src/components/TOC.tsx) observes rendered elements with `data-toc` and links to their IDs. The reader's `getSections` helper is separate.

**Open questions.** Copy-named files in Design and Writings may be placeholders. Their publication status, filename policy and intended categories are unconfirmed. See [route mismatches](architecture.md) before using them as templates.
