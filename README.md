# Foundational Class Manual (online edition)

Vue 3 + Vite site for the Youth Fellowship Foundational Class handout.

## Editing text
Each section of the handout is one file in `src/content/` (e.g. `week-4.js`).
Edit the text there, then rebuild. The reading order is set in `src/content/index.js`.

## Logo
Replace `src/assets/logo.png` (site) and `public/logo.png` (browser tab icon).

## Run / build
    npm install        # first time only
    npm run dev        # live preview while editing
    npm run build      # produces the dist/ folder

## Publishing
Upload the **contents of `dist/`** to any web host (or open
http://localhost/foundationalclass/dist/ with XAMPP running).
URLs use `#/week-4` style, so no server configuration is needed.

The original handout photos are kept in `images/handout-photos/`.
