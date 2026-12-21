# Amit Sharma: portfolio

Next.js (App Router), TypeScript and plain CSS. No runtime dependencies beyond Next and React.

## Before you deploy

Open `src/data/site.ts` and fill in `contact`. The contact form stays hidden until `email` is set.
Projects, services, experience and skills live in the same file.

## Run

    npm install
    npm run dev

## Deploy to Vercel

1. Push this folder to a GitHub repository.
2. In Vercel, choose Add New > Project and import it. The default settings work.
3. If you use a custom domain, set `NEXT_PUBLIC_SITE_URL` (for example `https://example.com`) and redeploy.
