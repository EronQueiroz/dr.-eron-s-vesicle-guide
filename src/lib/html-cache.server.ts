import { canCacheHtml, htmlCacheKey, HTML_CACHE_CONTROL, HTML_TTL_SECONDS } from "./html-cache";

type Entry = { body: string; headers: Headers; expiresAt: number };
const memory = new Map<string, Entry>();
const refreshes = new Map<string, Promise<void>>();
const MAX_ENTRIES = 9;

function edgeCache(): Cache | undefined {
  // Available in deployed Workers, absent in the editor's Node server.
  if (typeof caches === "undefined") return undefined;
  return (caches as CacheStorage & { default?: Cache }).default;
}

function withPublicHeaders(response: Response, state: string) {
  const headers = new Headers(response.headers);
  headers.set("Cache-Control", HTML_CACHE_CONTROL);
  headers.set("X-HTML-Cache", state);
  headers.delete("X-HTML-Stored-At");
  return new Response(response.body, { status: response.status, headers });
}

export async function cachedHtml(request: Request, render: () => Promise<Response>): Promise<Response> {
  const key = htmlCacheKey(request);
  if (!key) return render();
  const cache = edgeCache();
  const waitUntil = (request as Request & { waitUntil?: (work: Promise<void>) => void }).waitUntil;
  const refresh = () => {
    if (refreshes.has(key)) return;
    const work = render().then((response) => store(response)).then(() => undefined)
      .catch(() => { /* Keep the previous public document until its stale window ends. */ })
      .finally(() => { refreshes.delete(key); });
    refreshes.set(key, work);
    waitUntil?.call(request, work);
  };
  const serve = (hit: Response, state: string) => {
    const storedAt = Number(hit.headers.get("X-HTML-Stored-At"));
    const age = Date.now() - storedAt;
    if (!storedAt || age >= HTML_TTL_SECONDS * 2000) return null;
    if (age >= HTML_TTL_SECONDS * 1000) {
      if (!waitUntil) return null;
      refresh();
      return withPublicHeaders(hit, `STALE-${state}`);
    }
    return withPublicHeaders(hit, `HIT-${state}`);
  };

  const store = async (response: Response): Promise<Response> => {
    if (!canCacheHtml(response)) return response;
    const body = await response.text();
    const headers = new Headers(response.headers);
    headers.delete("content-length");
    headers.set("X-HTML-Stored-At", String(Date.now()));
    const entry = { body, headers, expiresAt: Date.now() + HTML_TTL_SECONDS * 2000 };
    if (memory.size >= MAX_ENTRIES) {
      const oldest = memory.keys().next().value;
      if (oldest) memory.delete(oldest);
    }
    memory.set(key, entry);
    if (cache) {
      try {
        const storageHeaders = new Headers(headers);
        // Retain the stale window; age and background refresh are managed above.
        storageHeaders.set("Cache-Control", `public, max-age=${HTML_TTL_SECONDS * 2}`);
        await cache.put(key, new Response(body, { headers: storageHeaders }));
      } catch { /* The warm-isolate cache remains usable. */ }
    }
    return withPublicHeaders(new Response(body, { headers }), "MISS");
  };
  if (cache) {
    try {
      const hit = await cache.match(key);
      if (hit) {
        const response = serve(hit, "EDGE");
        if (response) return response;
      }
    } catch { /* Memory fallback if the hosting cache is unavailable. */ }
  }
  const hit = memory.get(key);
  if (hit && hit.expiresAt > Date.now()) {
    const response = serve(new Response(hit.body, { headers: hit.headers }), "MEMORY");
    if (response) return response;
  }
  memory.delete(key);

  // Buffer only these small public documents, never APIs or streaming server functions.
  return store(await render());
}