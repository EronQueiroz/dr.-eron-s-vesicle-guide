import type { LocationRewrite } from "@tanstack/react-router";

const HOST_ROOT_ROUTES: Record<string, string> = {
  "hernia.dreronqueiroz.com.br": "/hernia",
  "refluxo.dreronqueiroz.com.br": "/refluxo",
};

function withPathname(url: URL, pathname: string) {
  const rewritten = new URL(url);
  rewritten.pathname = pathname;
  return rewritten;
}

/** Mantém a URL pública em "/" e escolhe internamente a página da especialidade. */
export const hostRootRewrite: LocationRewrite = {
  input: ({ url }) => {
    const route = HOST_ROOT_ROUTES[url.hostname];
    if (route && url.pathname === "/") return withPathname(url, route);
  },
  output: ({ url }) => {
    const route = HOST_ROOT_ROUTES[url.hostname];
    if (route && url.pathname === route) return withPathname(url, "/");
  },
};
