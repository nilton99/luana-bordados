import type { FotoProduto, Produto } from "./site";

export type VideoProduto = { id: string; tipo: "video"; src: string; miniatura: string; alt: string };
export type MidiaProduto = (FotoProduto & { id: string; tipo: "foto" }) | VideoProduto;

export function midiasDoProduto(produto: Produto): MidiaProduto[] {
  const fotos = produto.fotos ?? (produto.imagem ? [{ src: produto.imagem, alt: produto.nome, ...(produto.miniatura ? { miniatura: produto.miniatura } : {}) }] : []);
  const midias: MidiaProduto[] = [
    ...fotos.map((foto, i) => ({ ...foto, id: `${produto.id}-foto-${i + 1}`, tipo: "foto" as const })),
    ...(produto.videos ?? []),
  ];
  return midias.filter((item, i) => midias.findIndex((outro) => outro.src === item.src) === i);
}

export function mensagemDoModelo(produto: Produto, midia: MidiaProduto, indice: number) {
  return `Olá, Luana! Quero encomendar este modelo de ${produto.nome}${produto.categoria === "encantadas" ? " — Toalhas Infantis" : ""}. Modelo ${indice + 1} (${midia.id}): ${midia.alt}.`;
}