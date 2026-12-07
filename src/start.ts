import { createMiddleware, createStart } from "@tanstack/react-start";
import { attachSupabaseAuth } from "@/integrations/supabase/auth-attacher";
import { hostRedirect } from "@/lib/host-rewrite";

const canonicalHostRedirect = createMiddleware().server(async ({ next, request }) => {
  const destination = hostRedirect(new URL(request.url));
  if (destination) {
    return Response.redirect(destination.toString(), 301);
  }

  return next();
});

const publicHtmlCache = createMiddleware().server(async ({ next, request, serverFnMeta }) => {
  if (serverFnMeta) return next();
  const { cachedHtml } = await import("@/lib/html-cache.server");
  return cachedHtml(request, async () => (await next()).response);
});

export const startInstance = createStart(() => ({
  requestMiddleware: [canonicalHostRedirect, publicHtmlCache],
  functionMiddleware: [attachSupabaseAuth],
}));
