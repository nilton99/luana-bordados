import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { CATEGORIAS, PRODUTOS, VIDEOS_TRABALHOS, type Produto } from "@/data/site";
import { midiasDoProduto } from "@/data/product-media";

describe("Coleções de modelos", () => {
  it("usa as versões giradas das fraldas verdes em ambas as visualizações, sem alterar seu identificador", () => {
    const fraldas = PRODUTOS.find((p) => p.id === "fraldas-safari");
    if (!fraldas) throw new Error("Fraldas ausentes");
    const foto = midiasDoProduto(fraldas).find((m) => m.tipo === "foto" && m.arquivo === "WhatsApp_Image_2026-11-30_at_19.29.23_1.jpeg");
    expect(foto?.src).toBe("/images/novidades/fraldas-safari-verde-orientada.webp");
    expect(foto?.miniatura).toBe("/images/novidades/fraldas-safari-verde-orientada-mini.webp");
    expect(foto?.id).toBe("fraldas-safari-WhatsApp_Image_2026-11-30_at_19.29.23_1.jpeg");
    // The lossless WebP dimensions swap after a 90° rotation, with no resizing.
    for (const [path, width, height] of [
      ["/images/novidades/fraldas-safari-verde-orientada.webp", 1600, 1200],
      ["/images/novidades/fraldas-safari-verde-orientada-mini.webp", 640, 480],
    ] as const) {
      const bytes = readFileSync(`public${path}`);
      expect(bytes.toString("ascii", 12, 16)).toBe("VP8L");
      const bits = bytes.readUInt32LE(21);
      expect((bits & 0x3fff) + 1).toBe(width);
      expect(((bits >>> 14) & 0x3fff) + 1).toBe(height);
    }
  });
  it("coloca o jaleco Nossa Senhora primeiro no catálogo e galeria preservando a ordem das demais mídias", () => {
    const uniforme = PRODUTOS.find((p) => p.id === "uniformes-fonoaudiologia");
    if (!uniforme) throw new Error("Uniformes ausentes");
    expect(uniforme.imagem).toBe("/images/novidades/jaleco-nossa-senhora.webp");
    expect(uniforme.miniatura).toBe("/images/novidades/jaleco-nossa-senhora-mini.webp");
    expect(midiasDoProduto(uniforme).map((m) => m.src)).toEqual([
      "/images/novidades/jaleco-nossa-senhora.webp",
      "/images/trabalhos/uniformes-fonoaudiologia.jpg",
      "/images/novidades/uniformes-institucionais.webp",
      "/videos/modelos/jaleco-podologa-mirelly.mp4",
    ]);
  });
  it("mantém seis categorias sem duplicar a categoria renomeada", () => {
    expect(CATEGORIAS.filter((c) => c.id !== "todos").map((c) => c.id)).toEqual(["toalhas", "bebe", "batizado", "naninhas", "encantadas", "profissionais"]);
    expect(CATEGORIAS.filter((c) => c.id === "encantadas")).toHaveLength(1);
  });
  it("remove somente o primeiro vídeo de apresentação e preserva o de roupas", () => {
    expect(VIDEOS_TRABALHOS.map((v) => v.src.split("/").at(-1))).toEqual(["roupas-bebe-detalhes.mp4"]);
    expect(PRODUTOS.flatMap(midiasDoProduto).filter((m) => m.tipo === "video")).toHaveLength(15);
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
    expect(midiasDoProduto(vela).filter((m) => m.tipo === "foto")).toHaveLength(1);
  });
  it("agrupa quinze fotos (incluindo as da antiga biblioteca) e sete vídeos de fraldas no mesmo produto", () => {
    const fraldas = PRODUTOS.find((p) => p.id === "fraldas-safari");
    if (!fraldas) throw new Error("Fraldas ausentes");
    expect(midiasDoProduto(fraldas).filter((m) => m.tipo === "foto")).toHaveLength(15);
    expect(midiasDoProduto(fraldas).filter((m) => m.tipo === "video")).toHaveLength(7);
  });
  it("incorpora as nove fotos enviadas em 02/12/2026 nos produtos correspondentes", () => {
    const esperado: Record<string, string[]> = {
      "toalha-banho": ["WhatsApp_Image_2026-11-24_at_00.32.54_1.jpeg"],
      "jogo-toalhas": ["WhatsApp_Image_2026-11-24_at_00.32.54_2.jpeg"],
      "fraldas-safari": ["WhatsApp_Image_2026-11-24_at_00.32.54.jpeg", "WhatsApp_Image_2026-11-30_at_19.29.23_1.jpeg", "WhatsApp_Image_2026-11-30_at_19.29.24_1.jpeg"],
      "kit-fralda-naninha": ["WhatsApp_Image_2026-11-30_at_19.29.22.jpeg"],
      "naninhas-girafinha": ["WhatsApp_Image_2026-11-30_at_19.29.23.jpeg", "WhatsApp_Image_2026-11-30_at_19.29.24.jpeg"],
      "uniformes-fonoaudiologia": ["WhatsApp_Image_2026-12-02_at_16.38.51.jpeg"],
    };
    for (const [produtoId, arquivos] of Object.entries(esperado)) {
      const produto = PRODUTOS.find((p) => p.id === produtoId);
      expect(produto?.fotos?.map((f) => f.arquivo)).toEqual(expect.arrayContaining(arquivos));
    }
    expect(Object.values(esperado).flat()).toHaveLength(9);
  });
  it("incorpora cinco fotos inéditas de 05/12/2026 sem duplicar os cinco reenvios", () => {
    const esperado: Record<string, string[]> = {
      "jogo-toalhas": [
        "WhatsApp_Image_2026-11-24_at_00.32.51_1.jpeg",
        "WhatsApp_Image_2026-11-24_at_00.32.51_3.jpeg",
        "WhatsApp_Image_2026-11-24_at_00.32.51.jpeg",
      ],
      "toalha-banho": ["WhatsApp_Image_2026-11-24_at_00.32.51_2.jpeg"],
      "toalha-batizado": ["WhatsApp_Image_2026-11-24_at_00.32.53_2.jpeg"],
    };
    for (const [produtoId, arquivos] of Object.entries(esperado)) {
      const produto = PRODUTOS.find((p) => p.id === produtoId);
      expect(produto?.fotos?.map((f) => f.arquivo)).toEqual(expect.arrayContaining(arquivos));
    }
    const midias = PRODUTOS.flatMap(midiasDoProduto);
    expect(new Set(midias.map((m) => m.src)).size).toBe(midias.length);
    expect(Object.values(esperado).flat()).toHaveLength(5);
  });
  it("preserva identificadores ao reorganizar fotos e elimina URLs repetidas", () => {
    const produto: Produto = { id: "teste", nome: "Teste", descricao: "", categoria: "toalhas", imagem: null, fotos: [{ src: "/a.jpg", alt: "A" }, { src: "/b.jpg", alt: "B" }, { src: "/a.jpg", alt: "A" }] };
    const primeira = midiasDoProduto(produto);
    expect(primeira).toHaveLength(2);
    expect(midiasDoProduto({ ...produto, fotos: [...(produto.fotos ?? [])].reverse() }).map((m) => m.id).sort()).toEqual(primeira.map((m) => m.id).sort());
  });
});