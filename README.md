# Fornix website

Marketing site for Fornix: medical equipment, clinical engineering, supplies, infrastructure,
financing, consulting, and the Fornix Link and Fornix AI products.

Next.js 16 (App Router) · React 19 · Tailwind CSS 4 · Motion · lucide-react

```bash
npm install
npm run dev      # http://localhost:3000
npm run build
```

## Structure

- `app/page.tsx` — home
- `app/services` — services overview and the `[slug]` template for each service line
- `app/products` — Fornix Link, Fornix AI and connected asset tracking
- `app/support` — fault reporting · `app/about` · `app/contact`
- `lib/services.ts` — service-line content (pillars, copy, FAQs, related links)
- `lib/site.ts` — contact details
- `components/motion.tsx` — shared animation components
- `app/globals.css` — colour tokens and base styles
