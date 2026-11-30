import { categories, destinations, facilities } from './content.js';
import { messages } from './i18n.js?v=1.1.1';
import { art } from './art.js';
import { resolveRoute, destinationHref, visibleDestinations, clampSpace } from './state.js';

const app = document.getElementById('app');
const languageButton = document.getElementById('lang');
const announcer = document.getElementById('announcer');
let language = 'en';
try { language = localStorage.getItem('earth2126-lang') === 'ko' ? 'ko' : 'en'; } catch { /* Storage is optional. */ }
let category = 'all';
let route = resolveRoute(location.hash);
const selectedSpaces = new Map();
const escape = value => String(value ?? '').replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
const localized = value => value?.[language] ?? value?.en ?? '';
const t = (key, values = {}) => (messages[language][key] ?? messages.en[key] ?? key)
  .replace(/\{(\w+)\}/g, (match, key) => values[key] ?? match);
const text = (key, values) => escape(t(key, values));
const resultsLabel = count => t(count === 1 ? 'resultsOne' : 'results', { count });
const title = key => t(key).split('<br>').map(escape).join('<br>');
const primaryDestination = destinations.find(d => d.id === 'abyss');
const currentFacility = () => facilities[route.id];
const currentSpaceIndex = () => selectedSpaces.get(route.id) ?? 0;

function imageMarkup(destination, className, { hero = false, sizes = '100vw' } = {}) {
  if (!destination.hero) return '';
  const responsive = destination.id === 'abyss'
    ? 'srcset="assets/abyss-hero-640.webp 640w, assets/abyss-hero-1024.webp 1024w, assets/abyss-hero.webp 1672w"' : '';
  return `<img class="${className}" src="${escape(destination.hero)}" ${responsive} sizes="${sizes}"
    alt="${hero ? '' : escape(localized(destination.imageAlt) || t('imageAlt'))}" ${hero ? 'aria-hidden="true"' : ''}
    width="${destination.imageWidth || 1672}" height="${destination.imageHeight || 941}" loading="${hero ? 'eager' : 'lazy'}" decoding="async" ${hero ? 'fetchpriority="high"' : ''}>
    <p class="image-fallback" hidden>${text('imageFallback')}</p>`;
}

function hero(destination = primaryDestination, facility = null) {
  const copy = facility?.presentation;
  return `<section class="hero ${facility ? 'detail' : ''}">
    ${imageMarkup(destination, 'hero-image', { hero: true })}
    <div class="hero-inner">
      <div class="eyebrow">${text(copy?.heroTagKey || 'heroTag')}</div>
      <h1 id="page-title" tabindex="-1">${title(copy?.heroTitleKey || 'heroTitle')}</h1>
      <p>${text(copy?.heroTextKey || 'heroText')}</p>
      <div class="actions">
        <a class="button primary" href="${facility ? destinationHref(destination.id, 'tour') : '#explore'}">${text(facility ? 'tourCTA' : 'heroCTA')} <span aria-hidden="true">↗</span></a>
        <a class="button" href="${facility ? '#explore' : '#abyss'}">${text(facility ? 'back' : 'heroSecond')}</a>
      </div>
      <div class="hero-meta">${copy ? (copy.editionKey ? text(copy.editionKey) : escape(destination.name)) : text('edition')}<br>${text('fictionalFuture')}</div>
    </div>
  </section>`;
}

function cards() {
  return visibleDestinations(category).map(destination => {
    const available = destination.status === 'preview' && Boolean(facilities[destination.id]);
    return `<article class="tile ${available ? 'feature' : ''}" data-destination="${escape(destination.id)}">
      <div class="tile-visual">${destination.hero ? imageMarkup(destination, 'tile-image', { sizes: '(max-width: 760px) 90vw, 60vw' }) : art(destination.art)}</div>
      <div class="tile-body">
        <div class="status">${text(destination.category)} / ${text(available ? 'preview' : 'planned')}</div>
        <h3>${escape(destination.name)}</h3><p>${escape(localized(destination.summary))}</p>
        ${available ? `<a href="${destinationHref(destination.id)}" class="button">${text('enter')} <span class="sr-only">${escape(destination.name)}</span> <span aria-hidden="true">↗</span></a>` : `<span class="status">${text('upcoming')}</span>`}
      </div>
    </article>`;
  }).join('');
}

