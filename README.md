# Fatima Eryn Egusquiza · Portfolio

Static site (HTML, CSS, JS). No build step: open `index.html` in a browser,
or host the folder on GitHub Pages / Vercel / Netlify.

## Editing content

Everything you see is in `js/data.js`:

- `PROFILE`: name, email, GitHub, LinkedIn
- `SKILLS`: skill chips
- `PROJECTS`: project cards. A card opens `live` if set, otherwise `github`,
  otherwise its own page (`project.html?p=<slug>`), built from `detail`.
- `TIMELINE`: education (`edu`) and experience (`exp`), oldest first.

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
