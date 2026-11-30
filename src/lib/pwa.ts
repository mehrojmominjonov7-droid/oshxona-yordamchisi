export function refuseServiceWorker(hostname: string, production: boolean, framed: boolean, disabled: boolean) {
  const host = hostname.toLowerCase();
  const label = host.split(".")[0] ?? "";
  const platform = ["lovable.app", "gpt-eng.com", "gptengineer.run"].some((domain) => host.endsWith(`.${domain}`));
  const preview = platform && (/^(?:id-preview|preview)(?:-[a-z0-9]+)?--.+$/.test(label) || /^project--.+-dev$/.test(label));
  const internal = ["lovableproject.com", "lovableproject-dev.com", "beta.lovable.dev"].some((domain) => host === domain || host.endsWith(`.${domain}`));
  return !production || framed || disabled || preview || internal;
}

export async function initializePwa() {
  if (!("serviceWorker" in navigator)) return;
  if (refuseServiceWorker(window.location.hostname, import.meta.env.PROD, window.self !== window.top, new URLSearchParams(window.location.search).get("sw") === "off")) {
    const registrations = await navigator.serviceWorker.getRegistrations();
    await Promise.all(registrations.filter((r) => [r.active, r.installing, r.waiting].some((w) => w && new URL(w.scriptURL).pathname === "/sw.js")).map((r) => r.unregister()));
    return;
  }
  const { registerSW } = await import("virtual:pwa-register");
  registerSW({
    immediate: true,
    onRegisteredSW: (_url, registration) => {
      if (!registration) return;
      const scope = registration.scope;
      void caches.open(`workbox-runtime-${scope}`).then(async (cache) => {
        if (!(await cache.match(location.pathname))) await cache.add(location.pathname);
      }).catch(() => undefined);
    },
  });
}