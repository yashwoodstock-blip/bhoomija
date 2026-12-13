import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const DIST = path.join(ROOT, 'dist');
const DATA_DIR = path.join(ROOT, 'src', 'content', 'data');

function fail(msg) {
  console.error(`VERIFICATION FAILED: ${msg}`);
  process.exitCode = 1;
}

if (!fs.existsSync(DIST)) {
  fail('dist/ directory does not exist. Run astro build first.');
  process.exit(1);
}

// 1. Verify exact item counts in structured data
function loadJson(file) {
  return JSON.parse(fs.readFileSync(path.join(DATA_DIR, file), 'utf8'));
}

const viewpoint = loadJson('viewpoint.json');
const worldview = loadJson('worldview.json');
const loveMoments = loadJson('love-moments.json');
const journeyParts = loadJson('journey-parts.json');
const journeyItems = loadJson('journey-items.json');
const departures = loadJson('departures.json');
const comparisons = loadJson('comparisons.json');
const exclusions = loadJson('exclusions.json');
const sources = loadJson('sources.json');
const commentaries = loadJson('commentaries.json');
const characters = loadJson('characters.json');
const stories = loadJson('stories.json');
const keyQuestions = loadJson('key-questions.json');
const glossary = loadJson('glossary.json');

const expectedCounts = [
  ['viewpoint', viewpoint.length, 12],
  ['worldview', worldview.length, 33],
  ['loveMoments', loveMoments.length, 32],
  ['journeyParts', journeyParts.length, 7],
  ['journeyItems', journeyItems.length, 63],
  ['departures', departures.length, 45],
  ['comparisons', comparisons.length, 22],
  ['exclusions', exclusions.length, 25],
  ['stories', stories.length, 8],
  ['characters', characters.length, 15],
  ['sources', sources.length, 17],
  ['commentaries (used)', commentaries.filter((c) => c.status === 'used').length, 12],
  ['commentaries (excluded)', commentaries.filter((c) => c.status === 'excluded').length, 3],
  ['keyQuestions', keyQuestions.length, 7],
];

for (const [name, actual, expected] of expectedCounts) {
  if (actual !== expected) {
    fail(`${name} count mismatch: expected ${expected}, got ${actual}`);
  }
}

// 2. Verify all foreign key IDs exist
const validIds = new Set([
  ...viewpoint.map((x) => x.id),
  ...worldview.map((x) => x.id),
  ...loveMoments.map((x) => x.id),
  ...journeyParts.map((x) => x.id),
  ...journeyItems.map((x) => x.id),
  ...departures.map((x) => x.id),
  ...comparisons.map((x) => x.id),
  ...exclusions.map((x) => x.id),
  ...sources.map((x) => x.id),
  ...commentaries.map((x) => x.id),
  ...characters.map((x) => x.id),
  ...stories.map((x) => x.id),
  ...glossary.map((x) => x.id),
]);
const validKqSlugs = new Set(keyQuestions.map((k) => k.slug));

function checkRefs(items, field, validSet, collectionName) {
  for (const item of items) {
    for (const ref of item[field] || []) {
      if (!validSet.has(ref)) {
        fail(`${collectionName} entry "${item.id}" references missing ${field}: "${ref}"`);
      }
    }
  }
}

checkRefs(worldview, 'journeyIds', validIds, 'worldview');
checkRefs(worldview, 'loveIds', validIds, 'worldview');
checkRefs(worldview, 'departureIds', validIds, 'worldview');
checkRefs(worldview, 'characterIds', validIds, 'worldview');
checkRefs(worldview, 'keyQuestionSlugs', validKqSlugs, 'worldview');

checkRefs(loveMoments, 'journeyIds', validIds, 'loveMoments');
checkRefs(loveMoments, 'worldviewIds', validIds, 'loveMoments');
checkRefs(loveMoments, 'characterIds', validIds, 'loveMoments');
checkRefs(loveMoments, 'departureIds', validIds, 'loveMoments');

checkRefs(journeyItems, 'partId' ? [] : [], validIds, 'journeyItems');
for (const j of journeyItems) {
  if (!validIds.has(j.partId)) fail(`journeyItem "${j.id}" references missing partId "${j.partId}"`);
}
checkRefs(journeyItems, 'worldviewIds', validIds, 'journeyItems');
checkRefs(journeyItems, 'loveIds', validIds, 'journeyItems');
checkRefs(journeyItems, 'departureIds', validIds, 'journeyItems');
checkRefs(journeyItems, 'storyIds', validIds, 'journeyItems');
checkRefs(journeyItems, 'characterIds', validIds, 'journeyItems');
checkRefs(journeyItems, 'keyQuestionSlugs', validKqSlugs, 'journeyItems');

checkRefs(departures, 'journeyIds', validIds, 'departures');
checkRefs(departures, 'keyQuestionSlugs', validKqSlugs, 'departures');

checkRefs(comparisons, 'journeyIds', validIds, 'comparisons');
checkRefs(comparisons, 'departureIds', validIds, 'comparisons');
checkRefs(comparisons, 'keyQuestionSlugs', validKqSlugs, 'comparisons');

checkRefs(characters, 'journeyIds', validIds, 'characters');
checkRefs(characters, 'keyQuestionSlugs', validKqSlugs, 'characters');

checkRefs(stories, 'journeyIds', validIds, 'stories');
checkRefs(keyQuestions, 'journeyIds', validIds, 'keyQuestions');
checkRefs(keyQuestions, 'departureIds', validIds, 'keyQuestions');

