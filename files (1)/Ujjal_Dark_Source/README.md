# Ujjal Vowmick | Research portfolio

This export includes the editable React and TypeScript source, all local public assets, a pre-rendered production build in dist and a DOM test suite. The home page is at / and the case study is at /visionscreen/. Use a web server at the domain root. Opening HTML from a file manager will bypass normal site routing.

## Publish

- **Netlify manual deployment** — extract Ujjal_Vowmick_Deploy.zip and drag the folder containing index.html, assets and visionscreen onto https://app.netlify.com/drop. The dist folder inside the source archive is identical.
- **Netlify or Vercel from Git** — extract the source ZIP, create a repository containing the source files with package.json in its root, and import that repository in your host. Use Node 22.12 or later, npm ci, build command npm run build and output directory dist. Keep the generated visionscreen/index.html file and use normal static directory routing. No backend credentials or redirect rules are required.
- Review the portrait, public CV, email address, co-author attribution and certificates before opening access to the public.

## Local development

    npm ci
    npm run build
    node check.mjs
    npx vite preview

Open the local URL shown in the terminal. Use npx vite for hot reloading while editing. Rebuild after changes before uploading dist. The build type-checks the code, compiles client and server bundles and pre-renders both routes. The temporary .ssr directory is excluded from deployment.

## Editing guide

- data.ts contains projects, credentials and contact links. The first three entries are research projects. The second entry has a dedicated page in Study.tsx. Edit that page and its source notes together when research data change.
- App.tsx contains academic history, project filters, timeline, credentials, dialogs and contact. The email link opens a local mail app. Clipboard access needs HTTPS or localhost. Public GitHub events load when that section enters view. The account link stays available if GitHub is unavailable or rate-limited.
- Hero.tsx and Mesh.tsx handle navigation, the portrait and the canvas network. The portrait uses the original public/ujjal.webp file. If replacing it, update the image dimensions in Hero.tsx and check.mjs. The canvas pauses offscreen, observes reduced-motion preferences and uses fewer nodes on narrow screens.
- style.css includes the theme, responsive layout and Tailwind sources. Light mode persists in local storage. The cursor glow supplements the normal system pointer. Framer Motion handles card interactions.
- public contains the portfolio CV, certificate originals and preview images. Keep the same filenames when replacing content or update the matching paths. image4, image5, image10, image11 and image17 are original embedded PNGs from the defence presentation. The device frames share one browser screenshot. The mobile frame uses a crop, not a separate native application.
- index.html and render.mjs control metadata. No analytics, API keys or hosted inference endpoint are bundled.

## Validation

Run node check.mjs after building. It checks both HTML routes, relative anchors, local assets, CV and certificate files, React hydration, menus, disclosures, project filters, detail views, certificate search, result tabs, metric selection, interface figures, clipboard fallback and theme switching in jsdom. The simulated windows use widths of 1440, 768 and 390 with observer, canvas, media and dialog mocks. These tests do not render pixels or contact external websites.

For release QA use a real browser to review desktop and touch layouts, Tab and Escape behaviour, link destinations, reduced motion, downloads, clipboard and long-page navigation. Verify the case-study route on a fresh load.

## Optical edition

The iris and project illustrations in public/iris.webp and public/tiles.webp are decorative AI-generated artwork. They do not represent study output or clinical data. Hero.tsx shows the supplied headshot against a split pearl and navy background. Click it to open the large view. The cover classes in style.css select illustrations from the two-column sprite sheet. The interface and model figures in Study.tsx still come from the original defence deck.
