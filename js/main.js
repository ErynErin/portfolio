/* Renders the home page and project detail pages from js/data.js */

const ICONS = {
  github: '<svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"/></svg>',
  linkedin: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>',
  email: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="3"/><path d="m3 7 9 6 9-6"/></svg>',
  trophy: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0V4zM17 5h3v2a3 3 0 0 1-3 3M7 5H4v2a3 3 0 0 0 3 3"/></svg>',
};

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

const initials = (title) => title.replace(/[^A-Za-z0-9 ]/g, ' ').split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0]).join('').toUpperCase();

const projectHref = (p) => (p.detail ? `project.html?p=${p.slug}` : p.live || p.github || `project.html?p=${p.slug}`);


function socialLinks() {
  const items = [
    ['github', 'GitHub', PROFILE.github],
    ['linkedin', 'LinkedIn', PROFILE.linkedin],
    ['email', 'Email', `mailto:${PROFILE.email}`],
  ];
  return items.map(([icon, label, href]) => {
    const ext = href.startsWith('http') ? ' target="_blank" rel="noopener"' : '';
    return `<a class="social glass" href="${esc(href)}"${ext}>${ICONS[icon]}<span>${label}</span></a>`;
  }).join('');
}

/* An image slot: shows the image once it loads, otherwise a placeholder. */
function mediaSlot(src, placeholderHtml, extraClass, phIndex, bg) {
  return `<div class="media ${extraClass || ''}"${bg ? ` style="background:${esc(bg)}"` : ''}>
    <div class="placeholder ph-${phIndex}">${placeholderHtml}</div>
    <img src="${esc(src)}" alt="" loading="lazy" data-slot>
  </div>`;
}

function wireMedia(root) {
  root.querySelectorAll('img[data-slot]').forEach((img) => {
    const ok = () => img.parentElement.classList.add('has-img');
    const fail = () => {
      const link = img.closest('a[data-zoom]');
      if (link) link.removeAttribute('href'); // nothing to open yet
      img.remove();
    };
    if (img.complete) { img.naturalWidth ? ok() : fail(); }
    img.addEventListener('load', ok);
    img.addEventListener('error', fail);
  });
}

const extAttrs = (href) => (href.startsWith('http') ? ' target="_blank" rel="noopener"' : '');

/* The small buttons on a card: project page, live site and GitHub, whichever exist. */
function cardLinks(p) {
  return [
    p.detail && [`project.html?p=${p.slug}`, 'Details →', 'details'],
    p.live && [p.live, 'Live site ↗', 'live'],
    p.github && [p.github, `${ICONS.github} GitHub`, 'gh'],
  ].filter(Boolean).map(([href, label, kind]) =>
    `<a class="card-link ${kind}" href="${esc(href)}"${extAttrs(href)}>${label}</a>`).join('');
}

/*
 * The whole card opens the main target (project page, else live site, else GitHub);
 * the buttons at the bottom open each option directly.
 */
function projectCard(p, i, wide) {
  const href = projectHref(p);
  const cover = p.cover || `assets/projects/${p.slug}/cover.png`;
  const awards = p.awards
    ? `<div class="awards">${p.awards.map((a) => `<span class="award">${ICONS.trophy}${esc(a)}</span>`).join('')}</div>`
    : '';
  const badge = p.badge ? `<span class="badge">${esc(p.badge)}</span>` : '';
  const cats = (p.category || []).map((c) => `<span class="cat">${esc(c)}</span>`).join('');
  return `<article class="project glass${wide ? ' wide' : ''}" data-cats="${esc((p.category || []).join('|'))}">
    ${mediaSlot(cover, esc(initials(p.title)), p.coverFit === 'contain' ? 'contain' : '', i % 3, p.coverBg)}
    <div class="body">
      ${cats ? `<div class="cats">${cats}</div>` : ''}
      <div class="top"><h3><a class="stretched" href="${esc(href)}"${extAttrs(href)}>${esc(p.title)}</a></h3>${p.when ? `<span class="when">${esc(p.when)}</span>` : ''}</div>
      ${badge}
      <p>${esc(wide && p.why ? p.why : p.summary)}</p>
      ${awards}
      <span class="tags">${p.tags.map(esc).join(' · ')}</span>
      <div class="links">${cardLinks(p)}</div>
    </div>
  </article>`;
}

