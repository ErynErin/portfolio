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
- `EDUCATION`: school cards. `TIMELINE`: experience, oldest first. `CERTIFICATIONS`: certificate cards.

## Adding images

Each project has a folder: `assets/projects/<slug>/`.

| What | File | Shape |
| --- | --- | --- |
| Card + page cover | `cover.png` | 16:9 works best |
| Gallery images | file names listed in that project's `gallery` in `js/data.js` | `tall` = phone screenshot (9:16) |

Drop the file in and it appears automatically. Until then, a placeholder is shown.

Slugs: `ted`, `sagap-ai`, `panko`, `aniway`, `climate-clustering`, `dorm-manager`,
`aralin`, `city-pollution`, `ai-literacy`, `ic-sched`, `mood-tracker`, `rae-portfolio`,
`hopeful-paw-tales`.

Want a `.jpg` instead? Add `cover: 'assets/projects/<slug>/cover.jpg'` to that project.

## Demos

`demos/sagap-ai/` holds the Sagap.AI desktop and mobile prototypes linked from its page.

## Adding logos

Put square images (PNG) in `assets/logos/`. Until a file exists, the abbreviation is shown.

| Where | File |
| --- | --- |
| UPLB (Education) | `uplb.png` |
| UPHSL (Education, Treasurer) | `uphsl.png` |
| UPHSL University Library | `uphsl-library.png` |
| Youth Entrepreneur Society, Biñan | `yes-binan.png` |
| Perfume Collection | `perfume-collection.png` |
| Freelance Video Editor | `video-editor.png` |
| User Experience Los Baños | `uxlb.png` |
| AI Singapore (certification) | `ai-singapore.png` |
| Texas A&M University at Qatar (certification) | `texas-am-qatar.png` |
