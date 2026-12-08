# owais.dev — portfolio

Next.js 16 · React 19 · plain CSS (Tailwind v4 only for the reset).

## Editing content
All text, jobs, projects, skills and links live in **`lib/content.ts`**. Change it there; the components only render it.

- Photos: `public/photos/` · project screenshots/video: `public/projects/`
- Résumé: replace `public/resume.pdf`
- Styles: `app/globals.css` (colour tokens at the top: `--red`, `--bg`, …)

## Run locally
```bash
npm install
npm run dev
```
