// Contatos e catálogo. Para trocar uma foto, coloque o arquivo em public/images/produtos/
// e preencha "imagem" com o caminho (ex.: "/images/produtos/toalha-banho.jpg").
import logoAsset from "@/assets/logo.png.asset.json";
import fraldasSafari from "@/assets/produtos/fraldas-safari.jpg.asset.json";
import fraldaUrsinho from "@/assets/produtos/fralda-ursinho.jpg.asset.json";
import naninhaFlor from "@/assets/produtos/naninha-flor.jpg.asset.json";
import toalhaBatizadoNossaSenhora from "@/assets/produtos/toalha-batizado-nossa-senhora.jpg.asset.json";
import toalhaBanhoVerde from "@/assets/produtos/toalha-banho-verde.jpg.asset.json";
import toalhaNutricao from "@/assets/produtos/toalha-nutricao.jpg.asset.json";
import toalhaBatismoFlores from "@/assets/produtos/toalha-batismo-flores.jpg.asset.json";
import naninhaElefante from "@/assets/produtos/naninha-elefante.jpg.asset.json";
import toalhasBanhoNomes from "@/assets/produtos/toalhas-banho-nomes.jpg.asset.json";
import kitFraldaNaninha from "@/assets/produtos/kit-fralda-naninha.jpg.asset.json";

export const WHATSAPP_NUMERO = "5588993185348";
export const WHATSAPP_EXIBICAO = "+55 88 99318-5348";
export const INSTAGRAM_URL = "https://www.instagram.com/lu.bordados/";
export const LOGO_SRC: string = logoAsset.url;

export const whatsappLink = (mensagem?: string) =>
  `https://wa.me/${WHATSAPP_NUMERO}${mensagem ? `?text=${encodeURIComponent(mensagem)}` : ""}`;

export type Categoria = "toalhas" | "bebe" | "batizado" | "naninhas";

export const CATEGORIAS: { id: Categoria | "todos"; nome: string }[] = [
  { id: "todos", nome: "Todos" },
  { id: "toalhas", nome: "Toalhas" },
  { id: "bebe", nome: "Linha Bebê" },
  { id: "batizado", nome: "Batizado" },
  { id: "naninhas", nome: "Naninhas" },
];

export type Produto = { id: string; nome: string; descricao: string; categoria: Categoria; imagem: string | null };

export const PRODUTOS: Produto[] = [
  { id: "toalha-banho", nome: "Toalha de banho", descricao: "Bordada com nome, macia e delicada.", categoria: "toalhas", imagem: toalhaBanhoVerde.url },
  { id: "jogo-toalhas", nome: "Jogo de toalhas", descricao: "Par de toalhas com nomes bordados, ideal para presentear.", categoria: "toalhas", imagem: toalhasBanhoNomes.url },
  { id: "toalha-profissao", nome: "Toalha de profissão", descricao: "Toalha personalizada com o símbolo da sua profissão.", categoria: "toalhas", imagem: toalhaNutricao.url },
  { id: "fraldas-safari", nome: "Fraldas personalizadas", descricao: "Fraldas de pano com bordados de bichinhos e o nome do bebê.", categoria: "bebe", imagem: fraldasSafari.url },
  { id: "toalha-fralda", nome: "Toalha fralda", descricao: "Leve e prática, com bordado personalizado para o dia a dia.", categoria: "bebe", imagem: fraldaUrsinho.url },
  { id: "kit-fralda-naninha", nome: "Kit fralda + naninha", descricao: "Conjunto combinando fralda bordada e naninha de bichinho.", categoria: "bebe", imagem: kitFraldaNaninha.url },
  { id: "toalha-batizado", nome: "Toalha de batizado", descricao: "Peça especial com bordado religioso para um dia abençoado.", categoria: "batizado", imagem: toalhaBatizadoNossaSenhora.url },
  { id: "toalha-batismo-floral", nome: "Toalha de batismo floral", descricao: "Bordado delicado com flores, laço e o nome do bebê.", categoria: "batizado", imagem: toalhaBatismoFlores.url },
  { id: "naninha-elefante", nome: "Naninha elefantinho", descricao: "Naninha de pelúcia com o nome bordado, para acalentar o sono.", categoria: "naninhas", imagem: naninhaElefante.url },
  { id: "naninha-flor", nome: "Naninha flor", descricao: "Naninha fofinha em formato de flor, com o nome bordado.", categoria: "naninhas", imagem: naninhaFlor.url },
];
