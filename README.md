# Infinity Projects Studio Entertainment

Website for Infinity Projects Studio Entertainment, featuring the studio, its projects, and contact information in Portuguese and English.

## Stack

- React + TanStack Start
- Tailwind CSS
- Paraglide JS (`pt` default, `en` available)
- Nitro on Vercel

## Development

Use Node.js `v26.13.1` and pnpm `11.5.0`.

```sh
pnpm install
pnpm dev
```

## Pages

- `/` — studio homepage (Portuguese default)
- `/#projects` — games and projects section on the homepage
- `/sobre` — about the studio
- `/contato` — contact
- `/en/...` — English versions

## Quality checks

```sh
pnpm i18n:sort
pnpm i18n:check
pnpm check
pnpm typecheck
pnpm lint
pnpm test
pnpm build
```
