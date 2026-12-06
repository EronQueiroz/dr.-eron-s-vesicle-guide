import { describe, expect, it } from "vitest";
import { hostRedirect, hostRootRewrite } from "./host-rewrite";

function rewrittenPathname(result: string | URL | undefined, original: URL) {
  if (result instanceof URL) return result.pathname;
  if (typeof result === "string") return new URL(result).pathname;
  return original.pathname;
}

function input(url: string) {
  const original = new URL(url);
  return rewrittenPathname(hostRootRewrite.input?.({ url: original }), original);
}

function output(url: string) {
  const original = new URL(url);
  return rewrittenPathname(hostRootRewrite.output?.({ url: original }), original);
}

function redirect(url: string) {
  return hostRedirect(new URL(url))?.toString();
}

describe("roteamento das páginas de especialidade por host", () => {
  it("entrega hérnia em / no host de hérnia", () => {
    expect(input("https://hernia.dreronqueiroz.com.br/")).toBe("/hernia");
  });

  it("entrega refluxo em / no host de refluxo", () => {
    expect(input("https://refluxo.dreronqueiroz.com.br/")).toBe("/refluxo");
  });

  it("mantém / como vesícula no host de vesícula", () => {
    expect(input("https://vesicula.dreronqueiroz.com.br/")).toBe("/");
  });

  it("não reescreve os caminhos antigos no host de vesícula", () => {
    expect(input("https://vesicula.dreronqueiroz.com.br/hernia")).toBe("/hernia");
    expect(input("https://vesicula.dreronqueiroz.com.br/refluxo")).toBe("/refluxo");
  });

  it("reconstrói os links públicos em / nos hosts de especialidade", () => {
    expect(output("https://hernia.dreronqueiroz.com.br/hernia")).toBe("/");
    expect(output("https://refluxo.dreronqueiroz.com.br/refluxo")).toBe("/");
  });

  it("não reescreve os caminhos que serão redirecionados entre especialidades", () => {
    expect(input("https://hernia.dreronqueiroz.com.br/refluxo")).toBe("/refluxo");
    expect(input("https://refluxo.dreronqueiroz.com.br/hernia")).toBe("/hernia");
  });
});

describe("redirecionamentos canônicos por host", () => {
  it.each([
    ["https://vesicula.dreronqueiroz.com.br/refluxo", "https://refluxo.dreronqueiroz.com.br/"],
    ["https://vesicula.dreronqueiroz.com.br/hernia", "https://hernia.dreronqueiroz.com.br/"],
    ["https://hernia.dreronqueiroz.com.br/hernia", "https://hernia.dreronqueiroz.com.br/"],
    ["https://refluxo.dreronqueiroz.com.br/refluxo", "https://refluxo.dreronqueiroz.com.br/"],
    ["https://hernia.dreronqueiroz.com.br/refluxo", "https://refluxo.dreronqueiroz.com.br/"],
    ["https://refluxo.dreronqueiroz.com.br/hernia", "https://hernia.dreronqueiroz.com.br/"],
  ])("redireciona %s para %s", (source, destination) => {
    expect(redirect(source)).toBe(destination);
  });

  it.each([
    ["https://gall-wisdom-web.lovable.app/", "https://vesicula.dreronqueiroz.com.br/"],
    ["https://gall-wisdom-web.lovable.app/refluxo", "https://refluxo.dreronqueiroz.com.br/"],
    ["https://gall-wisdom-web.lovable.app/hernia", "https://hernia.dreronqueiroz.com.br/"],
  ])("redireciona o endereço publicado %s para %s", (source, destination) => {
    expect(redirect(source)).toBe(destination);
  });

  it("preserva gclid, UTMs e demais parâmetros na raiz de destino", () => {
    expect(
      redirect("https://vesicula.dreronqueiroz.com.br/refluxo?gclid=abc123&utm_source=google&utm_campaign=refluxo"),
    ).toBe("https://refluxo.dreronqueiroz.com.br/?gclid=abc123&utm_source=google&utm_campaign=refluxo");
  });

  it("não redireciona as páginas canônicas nem a home de vesícula", () => {
    expect(redirect("https://vesicula.dreronqueiroz.com.br/")).toBeUndefined();
    expect(redirect("https://hernia.dreronqueiroz.com.br/")).toBeUndefined();
    expect(redirect("https://refluxo.dreronqueiroz.com.br/")).toBeUndefined();
  });

  it("não redireciona previews, localhost nem outros caminhos", () => {
    expect(redirect("https://id-preview--92e657ba-f4c0-4499-8e0a-b2a7a588562a.lovable.app/refluxo")).toBeUndefined();
    expect(redirect("http://localhost:8080/hernia")).toBeUndefined();
    expect(redirect("https://lovableproject.com/hernia")).toBeUndefined();
    expect(redirect("https://hernia.dreronqueiroz.com.br/outro-caminho")).toBeUndefined();
  });
});
