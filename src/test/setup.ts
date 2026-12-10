// Node 25+ ships its own global `localStorage`, which is undefined unless Node
// runs with --localstorage-file. It shadows jsdom's implementation, so point the
// globals back at jsdom's storage for tests.
const jsdomWindow = (globalThis as { jsdom?: { window: Window } }).jsdom?.window;
if (jsdomWindow) {
  for (const key of ['localStorage', 'sessionStorage'] as const) {
    Object.defineProperty(globalThis, key, {
      configurable: true,
      get: () => jsdomWindow[key],
    });
  }
}
