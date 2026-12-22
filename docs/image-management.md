# Image management

[public/](../public/) contains local interface assets and fonts. Article covers and figures use Tencent COS object keys. A leading slash in an MDX image value can be part of a key.

## From content to browser

1. The [signing route](../src/app/api/cos-url/route.ts) builds an allowlist from all four sections. It reads frontmatter `cover` and scans raw MDX for single- or double-quoted `src` and `srcs` attributes. The [carousel](../src/components/mdx/FigureWithBgCarousel.tsx) and route split `srcs` on `&&&`. JSX expressions are outside this scanner's syntax.
2. [LightboxImage](../src/components/mdx/LightboxImage.tsx) uses the [client helper](../src/lib/cos.ts) to request an encoded key from `/api/cos-url`. [CosImage](../src/components/CosImage.tsx) requests the endpoint directly.
3. The route returns 400 for a missing key and 404 for an unlisted key. For an allowed key it generates a one-hour signed URL with a `no-store` response. The allowlist itself is cached in production memory.

## Troubleshooting

For an endpoint 404, compare the exact key with the source attribute and scanner. A signed URL alone does not establish that the object exists. For deployment-only failures, check [Next.js configuration](../next.config.ts) for the remote image hostname and MDX file tracing for the signing route.

**Unknowns.** The repository does not establish the upload workflow, live bucket permissions or deployment refresh procedure.
