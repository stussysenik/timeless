// Loaded before every spec. Keep global hooks minimal.
// Fail fast on uncaught client exceptions — but ignore the benign
// vite-hmr / resize-observer noise that isn't an app bug.
Cypress.on("uncaught:exception", (err) => {
  if (/ResizeObserver loop/.test(err.message)) return false;
  return true;
});