function home() {
  return `${hero()}
    <section class="wrap" id="explore" aria-labelledby="explore-title">
      <div class="sectionhead"><div><div class="eyebrow">${text('collection')}</div><h2 id="explore-title" tabindex="-1">${text('collectionTitle')}</h2></div><p>${text('collectionText')}</p></div>
      <div class="filters" role="group" aria-label="${text('filterLabel')}">
        ${['all', ...categories].map(key => `<button type="button" data-filter="${key}" aria-pressed="${category === key}" aria-controls="cards">${text(key)}</button>`).join('')}
      </div>
      <p class="results" id="results" role="status" aria-live="polite" aria-atomic="true">${escape(resultsLabel(visibleDestinations(category).length))}</p>
      <div class="cards" id="cards">${cards()}</div>
    </section>
    <section class="wrap sectionline" id="vision" aria-labelledby="vision-title">
      <div class="split"><div><div class="eyebrow">${text('visionTag')}</div><h2 id="vision-title" tabindex="-1">${text('visionTitle')}</h2></div>
      <div><p>${text('visionText')}</p><br><p>${text('visionText2')}</p></div></div><div class="notice">${text('note')}</div>
    </section>`;
}

function diagram(active) {
  const segments = [
    '<rect x="118" y="17" width="84" height="33" rx="15"/>',
    '<path d="M103 45Q30 52 37 105Q43 133 100 151L116 121Q64 112 68 90Q72 70 112 69Z"/>',
    '<path d="M218 45Q290 52 283 105Q277 133 220 151L204 121Q256 112 252 90Q248 70 208 69Z"/>',
    '<path d="M102 149Q160 177 218 149L204 122Q160 141 116 122Z"/>'
  ];
  return `<svg viewBox="0 0 320 190" role="img" aria-label="${text('concept')}">
    <ellipse cx="160" cy="96" rx="110" ry="59" fill="none" stroke="#4c6972" stroke-width="10"/>
    ${segments.map((shape, index) => `<g fill="${active === index ? '#d8b27b' : '#3e606b'}" stroke="${active === index ? '#f6e0bd' : '#8ba4ac'}" stroke-width="1.3">${shape}</g>`).join('')}
    <text x="160" y="100" text-anchor="middle" font-size="10" fill="#b4c9cc" letter-spacing="2">${text('openOcean')}</text>
  </svg>`;
}

function tourContent(facility) {
  const selected = facility.spaces[currentSpaceIndex()];
  return `${facility.diagram === 'abyss-ring' ? `<div class="diagram">${diagram(selected.zone)}</div>` : ''}
    <div class="eyebrow">${text('concept')}</div><h3 id="space-title">${escape(localized(selected.name))}</h3><p>${escape(localized(selected.description))}</p>`;
}

