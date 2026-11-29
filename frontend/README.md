# Robert Jenkins Growth Studio

Responsive React/Vite marketing landing page built from the supplied PNG/SVG design references and brand assets.

## Requirements
- Node.js 18+ and npm
- Python 3.9+ (only for the supplied local registration API)

## Run the frontend
```bash
npm install
npm run dev
```
Open http://localhost:5173.

## Run the local registration API
In a second terminal:
```bash
cd ../REGISTRATION_API
python server.py
```
Check http://127.0.0.1:8765/api/health. The React form posts to `http://127.0.0.1:8765/api/register` by default. You can override it with `VITE_REGISTRATION_API_URL`.

The API writes enquiries to `registrations.jsonl` in the API folder. This file contains personal data: keep it private and never commit it or share it. The supplied API is local-only. A deployed website cannot reach a visitor's localhost; no production registration backend is included, so the public deployment is for visual review unless a real hosted API is separately provisioned.

## Build
```bash
npm run build
npm run preview
```

## Component structure
- `src/App.jsx` – page composition
- `src/components/Header.jsx` – responsive accessible navigation
- `src/components/Hero.jsx` – headline, CTA and supplied hero artwork
- `src/components/Approach.jsx` – three framework cards and supplied icons
- `src/components/Audience.jsx` – audience statement
- `src/components/RegistrationForm.jsx` – controlled fields, validation, consent and API POST
- `src/components/Footer.jsx` – footer links
- Each component has a CSS Module; `src/styles/base.css` contains minimal global resets and typography.

## Responsive behavior
Mobile-first reflow; tested target widths are 320, 390, 768 and 1440px. Record actual browser and Lighthouse results before submission.

## Deployment
Deploy the Vite project root. Set build command to `npm run build` and output directory to `dist`. Do not configure a production registration endpoint unless one is supplied and secured.
