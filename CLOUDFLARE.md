# Deploy to Cloudflare Workers

This is a static HTML, CSS, and JavaScript site with no build step. The Cloudflare
Worker serves the repository root as static assets, with internal project files
excluded by `.assetsignore`.

## Workers Builds

The existing `portfolio` Worker should use these build settings:

- **Root directory:** `/`
- **Build command:** None
- **Deploy command:** `npx wrangler deploy`
- **Production branch:** `main`

The `wrangler.jsonc` file configures Workers Static Assets. Do not use the Pages
build output setting for this Worker.

The source repository must not contain unresolved Git submodules. The
`portfolio` submodule entry that caused Cloudflare's clone step to fail has
been removed.

## Wrangler CLI

```sh
npx wrangler login
npx wrangler deploy
```
