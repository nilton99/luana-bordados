import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { PRODUTOS, WHATSAPP_NUMERO, whatsappLink } from "@/data/site";
import { camposDoProduto, codigoDoProduto, linkDoModelo, mensagemDeOrcamento } from "@/data/catalog-meta";

describe("Orçamento pelo WhatsApp", () => {
  it("usa wa.me com o número original e texto codificado", () => {
    expect(whatsappLink("Olá & tchau")).toBe(`https://wa.me/${WHATSAPP_NUMERO}?text=Ol%C3%A1%20%26%20tchau`);
  });
  it("monta a mensagem com produto, referência, modelo, personalização e link", () => {
    const msg = mensagemDeOrcamento([{ produtoId: "toalha-banho", modelo: 0, campos: { nome: "Maria Alice", cor: "Branco", corLinha: "Dourado", quantidade: "2" } }], "https://exemplo.com");
    expect(msg.startsWith("Olá, Luana! Conheci seu trabalho pelo site e gostaria de solicitar um orçamento.")).toBe(true);
    expect(msg).toContain("Produto: Toalha de banho");
    expect(msg).toContain("Referência: LB-TOA-001");
    expect(msg).toContain("Modelo escolhido: Modelo 01");
    expect(msg).toContain("Nome para bordar: Maria Alice");
    expect(msg).toContain("Cor do bordado: Dourado");
    expect(msg).toContain("Quantidade: 2");
    expect(msg).toContain("Link do modelo: https://exemplo.com/?produto=toalha-banho&modelo=1");
    expect(msg.endsWith("Gostaria de saber o valor e o prazo de produção.")).toBe(true);
  });
  it("omite campos vazios e campos incompatíveis com o produto", () => {
    const msg = mensagemDeOrcamento([{ produtoId: "uniformes-farmacia", modelo: 0, campos: { cor: "Rosa", nome: "" } }]);
    expect(msg).not.toContain("Cor desejada");
    expect(msg).not.toContain("Nome para bordar");
    expect(camposDoProduto(PRODUTOS.find((p) => p.id === "toalha-banho")!)).not.toContain("data");
  });
  it("junta vários itens da sacola em uma única mensagem numerada", () => {
    const msg = mensagemDeOrcamento([{ produtoId: "toalha-banho", modelo: 0 }, { produtoId: "kit-batizado", modelo: 1 }]);
    expect(msg).toContain("*Item 1*");
    expect(msg).toContain("*Item 2*");
    expect(msg).toContain("Modelo escolhido: Modelo 02");
  });
});

describe("Códigos e links dos produtos", () => {
  it("gera códigos únicos para todos os produtos", () => {
    const codigos = PRODUTOS.map((p) => codigoDoProduto(p));
    expect(new Set(codigos).size).toBe(PRODUTOS.length);
  });
  it("cria links individuais por modelo começando em 1", () => {
    expect(linkDoModelo("vela-batizado", 2, "https://x.com")).toBe("https://x.com/?produto=vela-batizado&modelo=3");
  });
  it("lista todos os produtos no sitemap", () => {
    const sitemap = readFileSync("public/sitemap.xml", "utf8");
    for (const p of PRODUTOS) expect(sitemap).toContain(`?produto=${p.id}<`);
  });
  it("usa somente mídias locais que funcionam fora do Lovable", () => {
    const srcs = PRODUTOS.flatMap((p) => [p.imagem, p.miniatura, ...(p.fotos ?? []).flatMap((f) => [f.src, f.miniatura]), ...(p.videos ?? []).flatMap((v) => [v.src, v.miniatura])]).filter((s): s is string => !!s);
    for (const s of srcs) expect(s).toMatch(/^\/(images|videos)\//);
  });
});
