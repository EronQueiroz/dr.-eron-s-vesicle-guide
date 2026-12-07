export const HTML_TTL_SECONDS = 300;
export const HTML_CACHE_CONTROL = "public, max-age=0, s-maxage=300, stale-while-revalidate=300";
const HOSTS = new Set([
  "vesicula.dreronqueiroz.com.br",
  "hernia.dreronqueiroz.com.br",
  "refluxo.dreronqueiroz.com.br",
]);
const PATHS = new Set(["/", "/hernia", "/refluxo"]);

/** Canonical redirects run before this policy. No visitor identifier enters the key. */
export function htmlCacheKey(request: Request): string | null {
  const url = new URL(request.url);
  if (request.method !== "GET" || !HOSTS.has(url.hostname) || !PATHS.has(url.pathname)) return null;
  if (request.headers.has("authorization")) return null;
  // Analytics/ad cookies do not personalize these pages; unknown/session cookies bypass sharing.
  const cookieNames = (request.headers.get("cookie") ?? "").split(";")
    .map((cookie) => cookie.trim().split("=")[0]).filter(Boolean);
  if (cookieNames.some((name) => !/^(_ga(?:_|$)|_gid$|_gat(?:_|$)|_gcl_|_fbp$|_fbc$)/.test(name ?? ""))) return null;
  if (!request.headers.get("accept")?.includes("text/html")) return null;
  url.search = "";
  url.hash = "";
  return url.toString();
}

export function canCacheHtml(response: Response): boolean {
  const vary = response.headers.get("vary") ?? "";
  return response.status === 200 &&
    Boolean(response.headers.get("content-type")?.includes("text/html")) &&
    !response.headers.has("set-cookie") &&
    !/(?:^|,)\s*(?:cookie|authorization|\*)\s*(?:,|$)/i.test(vary) &&
    !/private|no-store/i.test(response.headers.get("cache-control") ?? "");
}