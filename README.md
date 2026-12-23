# JAOCA TECHNOLOGIES LTD: website

One-page company site. Next.js 16 + TypeScript, no other runtime dependencies.

```bash
pnpm install
pnpm dev        # http://localhost:3100
pnpm build && pnpm start
```

- Text you may want to change (domain, contact email, description) is in `site.config.ts`.
- The logo is a vector redraw in `components/Logo.tsx`. The original artwork is kept on the owner's Mac only (`reference/`, not in git).
- Products: edit the Products section in `app/page.tsx`. Add a new card when a product is ready.
- Never add the RC number, phone number or address. See `CLAUDE.md`.

Not deployed yet. When the domain is bought: import this folder into Vercel, set the domain,
then update `url` (and `email`, if it changes) in `site.config.ts`.
