// Contatos e catálogo. Para trocar uma foto, coloque o arquivo em public/images/produtos/
// e preencha "imagem" com o caminho (ex.: "/images/produtos/toalha-banho.jpg").
import logoAsset from "@/assets/logo.png.asset.json";

export const WHATSAPP_NUMERO = "5588993185348";
export const WHATSAPP_EXIBICAO = "+55 88 99318-5348";
export const INSTAGRAM_URL = "https://www.instagram.com/lu.bordados/";
export const LOGO_SRC: string = logoAsset.url;

export const whatsappLink = (mensagem?: string) =>
  `https://wa.me/${WHATSAPP_NUMERO}${mensagem ? `?text=${encodeURIComponent(mensagem)}` : ""}`;

export type Categoria = "toalhas" | "bebe" | "batizado";

export const CATEGORIAS: { id: Categoria | "todos"; nome: string }[] = [
  { id: "todos", nome: "Todos" },
  { id: "toalhas", nome: "Toalhas" },
  { id: "bebe", nome: "Linha Bebê" },
  { id: "batizado", nome: "Batizado" },
];

export type Produto = { id: string; nome: string; descricao: string; categoria: Categoria; imagem: string | null };

export const PRODUTOS: Produto[] = [
  { id: "toalha-banho", nome: "Toalha de banho", descricao: "Bordada com nome ou monograma, macia e delicada.", categoria: "toalhas", imagem: null },
  { id: "toalha-capuz", nome: "Toalha com capuz", descricao: "Aconchego para os pequenos, com bordado personalizado.", categoria: "toalhas", imagem: null },
  { id: "toalha-fralda", nome: "Toalha fralda", descricao: "Leve e prática, perfeita para o dia a dia do bebê.", categoria: "toalhas", imagem: null },
  { id: "fraldas", nome: "Fraldas personalizadas", descricao: "Fraldas de pano com bordados feitos à mão.", categoria: "bebe", imagem: null },
  { id: "panos-boca", nome: "Panos de boca", descricao: "Delicados e úteis, com o nome do bebê.", categoria: "bebe", imagem: null },
  { id: "enxoval", nome: "Enxovais", descricao: "Conjuntos completos, pensados com carinho.", categoria: "bebe", imagem: null },
  { id: "mantinhas", nome: "Mantinhas", descricao: "Quentinhas e bordadas para momentos de aconchego.", categoria: "bebe", imagem: null },
  { id: "toquinhas", nome: "Toquinhas personalizadas", descricao: "Charmosas, com o nome bordado.", categoria: "bebe", imagem: null },
  { id: "almofada", nome: "Almofada de amamentação", descricao: "Conforto para mamãe e bebê, personalizada.", categoria: "bebe", imagem: null },
  { id: "toalha-batizado", nome: "Toalha de batizado", descricao: "Peça especial para um dia abençoado.", categoria: "batizado", imagem: null },
  { id: "vela-batizado", nome: "Vela de batizado", descricao: "Vela personalizada para guardar de lembrança.", categoria: "batizado", imagem: null },
];
