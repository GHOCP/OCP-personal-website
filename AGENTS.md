<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

## Portfolio project

Work from the directory containing this file and [package.json](package.json).
Read the guide relevant to the task, then check the linked implementation before editing.

| Task | Guide |
| --- | --- |
| Routes, section behavior, server and client boundaries | [Architecture](docs/architecture.md) |
| Layout, typography, responsive changes | [Design system](docs/design-system.md) |
| Articles, metadata, MDX components | [Content model](docs/content-model.md) |
| Image keys, rendering, Tencent COS | [Image management](docs/image-management.md) |
| Setup, scripts, verification | [Development](docs/development.md) |

## Working rules

- Treat the guides as descriptions of current behavior. Check known mismatches before copying a section.
- Keep signing credentials server-side and out of documentation, logs and examples.
- Verify the affected behavior and report any checks you could not run.
- When changing a documented convention, update its owning guide.
