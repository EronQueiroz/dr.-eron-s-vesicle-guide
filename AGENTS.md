# Architecture

- Host-specific specialty homepages use TanStack Router `rewrite` through `src/lib/host-rewrite.ts`; keep routing server-rendered and redirect-free so metadata and the root vesícula JSON-LD match the request host.
