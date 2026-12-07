import { afterEach, describe, expect, it, vi } from "vitest";
import { canCacheHtml, htmlCacheKey } from "./html-cache";
import { cachedHtml } from "./html-cache.server";
import { hostRedirect } from "./host-rewrite";

function request(url: string, options: RequestInit = {}) {
  return new Request(url, { headers: { accept: "text/html" }, ...options });
}
function html(body: string) {
  return new Response(body, { headers: { "Content-Type": "text/html", "Cache-Control": "no-cache" } });
}
afterEach(() => vi.useRealTimers());

describe("cache público de HTML", () => {
  it("inclui o host e o caminho, ignorando gclid, fbclid e utm", () => {
    expect(htmlCacheKey(request("https://hernia.dreronqueiroz.com.br/?gclid=a&fbclid=b&utm_source=c")))
      .toBe("https://hernia.dreronqueiroz.com.br/");
    expect(htmlCacheKey(request("https://refluxo.dreronqueiroz.com.br/")))
      .toBe("https://refluxo.dreronqueiroz.com.br/");
    expect(htmlCacheKey(request("https://vesicula.dreronqueiroz.com.br/hernia")))
      .toBe("https://vesicula.dreronqueiroz.com.br/hernia");
  });

  it("aceita somente GET de HTML das três páginas nos hosts públicos", () => {
    expect(htmlCacheKey(request("https://hernia.dreronqueiroz.com.br/", { method: "POST" }))).toBeNull();
    for (const path of ["/api/public/test", "/_serverFn/test", "/outro"]) {
      expect(htmlCacheKey(request(`https://hernia.dreronqueiroz.com.br${path}`))).toBeNull();
    }
    expect(htmlCacheKey(request("http://localhost:8080/hernia"))).toBeNull();
    expect(htmlCacheKey(request("https://id-preview--test.lovable.app/"))).toBeNull();
    expect(htmlCacheKey(request("https://hernia.dreronqueiroz.com.br/", { headers: { accept: "application/json" } }))).toBeNull();
  });

  it("exclui sessões, cookies, respostas privadas e erros", () => {
    expect(htmlCacheKey(request("https://hernia.dreronqueiroz.com.br/", { headers: { accept: "text/html", cookie: "session=test" } }))).toBeNull();
    expect(htmlCacheKey(request("https://hernia.dreronqueiroz.com.br/", { headers: { accept: "text/html", authorization: "Bearer test" } }))).toBeNull();
    for (const status of [301, 302, 404, 500]) {
      expect(canCacheHtml(new Response(null, { status, headers: { "Content-Type": "text/html" } }))).toBe(false);
    }
    expect(canCacheHtml(new Response("private", { headers: { "Content-Type": "text/html", "Set-Cookie": "session=test" } }))).toBe(false);
    expect(canCacheHtml(new Response("private", { headers: { "Content-Type": "text/html", "Cache-Control": "private" } }))).toBe(false);
    expect(canCacheHtml(html("public"))).toBe(true);
    expect(htmlCacheKey(request("https://hernia.dreronqueiroz.com.br/", { headers: { accept: "text/html", cookie: "_ga=analytics; _fbp=advertising" } }))).toBe("https://hernia.dreronqueiroz.com.br/");
  });

  it("reutiliza HTML entre parâmetros diferentes sem misturar as raízes dos hosts", async () => {
    const renderHernia = vi.fn(async () => html("hérnia"));
    const first = await cachedHtml(request("https://hernia.dreronqueiroz.com.br/?gclid=primeiro"), renderHernia);
    expect(await first.text()).toBe("hérnia");
    const second = await cachedHtml(request("https://hernia.dreronqueiroz.com.br/?fbclid=segundo"), renderHernia);
    expect(await second.text()).toBe("hérnia");
    expect(renderHernia).toHaveBeenCalledTimes(1);
    expect(await (await cachedHtml(request("https://refluxo.dreronqueiroz.com.br/"), async () => html("refluxo"))).text()).toBe("refluxo");
  });

  it("expira em cinco minutos e emite a diretiva stale-while-revalidate", async () => {
    vi.useFakeTimers();
    const render = vi.fn(async () => html("vesícula"));
    const req = request("https://vesicula.dreronqueiroz.com.br/");
    const first = await cachedHtml(req, render);
    expect(first.headers.get("Cache-Control")).toBe("public, max-age=0, s-maxage=300, stale-while-revalidate=300");
    await vi.advanceTimersByTimeAsync(299_999);
    await cachedHtml(req, render);
    expect(render).toHaveBeenCalledTimes(1);
    await vi.advanceTimersByTimeAsync(1);
    await cachedHtml(req, render);
    expect(render).toHaveBeenCalledTimes(2);
  });

  it("não guarda 301 nem perde os parâmetros dos redirecionamentos", async () => {
    const render = vi.fn(async () => Response.redirect("https://refluxo.dreronqueiroz.com.br/", 301));
    for (const gclid of ["primeiro", "segundo"]) {
      const req = request(`https://hernia.dreronqueiroz.com.br/refluxo?gclid=${gclid}`);
      expect(hostRedirect(new URL(req.url))?.search).toBe(`?gclid=${gclid}`);
      await cachedHtml(req, render);
    }
    expect(render).toHaveBeenCalledTimes(2);
  });

  it("serve HTML antigo por mais cinco minutos e revalida em segundo plano quando suportado", async () => {
    vi.useFakeTimers();
    const req = request("https://vesicula.dreronqueiroz.com.br/refluxo");
    const jobs: Promise<void>[] = [];
    Object.assign(req, { waitUntil: (work: Promise<void>) => { jobs.push(work); } });
    await cachedHtml(req, async () => html("original"));
    await vi.advanceTimersByTimeAsync(300_000);
    const stale = await cachedHtml(req, async () => html("atualizado"));
    expect(stale.headers.get("X-HTML-Cache")).toBe("STALE-MEMORY");
    expect(await stale.text()).toBe("original");
    await Promise.all(jobs);
    const fresh = await cachedHtml(req, async () => html("não deve renderizar"));
    expect(await fresh.text()).toBe("atualizado");
    await vi.advanceTimersByTimeAsync(600_000);
    const expired = await cachedHtml(req, async () => html("novo"));
    expect(await expired.text()).toBe("novo");
  });
});