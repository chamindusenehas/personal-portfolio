# Chamindu — Immersive Portfolio & Control Studio

A responsive personal portfolio with a cinematic portrait-led hero, a lightweight 3D scene, GSAP scroll motion, and a separate private admin interface at `/admin`.

## Run locally

Requirements: Node.js 20.19+ or 22.12+.

```bash
npm install
npm run dev
```

Open the Vite URL (usually `http://localhost:5173`). The public portfolio is served at `/`.

## Open the admin dashboard

Navigate directly to:

```text
http://localhost:5173/admin
```

Demo passphrase:

```text
portfolio-demo
```

There is intentionally no admin link or button anywhere in the public portfolio.

## Firebase setup

1. Create a Firebase project at https://console.firebase.google.com.
2. Create a Realtime Database and copy its URL (for example `https://YOUR_PROJECT_ID-default-rtdb.firebaseio.com`).
3. In Project settings -> General -> Your apps, add a Web app and copy its config values.
4. Copy `.env.example` to `.env` and fill in all `VITE_FIREBASE_*` values.
5. Set your project ID in `.firebaserc` (replace `YOUR_FIREBASE_PROJECT_ID`).
6. Publish the database rules: `npx firebase-tools deploy --only database`.
7. Deploy the site: `npm run deploy`.

All portfolio content is stored at `portfolio/content` in Realtime Database. The public site reads it in real time. Each admin save writes the full content to that path.

`database.rules.json` allows public read and write so the demo admin can save. Before a real launch, add Firebase Authentication and restrict writes to your admin account.

## Admin capabilities

- Edit hero identity, headline, intro, portrait brightness, contrast, and lighting.
- Edit About content.
- Add, edit, remove, and reorder projects and manage featured status.
- Edit skill categories and their skills.
- Edit experience, education, and certifications content.
- Customize theme colors, surface colors, glow, and font selection.
- Adjust animation intensity, duration, parallax, scroll reveals, hover effects, and ambient 3D.
- Toggle public sections in navigation management.
- Edit contact links and SEO metadata.
- Inspect the included portrait assets.
- Preview draft changes in desktop, tablet, and mobile viewport widths.
- Save changes to browser local storage.

## Important prototype limitation

This is a frontend UI prototype. The demo passphrase is not real authentication, and browser local storage is not a secure content-management database. Anyone can inspect or modify client-side data. Before public deployment, replace the demo login with server-side authentication, secure sessions, authorization checks, and a persistent database or CMS. The current preview and saved content are local to the browser where you edit them.

## Personalize before publishing

1. Replace the email placeholder in the admin dashboard under Contact Settings.
2. Add your actual LinkedIn URL.
3. Verify project descriptions and repository links.
4. Add accurate education, experience, and certification details.
5. Replace `public/images/portrait-cutout.png` if you want to use a different transparent portrait. The original supplied photo is preserved as `public/images/portrait-original.webp`.

## Production build

```bash
npm run build
npm run preview
```
