// Role filtering belongs to the host. This only identifies the active menu link.
export function findCurrent(nav, pathname) {
  const path = String(pathname || '').split(/[?#]/)[0].replace(/\/$/, '') || '/';
  const links = nav.flatMap((entry) => entry.items ? entry.items.map((item) => ({ ...item, group: entry.label })) : [entry]);
  const candidates = links.filter(({ to }) => typeof to === 'string' && (path === to || (to !== '/' && path.startsWith(`${to.replace(/\/$/, '')}/`))));
  return candidates.sort((a, b) => b.to.length - a.to.length)[0] || {};
}
