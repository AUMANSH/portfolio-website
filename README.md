# Aumansh Vijayendra Gupta | Portfolio

[Visit the portfolio](https://portfolio-website-chi-rose-14.vercel.app/).

The [project directory](https://portfolio-website-chi-rose-14.vercel.app/projects) combines interactive case studies with a searchable archive of earlier projects. Visitors can filter by topic and browse live demos or repositories. Each case study has a shareable URL, such as [/projects#relay](https://portfolio-website-chi-rose-14.vercel.app/projects#relay).

## Run locally

Use Node.js 22.12 or newer and npm.

```sh
npm ci
npm run dev
npm run lint
npm run build
npm run preview
```

## Updating the portfolio

- Edit project descriptions, profile links, work history, degrees and credentials in `src/profile.ts`. The first six projects appear on the homepage. Add smaller projects to `src/archive.ts`. Counts update automatically.
- Keep project IDs stable to preserve case study links. Each of `public/projects.webp` and `public/more-projects.webp` contains six covers in a two-column grid. The matching positions are in `src/components/projects.css`.
- Update publications, open-source proposals and skills in `src/components/Background.tsx`.
- `public/aumansh.webp` is the monochrome portrait. The original is in `public/profile.jpg`. Replace `public/resume.pdf` and set the download filename in `src/profile.ts` when publishing a new resume.
- Vercel serves the Vite build. The rewrites in `vercel.json` support visiting Projects, About, Experience, Research, Education and Contact directly.

Fonts are served locally. The theme preference is stored in the browser. Contact links open the visitor’s email client or an external profile.
