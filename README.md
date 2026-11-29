# miguelspinola.com

Static site built with [Astro](https://astro.build), hosted on Cloudflare Pages.

- `npm install` then `npm run dev` to preview locally, `npm run build` to build into `dist/`.
- Copy and case studies: `src/data/projects.js` (case pages) and `src/data/site.js` (logos, craft wall, career, services, skills, links).
- Case-page image grids: `src/data/layouts.json`, generated from the Figma "MS Website Assets" frame positions.
- Images: drop files into `public/images/` (case images, thumbnails, photos), `public/logos/` (client logos) and `public/craft/` (craft marks), named exactly as the Figma layer. Missing files render as labelled placeholders.
- Analytics IDs: top of `src/layouts/Base.astro`.

Cloudflare Pages settings: framework preset Astro, build command `npm run build`, output directory `dist`.
