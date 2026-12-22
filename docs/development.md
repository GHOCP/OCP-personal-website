# Development

Run commands from the directory containing [package.json](../package.json). The [content reader](../src/lib/reader.ts) resolves paths from the working directory. The app entry point is [src/app/page.tsx](../src/app/page.tsx).

## Tools and scripts

Examples use the pnpm version declared in the manifest. [pnpm-lock.yaml](../pnpm-lock.yaml) records resolved versions. [package-lock.json](../package-lock.json) is also tracked.

| Command | Purpose |
| --- | --- |
| `pnpm install --frozen-lockfile` | Install dependencies without updating the pnpm lockfile |
| `pnpm dev` | Start local development |
| `pnpm lint` | Run [ESLint](../eslint.config.mjs) |
| `pnpm exec tsc --noEmit --incremental false` | Optional direct [TypeScript](../tsconfig.json) check without incremental output |
| `pnpm build` | Produce a production build |
| `pnpm start` | Serve an existing production build |

## Suggested verification by change

- **Documentation** — check relative links and review the diff.
- **Application code** — run lint and type checks. Include a build for changes affecting rendering, dependencies or deployment.
- **Routes or content** — follow a listing link, verify the article matches its section, then check the back link and any category filter.
- **Layout** — compare mobile and wide screens and both sides of affected [grid breakpoints](design-system.md). Check wrapping, overflow and navigation.
- **Images** — check an existing cover and article figure through the [image flow](image-management.md) in a configured environment.

There is no dedicated test script in the manifest.

**Assumption and unknowns.** The examples follow the declared package manager. Exclusive pnpm use, the deployment runtime and a required Node.js version are unconfirmed.
