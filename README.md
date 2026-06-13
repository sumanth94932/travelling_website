# Travel Booking Platform

A modern **Next.js** travel booking platform UI that lets users explore curated destinations, filter by trip type/budget/duration, and open a booking modal.

## Features

- **Featured destinations grid** (with hover cards + rating, tags, and pricing)
- **Filters** for budget, duration, and travel type
- **Booking modal** for selected destination
- **Responsive UI** and accessible components
- **Remote image support** (configured in `next.config.mjs` for the provided image URLs)

## Tech Stack

- Next.js (App Router)
- React + TypeScript
- Tailwind CSS
- next/image for image optimization (with remotePatterns)

## Project Structure

- `app/` - Next.js pages (Home, Destinations, About, Contact, Packages)
- `components/` - Reusable UI components (hero, destinations grid, booking modal, etc.)
- `lib/` - Data sources and utilities (e.g., `destinations-data.ts`)

## Setup & Run Locally

1. Install dependencies

```bash
npm install
```

2. Run the development server

```bash
npm run dev
```

3. Open in browser

- http://localhost:3000

## Build

```bash
npm run build
```

## Notes

- Remote images require domain configuration in `next.config.mjs` under `images.remotePatterns`.
- Destination images are defined in `lib/destinations-data.ts`.

## Deployment

Works well with Vercel / any Next.js hosting platform.

## License

MIT (or replace with your preferred license)
