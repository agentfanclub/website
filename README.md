# Agent Fan Club Website

The landing page for the agent fan club.

## Development

```sh
pnpm install
pnpm dev
```

Set `DISCORD_BOT_TOKEN` and `DISCORD_GUILD_ID` to pull live Discord data at build time; without them the build uses a fallback.

## Deployment

The site is a static Astro build served by an assets-only [Cloudflare Worker](https://developers.cloudflare.com/workers/static-assets/) (`agentfanclub-website`), deployed with the [`cf` CLI](https://developers.cloudflare.com/cf/) (currently a release candidate). Worker settings live in `cloudflare.config.ts`.

GitHub Actions (`.github/workflows/deploy.yaml`):

- **Push to `main`**: `pnpm run build`, then `cf deploy dist` to production.
- **Pull requests** (same-repo only): `cf previews deploy dist --preview-name pr-<number>`; the preview URL is posted as a PR comment and updated on each push. Fork PRs only build and run `cf deploy dist --dry-run`.
- **PR closed**: `cf previews delete pr-<number> --worker agentfanclub-website --force`.

Required repo settings: secrets `CLOUDFLARE_API_TOKEN` (Workers Scripts: Edit), `CLOUDFLARE_ACCOUNT_ID`, `DISCORD_BOT_TOKEN`; variable `DISCORD_GUILD_ID`.

Manual deploy:

```sh
pnpm run build
pnpm exec cf deploy dist --dry-run   # validate, no credentials needed
pnpm exec cf deploy dist             # needs CLOUDFLARE_API_TOKEN + CLOUDFLARE_ACCOUNT_ID (or `cf login`)
```
