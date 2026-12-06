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

export const startInstance = createStart(() => ({
  requestMiddleware: [canonicalHostRedirect],
  functionMiddleware: [attachSupabaseAuth],
}));