// 3. Parse coverage.md and verify every non-internal ID is present in built HTML on its destination route
const coverageMd = fs.readFileSync(path.join(ROOT, 'coverage.md'), 'utf8');
const coverageRows = [];
for (const line of coverageMd.split(/\r?\n/)) {
  const m = line.match(/^\|\s*`([^`]+)`\s*\|\s*[^|]+\|\s*([^|]+?)\s*\|/);
  if (!m) continue;
  const id = m[1].trim();
  const destCell = m[2].trim();
  if (id === 'ID') continue;
  coverageRows.push({ id, destCell });
}

if (coverageRows.length === 0) {
  fail('No IDs parsed from coverage.md');
}

function routeToDistHtml(route) {
  const clean = route.replace(/`/g, '').trim();
  if (clean === '/') return path.join(DIST, 'index.html');
  const trimmed = clean.replace(/^\/|\/$/g, '');
  return path.join(DIST, trimmed, 'index.html');
}

const htmlCache = new Map();
function getHtml(filePath) {
  if (!htmlCache.has(filePath)) {
    if (!fs.existsSync(filePath)) return null;
    htmlCache.set(filePath, fs.readFileSync(filePath, 'utf8'));
  }
  return htmlCache.get(filePath);
}

// Check individual coverage IDs mapped to concrete pages
const numericOrItemRegex = /^(vp|wv|lr|jr|dep|cmp|exc|st|ch|src|com-used|com-excl|an)-\d+$|^an-quote$|^jr-part-\d+$/;
for (const row of coverageRows) {
  if (row.destCell === 'internal') continue;
  if (!numericOrItemRegex.test(row.id)) continue;

  const firstRoute = row.destCell.split(',')[0].trim();
  const htmlPath = routeToDistHtml(firstRoute);
  const html = getHtml(htmlPath);
  if (!html) {
    fail(`Missing HTML output for route "${firstRoute}" (coverage ID "${row.id}")`);
    continue;
  }
  const domId = row.id.startsWith('jr-part-') ? row.id.replace('jr-part-', 'part-') : row.id;
  if (!html.includes(`id="${domId}"`)) {
    fail(`Coverage ID "${row.id}" (expected id="${domId}") not rendered on ${firstRoute}`);
  }
}

// 4. Verify zero leaked private files, VERIFY markers, checking remarks, or production jargon in dist/
const forbiddenHtmlFiles = ['coverage.md', 'verify-list.md', 'Bhoomija_Final_Bible.md'];
for (const f of forbiddenHtmlFiles) {
  if (fs.existsSync(path.join(DIST, f))) {
    fail(`Private file "${f}" leaked into dist/`);
  }
}

const bannedPatterns = [
  { label: 'VERIFY marker', regex: /\bVERIFY\b/ },
  { label: 'confirmed in text', regex: /confirmed in text/i },
  { label: 'confirmed through the Tamil', regex: /confirmed through the Tamil/i },
  { label: 'to be checked', regex: /to be checked/i },
  { label: 'read in part', regex: /read in part/i },
  { label: 'read in summary', regex: /read in summary/i },
  { label: 'partly confirmed', regex: /partly confirmed/i },
  { label: 'Claude reference', regex: /\bClaude\b/ },
  { label: 'FULL tier label', regex: />\s*FULL\s*</ },
  { label: 'SHORT tier label', regex: />\s*SHORT\s*</ },
  { label: 'MENTION tier label', regex: />\s*MENTION\s*</ },
  { label: 'JUMP tier label', regex: />\s*JUMP\s*</ },
  { label: 'Check copyright increments', regex: /Check copyright increments/i },
  { label: 'verified claim', regex: /\bverified\b/i },
];

function walkHtml(dir) {
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walkHtml(full));
    else if (entry.name.endsWith('.html')) out.push(full);
  }
  return out;
}

const allHtmlFiles = walkHtml(DIST);
for (const file of allHtmlFiles) {
  const raw = fs.readFileSync(file, 'utf8');
  // Strip <script> and <style> before text-level checks
  const textOnly = raw
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, ' ');
  for (const pat of bannedPatterns) {
    if (pat.regex.test(textOnly)) {
      fail(`Forbidden text (${pat.label}) found in ${path.relative(DIST, file)}`);
    }
  }
  // Check every internal href resolves to a real dist file
  const rawBase = (process.env.SITE_BASE || '').replace(/\/$/, '');
  const hrefMatches = raw.matchAll(/href="(\/[^"#?]*)(?:#[^"]*)?"/g);
  for (const hm of hrefMatches) {
    let target = hm[1];
    if (rawBase && target.startsWith(rawBase)) {
      target = target.slice(rawBase.length) || '/';
    }
    if (target.startsWith('/pagefind/') || target === '/favicon.svg') continue;
    const candidate = target === '/'
      ? path.join(DIST, 'index.html')
      : path.join(DIST, target.replace(/^\/|\/$/g, ''), 'index.html');
    const directCandidate = path.join(DIST, target.replace(/^\//, ''));
    if (!fs.existsSync(candidate) && !fs.existsSync(directCandidate)) {
      fail(`Broken internal href "${target}" in ${path.relative(DIST, file)}`);
    }
  }
}

if (process.exitCode) {
  process.exit(process.exitCode);
} else {
  console.log(`Verification passed: ${coverageRows.length} coverage entries checked, ${allHtmlFiles.length} HTML files scanned, zero leaks, zero broken internal links.`);
}
