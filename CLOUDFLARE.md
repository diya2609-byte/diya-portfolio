# Deploy to Cloudflare Pages

This is a static HTML, CSS, and JavaScript site. It has no build step; its
publish directory is the repository root, which contains `index.html`.

## Git integration

When importing the repository in Cloudflare Pages, use:

- **Framework preset:** None
- **Build command:** `exit 0`
- **Build output directory:** `.`
- **Root directory:** Leave at the repository root
- **Production branch:** Select the branch you want to publish

## Wrangler CLI

The included `wrangler.jsonc` sets the Pages output directory to the repository
root. Authenticate and create a Pages project named `portfolio` if you do not
already have one, then deploy:

```sh
npx wrangler login
npx wrangler pages project create portfolio
npx wrangler pages deploy .
```

If the project already exists, skip the create command. The project name used
by Wrangler must match the existing Pages project name.
