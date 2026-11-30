// Favoritos e sacola de orçamento guardados apenas no navegador (localStorage), sem cadastro.
import { useSyncExternalStore } from "react";
import type { PedidoItem } from "@/data/catalog-meta";

type Estado = { favoritos: { produtoId: string; modelo: number }[]; sacola: PedidoItem[] };
const CHAVE = "luana-bordados:orcamento:v1";
const VAZIO: Estado = { favoritos: [], sacola: [] };
let estado: Estado = VAZIO;
let carregado = false;
const ouvintes = new Set<() => void>();

function carregar() {
  if (carregado || typeof window === "undefined") return;
  carregado = true;
  try {
    const salvo = JSON.parse(window.localStorage.getItem(CHAVE) ?? "null") as Partial<Estado> | null;
    if (salvo) estado = { favoritos: Array.isArray(salvo.favoritos) ? salvo.favoritos : [], sacola: Array.isArray(salvo.sacola) ? salvo.sacola : [] };
  } catch { estado = VAZIO; }
}
function salvar(novo: Estado) {
  estado = novo;
  try { window.localStorage.setItem(CHAVE, JSON.stringify(novo)); } catch { /* modo privado: mantém só em memória */ }
  ouvintes.forEach((o) => o());
}
const assinar = (o: () => void) => { carregar(); ouvintes.add(o); return () => { ouvintes.delete(o); }; };

export function useQuoteStore() {
  const atual = useSyncExternalStore(assinar, () => { carregar(); return estado; }, () => VAZIO);
  const ehFavorito = (produtoId: string, modelo: number) => atual.favoritos.some((f) => f.produtoId === produtoId && f.modelo === modelo);
  return {
    ...atual,
    ehFavorito,
    alternarFavorito: (produtoId: string, modelo: number) => salvar({ ...estado, favoritos: ehFavorito(produtoId, modelo) ? estado.favoritos.filter((f) => !(f.produtoId === produtoId && f.modelo === modelo)) : [...estado.favoritos, { produtoId, modelo }] }),
    adicionarNaSacola: (item: PedidoItem) => salvar({ ...estado, sacola: [...estado.sacola.filter((i) => !(i.produtoId === item.produtoId && i.modelo === item.modelo)), item] }),
    removerDaSacola: (produtoId: string, modelo: number) => salvar({ ...estado, sacola: estado.sacola.filter((i) => !(i.produtoId === produtoId && i.modelo === modelo)) }),
    limparSacola: () => salvar({ ...estado, sacola: [] }),
  };
}