/* Square logo slot: assets/logos/<key>.png, or the org's initials until it exists. */
function logoSlot(key, name, size, abbr) {
  return `<div class="media logo ${size || ''}">
    <div class="placeholder">${esc(abbr || initials(name))}</div>
    <img src="assets/logos/${esc(key)}.png" alt="" loading="lazy" data-slot>
  </div>`;
}

function renderEducation(el) {
  el.innerHTML = EDUCATION.map((e) => `<article class="school glass">
      ${logoSlot(e.logo, e.school, "lg", e.abbr)}
      <div class="text">
        <span class="date">${esc(e.date)}</span>
        <h3>${esc(e.school)}</h3>
        <span class="sub">${esc(e.degree)}${e.place ? ` · ${esc(e.place)}` : ''}</span>
      </div>
    </article>`).join('');
  wireMedia(el);
}

function renderCertifications(el) {
  el.innerHTML = CERTIFICATIONS.map((c) => {
    const related = c.related && PROJECTS.find((p) => p.slug === c.related);
    return `<article class="cert glass">
      <div class="cert-head">
        ${logoSlot(c.logo, c.issuer, "", c.abbr)}
        <div class="text">
          <h3>${esc(c.title)}</h3>
          <span class="sub">${esc(c.issuer)} · Issued ${esc(c.date)}</span>
        </div>
      </div>
      ${c.id ? `<span class="cred-id">Credential ID ${esc(c.id)}</span>` : ''}
      <div class="chips">${c.skills.map((s) => `<span class="chip">${esc(s)}</span>`).join('')}</div>
      <div class="cert-links">
        <a class="btn ghost glass" href="${esc(c.url)}" target="_blank" rel="noopener">Show credential ↗</a>
        ${related ? `<a class="related" href="${esc(projectHref(related))}">Project: ${esc(related.title)} →</a>` : ''}
      </div>
    </article>`;
  }).join('');
  wireMedia(el);
}

/* ---------- Category filters ---------- */

function renderFilters(el) {
  if (!el) return;
  const order = ['Web app', 'Mobile app', 'Desktop app', 'Website', 'Game', 'Data science', 'Pitch'];
  const used = new Set(PROJECTS.flatMap((p) => p.category || []));
  const cats = ['All', ...order.filter((c) => used.has(c)), ...[...used].filter((c) => !order.includes(c))];
  el.innerHTML = cats.map((c, i) =>
    `<button type="button" class="filter glass${i === 0 ? ' active' : ''}" aria-pressed="${i === 0}" data-cat="${esc(c)}">${esc(c)}</button>`).join('');
  el.addEventListener('click', (e) => {
    const btn = e.target.closest('.filter');
    if (!btn) return;
    const cat = btn.dataset.cat;
    el.querySelectorAll('.filter').forEach((b) => {
      const on = b === btn;
      b.classList.toggle('active', on);
      b.setAttribute('aria-pressed', on);
    });
    document.querySelectorAll('#projects .project').forEach((card) => {
      card.hidden = cat !== 'All' && !card.dataset.cats.split('|').includes(cat);
    });
    // Hide a group (heading + grid) when none of its cards match.
    document.querySelectorAll('#projects [data-group]').forEach((g) => {
      g.hidden = !g.querySelector('.project:not([hidden])');
    });
  });
}

/* ---------- Timeline ---------- */

