import { destinations, facilities } from './content.js';

export function resolveRoute(hash = '') {
  const path = hash.replace(/^#\/?/, '');
  if (['', 'home', 'explore', 'vision', 'main'].includes(path)) {
    return { view: 'home', anchor: path || 'home' };
  }
  if (['abyss', 'tour', 'design', 'tech', 'cinema'].includes(path)) {
    return { view: 'facility', id: 'abyss', anchor: path === 'abyss' ? 'home' : path };
  }
  const match = /^destination\/([a-z0-9-]+)(?:\/(tour|design|tech|cinema))?$/.exec(path);
  if (match && destinations.some(d => d.id === match[1] && d.status === 'preview') && facilities[match[1]]) {
    return { view: 'facility', id: match[1], anchor: match[2] || 'home' };
  }
  return { view: 'not-found', anchor: 'home' };
}

export function destinationHref(id, section = '') {
  if (id === 'abyss') return `#${section || 'abyss'}`;
  return `#destination/${id}${section ? `/${section}` : ''}`;
}

export function visibleDestinations(category) {
  return destinations.filter(d => category === 'all' || d.category === category);
}

export function clampSpace(index, total) {
  return Math.max(0, Math.min(total - 1, index));
}
