# cv-maker

Author: `abdelhak_chabeni`

## What

`cv-maker` is a 100% offline-first resume builder built with SvelteKit, UnoCSS, TypeScript, and Vite. It provides a live split-screen editor and preview, multiple resume templates (`Default`, `Minimal`, `Tile`), light/dark UI themes, and instant PDF export via the browser's print dialog.

## Why

- **Privacy & offline-first:** Your resume data stays in your browser with zero external network requests, CDNs, or analytics.
- **Consistent PDF exports:** The resume canvas always renders on crisp white paper with dark text regardless of your app theme.
- **Fast editing:** Collapsible sections, live preview zoom, and responsive mobile Edit/Preview tabs let you build and export a clean CV quickly.

## How to Run

1. Install dependencies:
   ```sh
   npm install
   ```

2. Start the development server:
   ```sh
   npm run dev
   ```
   Open the local URL printed in the terminal (by default `http://localhost:5173`).

3. Build for production (optional):
   ```sh
   npm run build
   npm run preview
   ```
