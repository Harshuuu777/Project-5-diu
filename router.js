// Minimal hash-based client-side router.
// Works on any static host with no server rewrite rules.
const routes = [];

// route('/product/:id', ({ params, query }) => ({ title, node }))
export function route(pattern, handler) {
  const keys = [];
  const source = pattern.replace(/:(\w+)/g, (_, key) => { keys.push(key); return '([^/]+)'; });
  routes.push({ regex: new RegExp(`^${source}$`), keys, handler });
}

export function startRouter(outlet, notFound) {
  function resolve() {
    const raw = location.hash.slice(1) || '/';
    const [path, qs = ''] = raw.split('?');
    const query = Object.fromEntries(new URLSearchParams(qs));

    let view = null;
    for (const { regex, keys, handler } of routes) {
      const match = path.match(regex);
      if (!match) continue;
      const params = {};
      keys.forEach((k, i) => { params[k] = decodeURIComponent(match[i + 1]); });
      view = handler({ params, query });
      break;
    }
    view = view ?? notFound();

    outlet.replaceChildren(view.node);
    document.title = view.title ? `${view.title} | Cartwell` : 'Cartwell';
    document.querySelectorAll('[data-nav]').forEach(a =>
      a.classList.toggle('active', a.dataset.nav === '/' ? path === '/' : path.startsWith(a.dataset.nav)));
    window.scrollTo(0, 0);
    outlet.focus({ preventScroll: true });
  }
  window.addEventListener('hashchange', resolve);
  resolve();
}