function facilityPage() {
  const destination = destinations.find(d => d.id === route.id);
  const facility = currentFacility();
  const copy = facility.presentation;
  const index = currentSpaceIndex();
  return `${hero(destination, facility)}
    <section class="wrap" id="design" aria-labelledby="design-title"><div class="split">
      <div><div class="eyebrow">${text(copy.designTagKey)}</div><h2 id="design-title" tabindex="-1">${text(copy.designTitleKey)}</h2><p>${text(copy.designTextKey)}</p>
      <div class="stats">${copy.stats.map(stat => `<div><strong>${escape(stat.value)}</strong><small>${text(stat.labelKey)}</small></div>`).join('')}</div></div>
      <figure class="image-frame">${imageMarkup(destination, 'fullimg', { sizes: '(max-width: 760px) 90vw, 45vw' })}</figure>
    </div></section>
    <section class="wrap sectionline" id="tour" aria-labelledby="tour-title">
      <div class="eyebrow">${text('tourTag', { count: String(facility.spaces.length).padStart(language === 'en' ? 2 : 1, '0') })}</div>
      <h2 id="tour-title" tabindex="-1">${text(copy.tourTitleKey || 'tourTitle')}</h2><p>${text(copy.tourTextKey || 'tourText')}</p>
      <div class="tour-layout"><div class="tour-list" role="group" aria-label="${text('spacesLabel')}">
        ${facility.spaces.map((space, index) => `<button type="button" data-space="${index}" aria-pressed="${currentSpaceIndex() === index}" aria-controls="tour-panel"><span class="space-number" aria-hidden="true">${String(index + 1).padStart(2, '0')}</span>${escape(localized(space.name))}<span aria-hidden="true">↗</span></button>`).join('')}
      </div>
      <div class="tour-panel" id="tour-panel" role="region" aria-label="${text('tourRegion')}">
        <div class="tour-content" id="tour-content">${tourContent(facility)}</div>
        <div class="actions tour-controls">
          <button type="button" data-step="-1" aria-disabled="${index === 0}"><span aria-hidden="true">← </span>${text('prev')}</button>
          <button type="button" data-step="1" aria-disabled="${index === facility.spaces.length - 1}">${text('next')}<span aria-hidden="true"> →</span></button>
        </div>
      </div></div>
    </section>
    <section class="wrap sectionline" id="tech" aria-labelledby="tech-title">
      <div class="eyebrow">${text('techTag')}</div><h2 id="tech-title" tabindex="-1">${text(copy.techTitleKey || 'techTitle')}</h2><p>${text(copy.techTextKey || 'techText')}</p>
      <div class="tech-grid">${facility.technologies.map(tech => `<article class="tech"><h3>${escape(localized(tech.name))}</h3><div class="label now">${text('now')}</div><p>${escape(localized(tech.current))}</p><div class="future"><div class="label">${text('future')}</div><p>${escape(localized(tech.speculative))}</p></div></article>`).join('')}</div>
      <div class="notice">${text('note')}</div>
    </section>
    <section class="wrap sectionline" id="cinema" aria-labelledby="cinema-title"><div class="eyebrow">${text('cinemaTag')}</div><h2 id="cinema-title" tabindex="-1">${text(copy.cinemaTitleKey || 'cinemaTitle')}</h2><p>${text(copy.cinemaTextKey || 'cinemaText')}</p><div class="notice">${text(copy.statusKey || 'status')}</div></section>`;
}

function notFound() {
  return `<section class="wrap not-found"><div class="eyebrow">EARTH 2126 / 404</div><h1 id="page-title" tabindex="-1">${text('notFoundTitle')}</h1><p>${text('notFoundText')}</p><div class="actions"><a class="button primary" href="#explore">${text('returnHome')}</a></div></section>`;
}

function updateChrome() {
  document.documentElement.lang = language;
  document.querySelectorAll('[data-t]').forEach(element => { element.textContent = t(element.dataset.t); });
  document.querySelectorAll('[data-aria]').forEach(element => { element.setAttribute('aria-label', t(element.dataset.aria)); });
  languageButton.textContent = language === 'en' ? 'EN / 한국어' : '한국어 / EN';
  const destination = destinations.find(d => d.id === route.id);
  document.title = route.view === 'facility' ? t('pageFacilityTitle', { name: destination.name }) :
    route.view === 'not-found' ? `${t('notFoundTitle')} — EARTH 2126` : t('pageHomeTitle');
  document.querySelector('meta[name="description"]').content = route.view === 'facility'
    ? t(currentFacility().presentation.heroTextKey) : t('metaDescription');
  document.querySelectorAll('nav a').forEach(link => {
    const active = link.hash === '#abyss' ? route.view === 'facility' && route.id === 'abyss' : link.hash === location.hash;
    if (active) link.setAttribute('aria-current', 'page'); else link.removeAttribute('aria-current');
  });
}

