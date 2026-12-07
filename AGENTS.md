# Architecture

- Host-specific specialty homepages use TanStack Router `rewrite` through `src/lib/host-rewrite.ts`; global request middleware in `src/start.ts` issues canonical-host 301 redirects before SSR, preserving query strings and leaving preview hosts untouched.
- Public HTML caching runs after canonical redirects, keys by origin/path without query, and bypasses auth/unknown cookies, non-HTML responses and errors; this prevents visitor-data leakage while permitting analytics cookies. Edge and bounded isolate caches are fresh for five minutes, with five-minute background revalidation only when the hosting request exposes waitUntil; otherwise expired HTML is rendered afresh.
- Reviews retain the database cache's absolute expiry in a single-flight server memory cache; loaders wait at most 300 ms and a shared post-hydration hook recovers late data so reviews cannot block document rendering.
