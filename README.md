# Dukat

Compare Polish savings and investment options: OKI, IKE, IKZE, bank deposits and savings accounts. A calculator shows how much your money could grow in each, after tax.

## Layout

- `apps/web`: SvelteKit app, and the Alchemy stack that deploys it to Cloudflare (`alchemy.run.ts`)
- `packages/calculator`: calculator domain logic, written with Effect and independent of the UI

## Development

Needs Node 24.11.1 or newer and pnpm.

```sh
pnpm install
pnpm dev          # start the app
pnpm check-types  # type-check
pnpm test         # run tests
pnpm lint         # lint with oxlint
pnpm format       # format with oxfmt
```

Git hooks lint and format staged files, and check that commit messages follow Conventional Commits with a sentence-case subject, such as `feat: Add deposit calculator`.

Add a shadcn-svelte component from `apps/web`:

```sh
pnpm exec shadcn-svelte add select
```

## Deploy

Connect a Cloudflare account once, from `apps/web`:

```sh
pnpm exec alchemy profile edit --add Cloudflare
```

Then, from the root (`run` is required, because `pnpm deploy` is a different built-in command):

```sh
pnpm run deploy
```

This deploys to a personal stage named after your user. For production, use `pnpm run deploy --stage prod`.
