import type { LocationRewrite } from "@tanstack/react-router";

const HOST_ROOT_ROUTES: Record<string, string> = {
  "hernia.dreronqueiroz.com.br": "/hernia",
  "refluxo.dreronqueiroz.com.br": "/refluxo",
};

const HOST_REDIRECTS: Record<string, Record<string, string>> = {
  "vesicula.dreronqueiroz.com.br": {
    "/refluxo": "https://refluxo.dreronqueiroz.com.br/",
    "/hernia": "https://hernia.dreronqueiroz.com.br/",
  },
  "hernia.dreronqueiroz.com.br": {
    "/hernia": "https://hernia.dreronqueiroz.com.br/",
    "/refluxo": "https://refluxo.dreronqueiroz.com.br/",
  },
  "refluxo.dreronqueiroz.com.br": {
    "/refluxo": "https://refluxo.dreronqueiroz.com.br/",
    "/hernia": "https://hernia.dreronqueiroz.com.br/",
  },
  "gall-wisdom-web.lovable.app": {
    "/": "https://vesicula.dreronqueiroz.com.br/",
    "/refluxo": "https://refluxo.dreronqueiroz.com.br/",
    "/hernia": "https://hernia.dreronqueiroz.com.br/",
  },
};

/** Define os endereços canônicos sem afetar localhost nem hosts de preview. */
export function hostRedirect(url: URL) {
  const target = HOST_REDIRECTS[url.hostname]?.[url.pathname];
  if (!target) return;

  const destination = new URL(target);
  destination.search = url.search;
  return destination;
}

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
