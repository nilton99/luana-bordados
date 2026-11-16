import { describe, expect, it } from "vitest";
import { categoriaDaFoto } from "@/data/catalog-import";
import { INSTAGRAM_URL, PRODUTOS, WHATSAPP_NUMERO, FOTO_SOBRE, whatsappLink } from "@/data/site";

describe("Regras do catálogo e contatos", () => {
  it("usa o Instagram profissional correto", () => {
    expect(INSTAGRAM_URL).toBe("https://www.instagram.com/luana.bordados_/");
  });
  it("preserva o número de WhatsApp cadastrado", () => {
    expect(WHATSAPP_NUMERO).toBe("5588993185348");
    expect(whatsappLink()).toBe("https://wa.me/5588993185348");
  });
  it("identifica encantadas sem diferenciar maiúsculas", () => {
    expect(categoriaDaFoto("TOALHAS-ENCANTADAS-04.png")).toBe("encantadas");
    expect(categoriaDaFoto("encantadas-01.jpg")).toBe("encantadas");
  });
  it("não classifica fotos infantis sem identificação ou confirmação", () => {
    expect(categoriaDaFoto("dinossauro-infantil.jpeg")).toBeUndefined();
    expect(categoriaDaFoto("encantas.jpeg")).toBeUndefined();
  });
  it("inclui as seis fotos encantas confirmadas na categoria exclusiva", () => {
    const arquivos = PRODUTOS.filter((p) => p.categoria === "encantadas").flatMap((p) => p.fotos?.map((f) => f.arquivo) ?? []);
    expect(arquivos.sort()).toEqual(["encantas.jpeg", "encantas1.jpeg", "encantas3.jpeg", "encantas4.jpeg", "encantas5.jpeg", "encantas6.jpeg"].sort());
    expect(categoriaDaFoto("encantas.jpeg", "encantadas")).toBe("encantadas");
  });
  it("usa a fotografia enviada por Luana na seção Sobre", () => {
    expect(FOTO_SOBRE.src.endsWith("/luana-atelie.jpeg")).toBe(true);
    expect(FOTO_SOBRE.alt).toContain("Brother PE810L");
  });
  it("preserva os dez produtos anteriores sem duplicar identificadores", () => {
    const antigos = ["toalha-banho", "jogo-toalhas", "toalha-profissao", "fraldas-safari", "toalha-fralda", "kit-fralda-naninha", "toalha-batizado", "toalha-batismo-floral", "naninha-elefante", "naninha-flor"];
    expect(PRODUTOS.map((p) => p.id)).toEqual(expect.arrayContaining(antigos));
    expect(new Set(PRODUTOS.map((p) => p.id)).size).toBe(PRODUTOS.length);
  });
});