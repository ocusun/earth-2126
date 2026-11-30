import assert from 'node:assert/strict';
import { readFile, stat, readdir } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';
import { categories, destinations, facilities } from '../js/content.js';
import { messages } from '../js/i18n.js';
import { resolveRoute, destinationHref, visibleDestinations, clampSpace } from '../js/state.js';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
let checks = 0;
function check(name, verify) { verify(); checks++; console.log(`PASS ${name}`); }
const sorted = array => [...array].sort();
const placeholders = value => sorted([...value.matchAll(/\{(\w+)\}/g)].map(match => match[1]));

check('EN/KO keys and placeholders match', () => {
  assert.deepEqual(sorted(Object.keys(messages.en)), sorted(Object.keys(messages.ko)));
  for (const key of Object.keys(messages.en)) {
    assert.ok(messages.en[key].trim() && messages.ko[key].trim(), key);
    assert.deepEqual(placeholders(messages.en[key]), placeholders(messages.ko[key]), key);
  }
});

check('Catalog IDs, translated content and categories are valid', () => {
  assert.equal(new Set(destinations.map(d => d.id)).size, destinations.length);
  assert.equal(new Set(categories).size, categories.length);
  for (const d of destinations) {
    assert.match(d.id, /^[a-z0-9-]+$/);
    assert.ok(categories.includes(d.category), d.id);
    assert.ok(['preview', 'planned'].includes(d.status), d.id);
    assert.ok(d.summary.en && d.summary.ko, d.id);
    if (d.status === 'preview') {
      assert.ok(facilities[d.id] && d.hero && d.imageAlt.en && d.imageAlt.ko, d.id);
      assert.ok(d.imageWidth > 0 && d.imageHeight > 0, `${d.id} image dimensions`);
    }
  }
});

check('Every category filters the expected catalog', () => {
  assert.equal(visibleDestinations('all').length, destinations.length);
  for (const category of categories) {
    assert.deepEqual(visibleDestinations(category), destinations.filter(d => d.category === category));
    assert.ok(visibleDestinations(category).length, category);
  }
  assert.deepEqual(visibleDestinations('unknown'), []);
});

check('Original links and direct facility links resolve', () => {
  for (const hash of ['', '#', '#home', '#explore', '#vision', '#main']) assert.equal(resolveRoute(hash).view, 'home');
  for (const hash of ['#abyss', '#tour', '#design', '#tech', '#destination/abyss', '#destination/abyss/tour']) {
    assert.equal(resolveRoute(hash).view, 'facility', hash);
    assert.equal(resolveRoute(hash).id, 'abyss');
  }
  assert.equal(destinationHref('abyss', 'tour'), '#tour');
  assert.equal(destinationHref('future-test', 'tour'), '#destination/future-test/tour');
  for (const d of destinations.filter(d => d.status === 'preview')) assert.equal(resolveRoute(destinationHref(d.id)).id, d.id);
});

check('Unknown and planned pages show a recovery page', () => {
  for (const hash of ['#unknown', '#destination/aeris', '#destination/../abyss', '#destination/%3Cscript%3E', '#destination/abyss/invalid']) {
    assert.equal(resolveRoute(hash).view, 'not-found', hash);
  }
});

check('Facility presentation, spaces and technology data are complete', () => {
  for (const [id, facility] of Object.entries(facilities)) {
    assert.equal(facility.id, id);
    assert.ok(facility.spaces.length);
    assert.equal(new Set(facility.spaces.map(s => s.id)).size, facility.spaces.length);
    for (const [key, value] of Object.entries(facility.presentation)) {
      if (key.endsWith('Key')) assert.ok(messages.en[value] && messages.ko[value], value);
    }
    for (const stat of facility.presentation.stats) assert.ok(messages.en[stat.labelKey] && messages.ko[stat.labelKey]);
    for (const space of facility.spaces) {
      assert.ok(space.name.en && space.name.ko && space.description.en && space.description.ko);
      if (facility.diagram === 'abyss-ring') assert.ok(Number.isInteger(space.zone) && space.zone >= 0 && space.zone <= 3);
    }
    for (const tech of facility.technologies) for (const field of ['name', 'current', 'speculative']) assert.ok(tech[field].en && tech[field].ko);
  }
  assert.equal(facilities.abyss.spaces.length, 5);
  assert.equal(facilities.abyss.technologies.length, 3);
});

check('Tour boundaries remain inside the facility', () => {
  const total = facilities.abyss.spaces.length;
  assert.equal(clampSpace(-1, total), 0);
  assert.equal(clampSpace(999, total), total - 1);
  for (let i = 0; i < total; i++) assert.equal(clampSpace(i, total), i);
});

// Exercise the same generic route with a newly registered facility.
check('A future facility can be registered without editing the router', () => {
  const sample = { ...destinations[0], id: 'test-future-facility' };
  destinations.push(sample);
  facilities[sample.id] = { ...facilities.abyss, id: sample.id };
  try {
    assert.equal(resolveRoute(destinationHref(sample.id)).id, sample.id);
    assert.equal(resolveRoute(destinationHref(sample.id, 'tour')).anchor, 'tour');
  } finally { destinations.pop(); delete facilities[sample.id]; }
});

const html = await readFile(join(root, 'index.html'), 'utf8');
check('Published entry uses relative asset URLs', () => {
  assert.ok(html.includes('name="viewport"') && html.includes('name="description"'));
  for (const match of html.matchAll(/(?:src|href)="([^"]+)"/g)) {
    assert.ok(!match[1].startsWith('/') && !match[1].includes('C:'), match[1]);
  }
});
for (const match of html.matchAll(/(?:src|href)="((?:assets|css|js)\/[^"?]+)"/g)) {
  assert.ok((await stat(join(root, match[1]))).isFile(), `Missing ${match[1]}`);
}
for (const file of ['abyss-hero.webp', 'abyss-hero-640.webp', 'abyss-hero-1024.webp']) {
  const info = await stat(join(root, 'assets', file));
  assert.ok(info.size > 0 && info.size < 500_000, `${file} image budget`);
}
console.log('PASS HTML references and responsive image files exist'); checks++;

for (const file of [...(await readdir(join(root, 'js'))).map(name => join('js', name)), 'scripts/build.mjs', 'scripts/serve.mjs']) {
  const result = spawnSync(process.execPath, ['--check', join(root, file)], { encoding: 'utf8' });
  assert.equal(result.status, 0, `${file}\n${result.stderr}`);
}
console.log('PASS JavaScript syntax'); checks++;
console.log(`${checks} checks passed. Browser behavior and visual checks must be recorded separately.`);
