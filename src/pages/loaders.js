// Dynamic imports for the code-split pages. Shared by the router (React.lazy)
// and by links that preload a page before it's opened, so navigation feels instant.
export const loaders = {
  products: () => import('./ProductsPage'),
  productDetail: () => import('./ProductDetailPage'),
  services: () => import('./ServicesPage'),
  serviceDetail: () => import('./ServiceDetailPage'),
};

const started = new Set();
/** Start downloading a page's code (no-op if already requested). */
export function preload(name) {
  if (started.has(name) || !loaders[name]) return;
  started.add(name);
  loaders[name]().catch(() => started.delete(name));
}
