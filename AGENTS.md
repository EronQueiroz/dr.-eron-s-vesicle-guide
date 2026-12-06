# Architecture

- Host-specific specialty homepages use TanStack Router `rewrite` through `src/lib/host-rewrite.ts`; global request middleware in `src/start.ts` issues canonical-host 301 redirects before SSR, preserving query strings and leaving preview hosts untouched.
