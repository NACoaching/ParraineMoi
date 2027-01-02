import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const root = path.join(__dirname, '..');
const outDir = path.join(root, 'out');

const PBN_DOMAINS = [
  'coin-creatif.com',
  'tonideecadeau.com',
  'grain-et-tasse.com',
  'teletravail-confort.com',
  'lecoindelair.com',
  'lecoindusommeil.com',
  'hydraclair.com',
  'verifmoteur.com',
  'na-coaching.com',
];

function walk(dir, files = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p, files);
    else files.push(p);
  }
  return files;
}

function decodeHtml(s) {
  return s
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#x27;|&#39;|&apos;/g, "'")
    .replace(/&#x2F;/g, '/')
    .replace(/&nbsp;/g, ' ');
}

function stripNextFlight(html) {
  return html.replace(/<script[^>]*>self\.__next_f\.push[\s\S]*?<\/script>/g, '');
}

if (!fs.existsSync(outDir)) {
  console.error('ERROR: out/ does not exist. Run rm -rf out && npx next build --webpack first.');
  process.exit(1);
}

const allOutFiles = walk(outDir);
const htmlFiles = allOutFiles.filter(
  (f) => f.endsWith('.html') && !/ \d+\.html$/.test(f)
);
const dupHtmlFiles = allOutFiles.filter((f) => / \d+\.html$/.test(f));

const validRoutes = new Set(['/p', '/e']);
for (const f of htmlFiles) {
  const rel = path.relative(outDir, f);
  if (rel === 'index.html') validRoutes.add('/');
  else if (rel === '404.html' || rel === '_not-found.html') continue;
  else if (rel.endsWith('/index.html')) validRoutes.add('/' + rel.slice(0, -11));
  else if (rel.endsWith('.html')) validRoutes.add('/' + rel.slice(0, -5));
}
for (const f of allOutFiles) {
  validRoutes.add('/' + path.relative(outDir, f));
}

const redirects = new Map();
const redirectsPath = path.join(root, 'public/_redirects');
if (fs.existsSync(redirectsPath)) {
  for (const line of fs.readFileSync(redirectsPath, 'utf8').split('\n')) {
    const t = line.trim();
    if (!t || t.startsWith('#')) continue;
    const parts = t.split(/\s+/);
    if (parts.length >= 2) redirects.set(parts[0], parts[1]);
  }
}

const sitemapXml = fs.readFileSync(path.join(outDir, 'sitemap.xml'), 'utf8');
const sitemapPaths = new Set(
  [...sitemapXml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => {
    const p = m[1].replace('https://codes-de-parrainages.com', '');
    return p === '' ? '/' : p;
  })
);

const errors = [];
const warnings = [];

if (dupHtmlFiles.length > 0) {
  errors.push(`${dupHtmlFiles.length} duplicate * 2.html / * 3.html files in out/`);
}

for (const [from, to] of redirects.entries()) {
  if (redirects.has(to)) errors.push(`Redirect chain: ${from} -> ${to}`);
  if (!validRoutes.has(to)) errors.push(`Broken redirect target: ${from} -> ${to}`);
}

for (const sp of sitemapPaths) {
  const norm = sp.length > 1 && sp.endsWith('/') ? sp.slice(0, -1) : sp;
  if (redirects.has(norm)) errors.push(`Redirected URL in sitemap: ${sp}`);
  else if (!validRoutes.has(norm)) errors.push(`404 URL in sitemap: ${sp}`);
}

for (const f of walk(path.join(root, 'public'))) {
  const stat = fs.statSync(f);
  if (stat.size > 150 * 1024) {
    warnings.push(`Asset > 150 Ko: ${path.relative(root, f)} (${(stat.size / 1024).toFixed(1)} Ko)`);
  }
}

const titlesSeen = new Map();
const metasSeen = new Map();

for (const f of htmlFiles) {
  const rel = path.relative(outDir, f);
  const route =
    rel === 'index.html'
      ? '/'
      : rel.endsWith('/index.html')
        ? '/' + rel.slice(0, -11)
        : '/' + rel.slice(0, -5);
  if (route === '/404' || route === '/_not-found') continue;

  const html = stripNextFlight(fs.readFileSync(f, 'utf8'));
  const robotsMatch = html.match(/<meta[^>]*name="robots"[^>]*content="([^"]+)"/i);
  const isNoindex = robotsMatch && robotsMatch[1].toLowerCase().includes('noindex');

  if (isNoindex && sitemapPaths.has(route)) {
    errors.push(`Noindex page in sitemap.xml: ${route}`);
  }
  if (!isNoindex && !sitemapPaths.has(route)) {
    warnings.push(`Indexable page missing from sitemap.xml: ${route}`);
  }

  const canonMatch = html.match(/<link[^>]*rel="canonical"[^>]*href="([^"]+)"/i);
  if (!canonMatch && !isNoindex) errors.push(`Missing canonical: ${route}`);

  const titleMatch = html.match(/<title>([^<]*)<\/title>/i);
  if (titleMatch) {
    const t = decodeHtml(titleMatch[1]).trim();
    if (/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/u.test(t)) {
      errors.push(`Emoji/symbol in <title> on ${route}: ${t}`);
    }
    if (t.length > 65) warnings.push(`<title> > 65 chars on ${route} (${t.length})`);
    if (titlesSeen.has(t)) errors.push(`Duplicate <title>: ${route} & ${titlesSeen.get(t)}`);
    titlesSeen.set(t, route);
  }

  const metaMatch = html.match(/<meta[^>]*name="description"[^>]*content="([^"]*)"/i);
  if (!metaMatch) errors.push(`Missing meta description: ${route}`);
  else {
    const m = decodeHtml(metaMatch[1]).trim();
    if (m.length < 110 || m.length > 165) {
      warnings.push(`Meta description length ${m.length} on ${route}`);
    }
    if (metasSeen.has(m)) errors.push(`Duplicate meta description: ${route} & ${metasSeen.get(m)}`);
    metasSeen.set(m, route);
  }

  const h1s = [...html.matchAll(/<h1[^>]*>/gi)];
  if (h1s.length !== 1) errors.push(`Expected 1 <h1> on ${route}, got ${h1s.length}`);

  if (!html.includes('src="/p"') && !html.includes('src="/p.js"') && !html.includes('data-site=')) {
    errors.push(`Missing first-party Outcliq tracker on ${route}`);
  }
  if (html.includes('vercel.app/tracker.js')) {
    errors.push(`Third-party tracker URL on ${route}`);
  }

  for (const d of PBN_DOMAINS) {
    if (html.toLowerCase().includes(d)) errors.push(`Cross-network PBN mention (${d}) on ${route}`);
  }

  for (const b of html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi)) {
    try {
      const str = JSON.stringify(JSON.parse(b[1]));
      if (str.includes('FinancialService') || str.includes('AggregateRating')) {
        errors.push(`Forbidden JSON-LD type on ${route}`);
      }
    } catch {
      errors.push(`Invalid JSON-LD on ${route}`);
    }
  }

  for (const l of html.matchAll(/<a\s+([^>]+)>/gi)) {
    const attrs = l[1];
    const hrefMatch = attrs.match(/href="([^"]+)"/i);
    if (!hrefMatch) continue;
    const href = hrefMatch[1];
    if (href.startsWith('mailto:') || href.startsWith('tel:') || href.startsWith('#')) continue;
    if (href.startsWith('/') || href.startsWith('https://codes-de-parrainages.com')) {
      let target = href.replace('https://codes-de-parrainages.com', '').split('#')[0].split('?')[0];
      if (target === '') target = '/';
      if (target.length > 1 && target.endsWith('/')) target = target.slice(0, -1);
      if (redirects.has(target)) errors.push(`Internal link to redirect on ${route}: ${href}`);
      else if (!validRoutes.has(target)) errors.push(`Broken internal link on ${route}: ${href}`);
    } else if (href.startsWith('http') && !href.includes('api.whatsapp.com')) {
      const relMatch = attrs.match(/rel="([^"]+)"/i);
      const rel = (relMatch ? relMatch[1] : '').toLowerCase();
      const official = /(impots\.gouv|cloudflare|service-public|economie\.gouv|acpr|amf-france|anj\.fr|cnil\.fr)/i.test(href);
      if (!official && (!rel.includes('nofollow') || !rel.includes('sponsored'))) {
        errors.push(`External referral link missing nofollow sponsored on ${route}: ${href}`);
      }
    }
  }
}

console.log(`Audited ${htmlFiles.length} HTML pages (${sitemapPaths.size} sitemap URLs, ${redirects.size} redirects).`);
if (warnings.length > 0) {
  console.log(`\nWarnings (${warnings.length}):`);
  for (const w of warnings) console.log(`  - ${w}`);
}
if (errors.length > 0) {
  console.error(`\nErrors (${errors.length}):`);
  for (const e of errors) console.error(`  - ${e}`);
  process.exit(1);
}
console.log('0 errors — Compliance & Crawl OK!');
