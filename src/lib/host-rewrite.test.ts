import { describe, expect, it } from "vitest";
import { hostRootRewrite } from "./host-rewrite";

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

describe("roteamento das páginas de especialidade por host", () => {
  it("entrega hérnia em / no host de hérnia", () => {
    expect(input("https://hernia.dreronqueiroz.com.br/")).toBe("/hernia");
  });

  it("entrega refluxo em / no host de refluxo", () => {
    expect(input("https://refluxo.dreronqueiroz.com.br/")).toBe("/refluxo");
  });

  it("mantém / como vesícula no host principal", () => {
    expect(input("https://vesicula.dreronqueiroz.com.br/")).toBe("/");
  });

  it("mantém /hernia e /refluxo acessíveis no host principal", () => {
    expect(input("https://vesicula.dreronqueiroz.com.br/hernia")).toBe("/hernia");
    expect(input("https://vesicula.dreronqueiroz.com.br/refluxo")).toBe("/refluxo");
  });

  it("reconstrói os links públicos em / nos hosts de especialidade", () => {
    expect(output("https://hernia.dreronqueiroz.com.br/hernia")).toBe("/");
    expect(output("https://refluxo.dreronqueiroz.com.br/refluxo")).toBe("/");
  });

  it("não altera caminhos internos nos hosts de especialidade", () => {
    expect(input("https://hernia.dreronqueiroz.com.br/refluxo")).toBe("/refluxo");
    expect(input("https://refluxo.dreronqueiroz.com.br/hernia")).toBe("/hernia");
  });
});