function observeImages() {
  app.querySelectorAll('img').forEach(image => {
    const failed = () => { image.hidden = true; image.nextElementSibling.hidden = false; };
    image.addEventListener('error', failed, { once: true });
    if (image.complete && image.naturalWidth === 0) failed();
  });
}

function go({ focus = true } = {}) {
  const anchor = route.anchor;
  const target = ['home', 'main'].includes(anchor) ? document.getElementById('page-title') :
    document.getElementById(`${anchor}-title`);
  if (focus && target) target.focus({ preventScroll: true });
  if (['home', 'main'].includes(anchor)) window.scrollTo({ top: 0, behavior: 'instant' });
  else document.getElementById(anchor)?.scrollIntoView({ block: 'start' });
}

function render({ navigate = true, focus = true } = {}) {
  route = resolveRoute(location.hash);
  updateChrome();
  app.innerHTML = `<div class="view">${route.view === 'facility' ? facilityPage() : route.view === 'home' ? home() : notFound()}</div>`;
  observeImages();
  if (navigate) go({ focus });
}

function setSpace(index) {
  const facility = currentFacility();
  if (!facility?.spaces.length) return;
  index = clampSpace(index, facility.spaces.length);
  selectedSpaces.set(route.id, index);
  document.getElementById('tour-content').innerHTML = tourContent(facility);
  document.querySelectorAll('[data-space]').forEach(button => button.setAttribute('aria-pressed', String(Number(button.dataset.space) === index)));
  document.querySelector('[data-step="-1"]').setAttribute('aria-disabled', String(index === 0));
  document.querySelector('[data-step="1"]').setAttribute('aria-disabled', String(index === facility.spaces.length - 1));
  // Controls are retained so repeated keyboard activation keeps its focus.
  announcer.textContent = t('selection', { name: localized(facility.spaces[index].name), index: index + 1, total: facility.spaces.length });
}

app.addEventListener('click', event => {
  const button = event.target.closest('button');
  if (!button || button.getAttribute('aria-disabled') === 'true') return;
  if (button.dataset.filter) {
    category = button.dataset.filter;
    document.querySelectorAll('[data-filter]').forEach(item => item.setAttribute('aria-pressed', String(item.dataset.filter === category)));
    document.getElementById('cards').innerHTML = cards();
    document.getElementById('results').textContent = resultsLabel(visibleDestinations(category).length);
    observeImages();
  }
  if (button.dataset.space !== undefined) setSpace(Number(button.dataset.space));
  if (button.dataset.step) setSpace(currentSpaceIndex() + Number(button.dataset.step));
});

languageButton.addEventListener('click', () => {
  const y = window.scrollY;
  language = language === 'en' ? 'ko' : 'en';
  try { localStorage.setItem('earth2126-lang', language); } catch { /* Continue without persistence. */ }
  render({ navigate: false });
  window.scrollTo({ top: y, behavior: 'instant' });
});

document.querySelector('.skip-link').addEventListener('click', event => {
  event.preventDefault();
  document.getElementById('main').focus();
});
document.addEventListener('click', event => {
  const link = event.target.closest('a[href^="#"]');
  if (link && link.hash === location.hash && !event.defaultPrevented) { event.preventDefault(); go(); }
});
window.addEventListener('hashchange', () => render());
if ('ResizeObserver' in window) {
  new ResizeObserver(entries => document.documentElement.style.setProperty('--header-height', `${Math.ceil(entries[0].contentRect.height)}px`)).observe(document.querySelector('header'));
}
render({ focus: false });