function renderTimeline(el) {
  el.innerHTML = `<svg class="path" aria-hidden="true">
      <path class="solid" fill="none" stroke="#a78bfa" stroke-width="2.5" stroke-linecap="round"/>
      <path class="dashed" fill="none" stroke="#a78bfa" stroke-opacity=".7" stroke-width="2" stroke-dasharray="6 7" stroke-linecap="round"/>
    </svg>
    <ol>${TIMELINE.map((t) => `<li>
      <span class="node ${t.type}" aria-hidden="true"></span>
      <div class="entry glass">
        ${t.logo ? logoSlot(t.logo, t.sub, "", t.abbr) : ''}
        <div class="text">
          <span class="date">${esc(t.date)}</span>
          <h3>${esc(t.title)}</h3>
          <span class="sub">${esc(t.sub)}</span>
          ${t.note ? `<span class="note">${esc(t.note)}</span>` : ''}
        </div>
      </div>
    </li>`).join('')}</ol>`;
  wireMedia(el);

  const svg = el.querySelector('svg');
  const draw = () => {
    const box = el.getBoundingClientRect();
    svg.setAttribute('viewBox', `0 0 ${box.width} ${box.height}`);
    const pts = [...el.querySelectorAll('.node')].map((n) => {
      const r = n.getBoundingClientRect();
      return { x: r.left - box.left + r.width / 2, y: r.top - box.top + r.height / 2 };
    });
    if (pts.length < 2) return;
    // Smooth S-curve between consecutive nodes: vertical tangents at each node.
    const seg = (a, b) => {
      const dy = (b.y - a.y) * 0.55;
      return `C ${a.x} ${a.y + dy} ${b.x} ${b.y - dy} ${b.x} ${b.y}`;
    };
    const hasNext = TIMELINE[TIMELINE.length - 1].type === 'next';
    const lastSolid = hasNext ? pts.length - 2 : pts.length - 1;
    let d = `M ${pts[0].x} ${pts[0].y}`;
    for (let i = 0; i < lastSolid; i++) d += ' ' + seg(pts[i], pts[i + 1]);
    svg.querySelector('.solid').setAttribute('d', d);
    svg.querySelector('.dashed').setAttribute('d', hasNext
      ? `M ${pts[lastSolid].x} ${pts[lastSolid].y} ${seg(pts[lastSolid], pts[lastSolid + 1])}` : '');
  };
  draw();
  new ResizeObserver(draw).observe(el);
  if (document.fonts) document.fonts.ready.then(draw);
}

/* ---------- Pages ---------- */

function renderHome() {
  document.querySelectorAll('[data-socials]').forEach((el) => { el.innerHTML = socialLinks(); });

  document.getElementById('skills').innerHTML = SKILLS.map((g) => `<div class="skill-group">
      <strong>${esc(g.group)}</strong>
      <div class="chips">${g.items.map((s) => `<span class="chip">${esc(s)}</span>`).join('')}</div>
    </div>`).join('');

  const grid = document.getElementById('project-grid');
  const highlights = PROJECTS.filter((p) => p.highlight);
  const hl = document.getElementById('highlight-grid');
  if (hl) hl.innerHTML = highlights.map((p, i) => projectCard(p, i, true)).join('');
  if (hl) wireMedia(hl);
  grid.innerHTML = PROJECTS.filter((p) => !(hl && p.highlight)).map((p, i) => projectCard(p, i, false)).join('');
  wireMedia(grid);
  renderFilters(document.getElementById('project-filters'));

  wirePortrait();
  renderTimeline(document.getElementById('timeline-track'));
  renderEducation(document.getElementById('education-list'));
  renderCertifications(document.getElementById('cert-list'));
  document.getElementById('year').textContent = new Date().getFullYear();
}

