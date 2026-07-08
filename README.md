# Taxblock Site Rebuild

This repository contains the rebuilt Taxblock marketing site built with Next.js, React, TypeScript, and Tailwind CSS.

## Stack

- Next.js 16
- React 19
- TypeScript
- Tailwind CSS
- Vitest
- Playwright

## Requirements

- Node.js 20 or newer
- npm 10 or newer

## Run Locally

1. Install dependencies:

```bash
npm install
```

2. Create a local environment file:

```bash
cp .env.production.example .env.local
```

3. Update `.env.local` as needed.

These variables are supported:

- `NEXT_PUBLIC_SITE_URL` - canonical site URL
- `NEXT_PUBLIC_LEAD_ENDPOINT` - endpoint used by lead forms
- `NEXT_PUBLIC_GTM_ID` - Google Tag Manager container ID
- `NEXT_PUBLIC_GA4_ID` - Google Analytics 4 measurement ID
- `NEXT_PUBLIC_GOOGLE_ADS_ID` - Google Ads conversion ID
- `NEXT_PUBLIC_GOOGLE_ADS_LEAD_LABEL` - Google Ads conversion label
- `NEXT_PUBLIC_META_PIXEL_ID` - Meta Pixel ID

You can run the site without analytics IDs. Lead forms will only submit successfully when `NEXT_PUBLIC_LEAD_ENDPOINT` points to a working endpoint.

4. Start the development server:

```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000).

## Available Scripts

```bash
npm run dev
npm run build
npm run lint
npm run typecheck
npm run test
npm run test:e2e
npm run test:design
```

## Production Build

This project uses static export mode in Next.js.

Build the site with:

```bash
npm run build
```

The exported static files are written to `out/`.

## Project Structure

```text
src/app          Next.js routes and page entry points
src/components   UI building blocks
src/lib          shared content, tracking, and lead helpers
public           static assets
tests            Playwright end-to-end coverage
docs             audit and verification notes
```

## Notes

- The site content and route definitions are maintained in `src/lib/content.ts`.
- The catch-all route in `src/app/[...slug]/page.tsx` renders most internal pages.
- Tracking scripts and consent behavior are controlled in `src/components/TrackingScripts.tsx` and `src/components/ConsentBanner.tsx`.
