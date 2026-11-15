# Joy Okeibunor — Portfolio

Personal portfolio for Joy Okeibunor (Legal Operations & Compliance). Next.js 16 + Tailwind v4, fully static.

Built by [Fera by MLabs](https://fera.mlabs.ng).

## Run

```bash
npm install
npm run dev     # http://localhost:3000
npm run build && npm start
```

Set `NEXT_PUBLIC_SITE_URL` to the live domain in production (used for social preview links).

## Updating content

Every word on the site lives in `src/data/`:

| File | What it holds |
| --- | --- |
| `profile.ts` | Name, tagline, intro, summary, pull quote, availability, contact links, photo path |
| `stats.ts` | Track-record numbers and the three badges beside the portrait |
| `expertise.ts` | Expertise cards and the scrolling gold ribbon |
| `experience.ts` | Roles, most recent first |
| `education.ts` | Degrees and coursework |
| `skills.ts` | Core skills, tools, strengths |
| `principles.ts` | "How I work" — the three principles |
| `site.ts` | Page title, SEO description, nav links, footer year and credit |

## Hero photo

Save the photo as `public/images/joy-okeibunor.jpg` (portrait, about 4:5, at least 1200px tall). It appears in the arch automatically; until then an engraved "JO" monogram fills the frame. To use another file name, change `profile.photo.src`.

## CV

The downloadable CV is `public/Joy-Okeibunor-CV.pdf`. Replace the file to update it.