function renderDetail() {
  const slug = new URLSearchParams(location.search).get('p');
  const p = PROJECTS.find((x) => x.slug === slug);
  const main = document.getElementById('detail');
  if (!p) {
    main.innerHTML = '<section class="detail-hero"><h1>Project not found</h1><p class="lead"><a href="index.html#projects">Back to all projects</a></p></section>';
    return;
  }
  document.title = `${p.title} · ${PROFILE.short}`;
  const d = p.detail || {};
  const dir = `assets/projects/${p.slug}/`;

  const actions = [
    ...(d.demos || []).map(([label, href], i) => `<a class="btn ${i === 0 ? 'primary' : 'ghost glass'}" href="${esc(href)}" target="_blank" rel="noopener">${esc(label)} ↗</a>`),
    p.live ? `<a class="btn primary" href="${esc(p.live)}" target="_blank" rel="noopener">View live ↗</a>` : '',
    p.github ? `<a class="btn ghost glass" href="${esc(p.github)}" target="_blank" rel="noopener">${ICONS.github.replace('<svg', '<svg width="18" height="18"')} GitHub</a>` : '',
  ].join('');

  const facts = [
    d.role && ['My role', d.role],
    d.team && ['Team', d.team],
    p.when && ['When', p.when],
    p.category && ['Category', p.category.join(', ')],
    ...(d.facts || []),
  ].filter(Boolean);

  const sections = (d.sections || []).map((s) => `<h2>${esc(s.heading)}</h2>
    <ul>${s.points.map((pt) => `<li>${esc(pt)}</li>`).join('')}</ul>`).join('');

  const gallery = (d.gallery || []).map(([file, caption, shape]) => `<figure>
      <a data-zoom href="${esc(dir + file)}" target="_blank" rel="noopener" aria-label="Open ${esc(caption)} full size">
        ${mediaSlot(dir + file, esc(caption), shape === 'tall' ? 'tall' : '', 0)}
      </a>
      <figcaption>${esc(caption)}</figcaption>
    </figure>`).join('');

  main.innerHTML = `
    <section class="detail-hero">
      <a class="back" href="index.html#projects">← All projects</a>
      ${p.badge ? `<span class="badge">${esc(p.badge)}</span>` : ''}
      <h1>${esc(p.title)}</h1>
      <p class="lead">${esc(d.lead || p.summary)}</p>
      <div class="meta">${p.tags.map((t) => `<span class="chip">${esc(t)}</span>`).join('')}</div>
      ${p.awards ? `<div class="awards">${p.awards.map((a) => `<span class="award">${ICONS.trophy}${esc(a)}</span>`).join('')}</div>` : ''}
      ${actions ? `<div class="actions">${actions}</div>` : ''}
    </section>

    ${mediaSlot(p.cover || dir + 'cover.png', esc(p.title), 'detail-cover glass' + (p.coverFit === 'contain' ? ' contain' : ''), 0, p.coverBg)}

    <section class="detail-grid">
      <div class="card glass">
        ${d.problem ? `<h2>The problem</h2><p>${esc(d.problem)}</p>` : ''}
        ${sections || `<h2>Overview</h2><p>${esc(p.summary)}</p>`}
      </div>
      ${facts.length ? `<aside class="card glass"><dl class="facts">${facts.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl></aside>` : ''}
    </section>

    ${gallery ? `<section><div class="section-head"><h2>Gallery</h2></div><div class="gallery">${gallery}</div></section>` : ''}
  `;
  wireMedia(main);
  renderMore(p.slug);
  renderFooter(document.getElementById('site-footer'));
  document.querySelectorAll('[data-socials]').forEach((el) => { el.innerHTML = socialLinks(); });
}

/* ---------- Project page: other projects + footer ---------- */

function renderMore(current) {
  const grid = document.getElementById('more-grid');
  if (!grid) return;
  const others = PROJECTS.filter((x) => x.slug !== current);
  const draw = () => {
    const pick = [...others];
    for (let i = pick.length - 1; i > 0; i--) { // Fisher–Yates shuffle
      const j = Math.floor(Math.random() * (i + 1));
      [pick[i], pick[j]] = [pick[j], pick[i]];
    }
    grid.innerHTML = pick.slice(0, 3).map((x, i) => projectCard(x, i, false)).join('');
    wireMedia(grid);
  };
  draw();
  document.getElementById('shuffle')?.addEventListener('click', draw);
}

function renderFooter(el) {
  if (!el) return;
  const year = new Date().getFullYear();
  el.innerHTML = `<div class="footer-inner glass">
      <div class="footer-id">
        <a class="footer-name" href="index.html">${esc(PROFILE.name)}</a>
        <span>${esc(PROFILE.role)}</span>
      </div>
      <dl class="footer-info">
        <div><dt>Location</dt><dd>${esc(PROFILE.location)}</dd></div>
        <div><dt>Email</dt><dd><a href="mailto:${esc(PROFILE.email)}">${esc(PROFILE.email)}</a></dd></div>
      </dl>
      <div class="socials" data-socials></div>
    </div>
    <p class="footer-copy">© ${year} ${esc(PROFILE.name)}</p>`;
}

function wirePortrait() {
  const img = document.querySelector('img[data-portrait]');
  if (!img) return;
  const ok = () => img.closest('.portrait').classList.add('has-img');
  const fail = () => img.remove();
  if (img.complete) { img.naturalWidth ? ok() : fail(); }
  img.addEventListener('load', ok);
  img.addEventListener('error', fail);
}

if (document.body.dataset.page === 'detail') renderDetail();
else renderHome();
