# Fatima Eryn Egusquiza · Portfolio

Static site (HTML, CSS, JS). No build step: open `index.html` in a browser,
or host the folder on GitHub Pages / Vercel / Netlify.

## Editing content

Everything you see is in `js/data.js`:

- `PROFILE`: name, email, GitHub, LinkedIn
- `SKILLS`: skill chips
- `PROJECTS`: project cards. Each card has buttons for its page (`detail`), live site (`live`) and code (`github`). Clicking the card itself opens the page if it has one, otherwise the live site, otherwise GitHub.
  - `highlight: true` puts a project in the Highlights row, using `why` as its description.
  - `category: ['Web app']` sets the chips on the card and the filter buttons above the projects. A project can have more than one. Filter buttons appear only for categories in use.
  - `coverFit: 'contain'` shows the whole cover image instead of cropping it; `coverBg` sets the colour around it.
- `EDUCATION`: school cards. `TIMELINE`: experience, oldest first.

## Adding images

Each project has a folder named by its `project` key: `assets/projects/<project>/`.

| What | File | Shape |
| --- | --- | --- |
| Card + page cover | `cover.png` | 16:9 works best |
| Gallery images | file names listed in that project's `gallery` in `js/data.js` | `tall` = phone screenshot (9:16) |

Drop the file in and it appears automatically. Until then, a placeholder is shown.

Project keys: `ted`, `sagap-ai`, `lto-system`, `panko`, `aniway`, `climate-clustering`,
`dorm-manager`, `aralin`, `city-pollution`, `ai-literacy`, `ic-sched`, `rae-portfolio`,
`hopeful-paw-tales`.

Want a `.jpg` instead? Add `cover: 'assets/projects/<project>/cover.jpg'` to that project.

## Demos

`demos/sagap-ai/` holds the Sagap.AI desktop and mobile prototypes linked from its page.

## Adding logos

Put logo images (PNG, JPG, WEBP, or SVG) in `assets/logos/`. Until a file exists, the abbreviation is shown.

| Where | File |
| --- | --- |
| UPLB (Education) | `uplb.png` |
| Philippine School Doha (Education) | `psd.png` |
| UPHSL (Education, Treasurer, University Library OJT) | `uphsl.png` |
| Youth Entrepreneur Society, Biñan | `yes-binan.png` |
| E-Commerce Reseller (Facebook) | `facebook.svg` |
| Freelance Video Editor | `video-editor.png` |
| User Experience Los Baños | `uxlb.jpg` |
