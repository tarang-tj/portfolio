// Renders book/<lane>.html: a printable project book per lane. Run: node scripts/build-book.mjs
// Page 1 cover, page 2 resume slot (scripts/book-pdf.py swaps in the lane's resume PDF),
// page 3 contents, then one two-page spread per project, left page even so spreads face each other.
import { writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { person as P, cases } from '../src/content.mjs';
import { lanes, projects } from '../src/lanes.mjs';
import { visual, esc, bars, frame } from '../src/visuals.mjs';
import { bookLanes, spreads, seeking } from '../src/book.mjs';

const root = new URL('../', import.meta.url);
const FONT = 'https://fonts.googleapis.com/css2?family=Schibsted+Grotesk:wght@400;500;700;800;900&display=swap';
const SITE = 'https://tarangj.com';
const bare = (url) => url.replace(/^https?:\/\//, '').replace(/\/$/, '');
// Runs in the page and reports to scripts/book-pdf.py through body[data-overflow]: "none", or
// "font" if the web font did not load, plus the number of every sheet whose content reaches its
// footer, runs past its right margin or out of its own box, or holds a picture that did not load.
// Pictures marked .bleed run to the paper edge on purpose, and .pad is the full-width wrapper. The own-box test skips SVG text,
// whose scroll width is reported in unscaled chart units.
const FIT = `addEventListener('load', async () => { await document.fonts.ready; const bad = [];
if (![...document.fonts].some((f) => f.family.includes('Schibsted') && f.status === 'loaded')) bad.push('font');
document.querySelectorAll('.page').forEach((pg, i) => { const box = pg.getBoundingClientRect(), top = pg.querySelector('.pf').getBoundingClientRect().top;
const tall = [...pg.children].some((el) => !el.classList.contains('pf') && el.getBoundingClientRect().bottom > top - 6);
const wide = [...pg.querySelectorAll('*')].some((el) => !el.closest('.bleed') && !el.classList.contains('pad') && (el.getBoundingClientRect().right > box.right - 70 || (el instanceof HTMLElement && el.clientWidth && el.scrollWidth > el.clientWidth + 1)));
const blank = [...pg.querySelectorAll('img')].some((im) => !im.naturalWidth);
if (tall || wide || blank) bad.push(i + 1); });
document.body.dataset.overflow = bad.length ? bad.join(' ') : 'none'; });`;
const die = (msg) => { console.error(`build-book: ${msg}`); process.exit(1); };

// One printed sheet. `no` is the page number shown in the footer.
const sheet = (cls, no, foot, body) => `<section class="page ${cls}">
${body}
<footer class="pf"><span>${foot}</span><span>${no}</span></footer>
</section>`;

// Left page: why the project exists, the result, then each decision with its reason.
function leftPage(p, s, no) {
  const c = p.case && cases.find((x) => x.slug === p.case);
  return sheet('left', no, P.name, `<div class="pad">
<p class="meta"><span>${c ? `${c.role}, ${p.org}` : p.org}</span><span>${p.tools.join(', ')}</span></p>
<h1>${p.title}</h1>
<p class="stand">${s.ask}</p>
<p class="result"><b>${(s.result || p.metric)[0]}</b><span>${(s.result || p.metric)[1]}</span></p>
<h2>What I decided, and why</h2>
<ol class="why">${s.decisions.map(([what, why]) => `<li><div><b>${what}</b> ${why}</div></li>`).join('')}</ol>
${s.limit ? `<h2>${s.limit[0]}</h2><p class="limit">${s.limit[1]}</p>` : ''}
</div>`);
}

const picture = (p, [file, alt, cap], cls) => {
  if (!existsSync(new URL(`book/img/${file}`, root))) die(`${p.id}: missing image book/img/${file}`);
  return `<figure class="${cls}"><img src="img/${file}" alt="${esc(alt)}"><figcaption>${cap}</figcaption></figure>`;
};
const table = (rows) => `<table class="figs"><tbody>${rows.map(([k, v]) => `<tr><th scope="row">${k}</th><td>${v}</td></tr>`).join('')}</tbody></table>`;

// Right page: the proof. The first picture runs to the paper edge; a second sits beside the figures.
function rightPage(p, s, no, lane) {
  const c = p.case && cases.find((x) => x.slug === p.case);
  if (s.chart && (s.proof || c || s.figures)) die(`${p.id}: a chart replaces pictures and figures, give only one`);
  const figures = s.figures || (c && c.figures) || [];
  const links = [...(p.links || []), ...((c && c.links) || [])];
  const drawn = c ? visual(c.visual) : s.chart ? frame(s.chart.title, bars(s.chart.label, s.chart.rows) + `<p class="cap">${s.chart.cap}</p>`) : '';
  let body;
  if (s.proof) {
    const [first, second] = s.proof;
    body = picture(p, first, 'bleed') + `<div class="pad">${second
      ? `<div class="pair">${picture(p, second, 'inset')}${table(figures)}</div>` : table(figures)}`;
  } else if (drawn) body = `<div class="pad top"><figure class="vis">${drawn}</figure>${figures.length ? table(figures) : ''}`;
  else body = `<div class="pad top"><ul class="big">${figures.map(([k, v]) => `<li><b>${v}</b><span>${k}</span></li>`).join('')}</ul>`;
  return sheet('right', no, `${lane.name} project book`, `${body}
${c && c.note ? `<p class="note">${esc(c.note)}</p>` : ''}
${links.length ? `<p class="src">${links.map(([t, h]) => `${t}: <a href="${h}" target="_blank" rel="noopener noreferrer">${bare(h)}</a>`).join('<br>')}</p>` : ''}
</div>`);
}

function book(lane) {
  const ids = bookLanes[lane.id] || die(`no book order for lane ${lane.id}`);
  const picked = ids.map((id) => {
    const p = projects.find((x) => x.id === id) || die(`${lane.id}: unknown project ${id}`);
    if (!p.lanes.includes(lane.id)) die(`${id} is not in lane ${lane.id} in lanes.mjs`);
    return [p, spreads[id] || die(`no spread text for ${id}`)];
  });
  const foot = `${lane.name} project book`;
  const cover = sheet('cover', 1, foot, `<div class="pad">
<p class="meta"><span>Project book</span><span>${lane.name}</span></p>
<h1>${P.name}</h1>
<p class="stand">${lane.pitch}</p>
<p class="stand">Management Information Systems, University of Washington Bothell. I graduate in June 2027 and I am looking for a full-time ${seeking[lane.id] || die(`no seeking line for ${lane.id}`)} role.</p>
<p class="src">${P.email}<br><a href="${SITE}/portfolio/#${lane.id}" target="_blank" rel="noopener noreferrer">tarangj.com</a><br><a href="${P.linkedin}" target="_blank" rel="noopener noreferrer">${bare(P.linkedin)}</a></p>
</div>`);
  const resume = sheet('slot', 2, foot, `<div class="pad"><p class="meta"><span>Resume</span><span>${lane.name}</span></p><p class="stand">This page is replaced by the ${lane.name} resume when the PDF is built.</p></div>`);
  const contents = sheet('contents', 3, foot, `<div class="pad">
<p class="meta"><span>Contents</span><span>${lane.name}</span></p>
<h1>${picked.length} projects, two pages each</h1>
<p class="stand">The left page is why I did the work and what I decided along the way. The right page is the evidence: a picture of the work where I am allowed to show it, the figures, and where to check them.</p>
<p class="note built">I led the independent projects in this book and used AI coding tools to support the build.</p>
<ol class="toc">${picked.map(([p], i) => `<li><div><b>${p.title}</b><span>${p.org}</span></div><i>${4 + i * 2}</i></li>`).join('')}</ol>
</div>`);
  const pages = picked.flatMap(([p, s], i) => [leftPage(p, s, 4 + i * 2), rightPage(p, s, 5 + i * 2, lane)]);
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(P.short)} | ${lane.name} project book</title>
<meta name="description" content="${lane.name} project book: ${picked.length} projects, each with what I decided, why, and the proof.">
<meta name="robots" content="noindex">
<link rel="stylesheet" href="${FONT}">
<link rel="stylesheet" href="book.css">
</head>
<body style="--hue:var(--${lane.hue})" data-pages="${3 + pages.length}">
${[cover, resume, contents, ...pages].join('\n')}
<script>${FIT}</script>
</body>
</html>
`;
}

mkdirSync(new URL('book/', root), { recursive: true });
for (const lane of lanes) writeFileSync(new URL(`book/${lane.id}.html`, root), book(lane));
console.log(`built ${lanes.length} books: ${lanes.map((l) => `${l.id} (${3 + bookLanes[l.id].length * 2} pages)`).join(', ')}`);
