import { describe, expect, it } from "vitest";
import { CATEGORIAS, PRODUTOS, VIDEOS_TRABALHOS, type Produto } from "@/data/site";
import { mensagemDoModelo, midiasDoProduto } from "@/data/product-media";

describe("Coleções de modelos", () => {
  it("mantém seis categorias sem duplicar a categoria renomeada", () => {
    expect(CATEGORIAS.filter((c) => c.id !== "todos").map((c) => c.id)).toEqual(["toalhas", "bebe", "batizado", "naninhas", "encantadas", "profissionais"]);
    expect(CATEGORIAS.filter((c) => c.id === "encantadas")).toHaveLength(1);
  });
  it("remove somente o primeiro vídeo de apresentação e preserva o de roupas", () => {
    expect(VIDEOS_TRABALHOS.map((v) => v.src.split("/").at(-1))).toEqual(["roupas-bebe-detalhes.mp4"]);
    expect(PRODUTOS.flatMap(midiasDoProduto).filter((m) => m.tipo === "video")).toHaveLength(5);
  });
  it("organiza as quatro naninhas em três produtos correspondentes", () => {
    const arquivos = PRODUTOS.filter((p) => p.categoria === "naninhas").flatMap((p) => p.fotos?.map((f) => f.arquivo) ?? []);
    expect(arquivos).toEqual(expect.arrayContaining(["bicho1.jpeg", "bicho2.jpeg", "bicho3.jpeg", "bicho4.jpeg"]));
    expect(PRODUTOS.find((p) => p.id === "naninhas-ursinhos")?.fotos).toHaveLength(2);
  });
  it("não duplica a vela reenviada", () => {
    const vela = PRODUTOS.find((p) => p.id === "vela-batizado");
    expect(vela).toBeDefined();
    if (!vela) throw new Error("Vela ausente");
    expect(midiasDoProduto(vela)).toHaveLength(1);
  });
  it("agrupa nove fotos e dois vídeos de fraldas no mesmo produto", () => {
    const fraldas = PRODUTOS.find((p) => p.id === "fraldas-safari");
    if (!fraldas) throw new Error("Fraldas ausentes");
    expect(midiasDoProduto(fraldas).filter((m) => m.tipo === "foto")).toHaveLength(9);
    expect(midiasDoProduto(fraldas).filter((m) => m.tipo === "video")).toHaveLength(2);
  });
  it("identifica o modelo selecionado na encomenda", () => {
    const produto = PRODUTOS.find((p) => p.id === "encantadas-capivara");
    if (!produto) throw new Error("Produto ausente");
    const midia = midiasDoProduto(produto)[0];
    if (!midia) throw new Error("Modelo ausente");
    expect(mensagemDoModelo(produto, midia, 0)).toBe(`Olá, Luana! Quero encomendar este modelo de Toalhinha de capivara — Toalhas Infantis. Modelo 1 (${midia.id}): Toalhinha com capivaras.`);
  });
  it("preserva identificadores ao reorganizar fotos e elimina URLs repetidas", () => {
    const produto: Produto = { id: "teste", nome: "Teste", descricao: "", categoria: "toalhas", imagem: null, fotos: [{ src: "/a.jpg", alt: "A" }, { src: "/b.jpg", alt: "B" }, { src: "/a.jpg", alt: "A" }] };
    const primeira = midiasDoProduto(produto);
    expect(primeira).toHaveLength(2);
    expect(midiasDoProduto({ ...produto, fotos: [...(produto.fotos ?? [])].reverse() }).map((m) => m.id).sort()).toEqual(primeira.map((m) => m.id).sort());
  });
});