// Metadados derivados do catálogo: códigos, ocasiões, campos de personalização e mensagens.
// Funções puras e seguras para o navegador (sem banco de dados).
import { CATEGORIAS, PRODUTOS, type Categoria, type Produto } from "./site";
import { midiasDoProduto } from "./product-media";

export const SITE_URL = "https://luana-bordados.lovable.app";

const PREFIXOS: Record<Categoria, string> = { toalhas: "TOA", bebe: "BEB", batizado: "BAT", naninhas: "NAN", encantadas: "INF", profissionais: "PRO" };

/** Código estável: prefixo da categoria + posição do produto dentro da categoria. Novos produtos devem entrar no fim da lista. */
export function codigoDoProduto(produto: Produto, lista: Produto[] = PRODUTOS) {
  const posicao = lista.filter((p) => p.categoria === produto.categoria).findIndex((p) => p.id === produto.id) + 1;
  return `LB-${PREFIXOS[produto.categoria]}-${String(Math.max(posicao, 1)).padStart(3, "0")}`;
}

export const nomeDaCategoria = (c: Categoria) => CATEGORIAS.find((x) => x.id === c)?.nome ?? c;

export type Ocasiao = "universo-bebe" | "nascimento" | "batizado" | "cha-de-bebe" | "casa-afeto" | "presentes" | "momentos-especiais" | "profissionais";
export const OCASIOES: { id: Ocasiao; nome: string; frase: string }[] = [
  { id: "universo-bebe", nome: "Universo bebê", frase: "Fraldas, roupinhas e naninhas para os primeiros dias." },
  { id: "nascimento", nome: "Nascimento", frase: "O nome bordado na primeira lembrança." },
  { id: "batizado", nome: "Batizado", frase: "Toalhas, velas e kits para um dia abençoado." },
  { id: "cha-de-bebe", nome: "Chá de bebê", frase: "Presentes delicados para quem está chegando." },
  { id: "casa-afeto", nome: "Casa e afeto", frase: "Toalhas com nomes para o dia a dia da família." },
  { id: "presentes", nome: "Presentes personalizados", frase: "Peças únicas para presentear com carinho." },
  { id: "momentos-especiais", nome: "Momentos especiais", frase: "Datas que merecem um ponto a mais." },
  { id: "profissionais", nome: "Bordados profissionais", frase: "Uniformes e toalhas com identidade." },
];

const OCASIOES_POR_CATEGORIA: Record<Categoria, Ocasiao[]> = {
  bebe: ["universo-bebe", "nascimento", "cha-de-bebe"],
  naninhas: ["universo-bebe", "nascimento", "cha-de-bebe", "presentes"],
  encantadas: ["universo-bebe", "presentes"],
  batizado: ["batizado", "momentos-especiais"],
  toalhas: ["casa-afeto", "presentes"],
  profissionais: ["profissionais"],
};
const OCASIOES_EXTRAS: Record<string, Ocasiao[]> = { "toalha-profissao": ["profissionais"], "vela-batizado": ["batizado", "momentos-especiais"] };

export const ocasioesDoProduto = (p: Produto) => [...new Set([...OCASIOES_POR_CATEGORIA[p.categoria], ...(OCASIOES_EXTRAS[p.id] ?? [])])];

export type CampoPersonalizacao = "nome" | "cor" | "corLinha" | "quantidade" | "data" | "observacoes";
export const ROTULOS: Record<CampoPersonalizacao, string> = { nome: "Nome para bordar", cor: "Cor desejada", corLinha: "Cor do bordado", quantidade: "Quantidade", data: "Data desejada", observacoes: "Observações" };

/** Somente campos compatíveis com cada tipo de peça. */
export function camposDoProduto(p: Produto): CampoPersonalizacao[] {
  if (p.categoria === "profissionais") return ["nome", "corLinha", "quantidade", "data", "observacoes"];
  if (p.id === "vela-batizado") return ["nome", "corLinha", "quantidade", "data", "observacoes"];
  if (p.categoria === "batizado") return ["nome", "cor", "corLinha", "quantidade", "data", "observacoes"];
  if (p.categoria === "bebe" || p.categoria === "naninhas" || p.categoria === "encantadas") return ["nome", "cor", "corLinha", "quantidade", "data", "observacoes"];
  return ["nome", "cor", "corLinha", "quantidade", "observacoes"];
}

export type Personalizacao = Partial<Record<CampoPersonalizacao, string>>;
export type PedidoItem = { produtoId: string; modelo: number; campos?: Personalizacao };

export const linkDoModelo = (produtoId: string, modelo: number, origem = SITE_URL) =>
  `${origem}/?produto=${encodeURIComponent(produtoId)}&modelo=${modelo + 1}`;

const formatarData = (iso: string) => { const [a, m, d] = iso.split("-"); return a && m && d ? `${d}/${m}/${a}` : iso; };

function blocoDoItem(item: PedidoItem, origem: string) {
  const produto = PRODUTOS.find((p) => p.id === item.produtoId);
  if (!produto) return null;
  const midias = midiasDoProduto(produto);
  const midia = midias[item.modelo] ?? midias[0];
  const linhas = [
    `Produto: ${produto.nome}`,
    `Referência: ${codigoDoProduto(produto)}`,
    `Modelo escolhido: Modelo ${String((midias[item.modelo] ? item.modelo : 0) + 1).padStart(2, "0")}${midia ? ` — ${midia.alt}` : ""}`,
  ];
  for (const campo of camposDoProduto(produto)) {
    const valor = item.campos?.[campo]?.trim();
    if (valor) linhas.push(`${ROTULOS[campo]}: ${campo === "data" ? formatarData(valor) : valor}`);
  }
  linhas.push(`Link do modelo: ${linkDoModelo(produto.id, midias[item.modelo] ? item.modelo : 0, origem)}`);
  return linhas.join("\n");
}

/** Mensagem organizada para o WhatsApp; nunca é enviada automaticamente. */
export function mensagemDeOrcamento(itens: PedidoItem[], origem = SITE_URL) {
  const blocos = itens.map((i) => blocoDoItem(i, origem)).filter((b): b is string => !!b);
  const corpo = blocos.length > 1 ? blocos.map((b, i) => `*Item ${i + 1}*\n${b}`).join("\n\n") : (blocos[0] ?? "");
  return `Olá, Luana! Conheci seu trabalho pelo site e gostaria de solicitar um orçamento.\n\n${corpo}\n\nGostaria de saber o valor e o prazo de produção.`;
}
