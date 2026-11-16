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
import capivara from "@/assets/trabalhos/encantadas-capivara.jpg.asset.json";
import capivaraMini from "@/assets/trabalhos/encantadas-capivara-mini.webp.asset.json";
import dinossauros from "@/assets/trabalhos/encantadas-dinossauros.jpg.asset.json";
import dinossaurosMini from "@/assets/trabalhos/encantadas-dinossauros-mini.webp.asset.json";
import caracol from "@/assets/trabalhos/encantadas-caracol.jpg.asset.json";
import caracolMini from "@/assets/trabalhos/encantadas-caracol-mini.webp.asset.json";
import dupla from "@/assets/trabalhos/encantadas-dupla.jpg.asset.json";
import duplaMini from "@/assets/trabalhos/encantadas-dupla-mini.webp.asset.json";
import quebraCabeca from "@/assets/trabalhos/encantadas-quebra-cabeca.jpg.asset.json";
import quebraCabecaMini from "@/assets/trabalhos/encantadas-quebra-cabeca-mini.webp.asset.json";
import castelo from "@/assets/trabalhos/encantadas-castelo.jpg.asset.json";
import casteloMini from "@/assets/trabalhos/encantadas-castelo-mini.webp.asset.json";
import uniformes from "@/assets/trabalhos/uniformes-fonoaudiologia.jpg.asset.json";
import uniformesMini from "@/assets/trabalhos/uniformes-fonoaudiologia-mini.webp.asset.json";
import toalhasMaria from "@/assets/trabalhos/toalhas-maria-eduarda.jpg.asset.json";
import toalhasMariaMini from "@/assets/trabalhos/toalhas-maria-eduarda-mini.webp.asset.json";
import { categoriaDaFoto } from "./catalog-import";
import farmacia from "@/assets/trabalhos/uniformes-farmacia.jpg.asset.json";
import farmaciaMini from "@/assets/trabalhos/uniformes-farmacia-mini.webp.asset.json";
import iniciais from "@/assets/trabalhos/roupa-bebe-iniciais.jpg.asset.json";
import iniciaisMini from "@/assets/trabalhos/roupa-bebe-iniciais-mini.webp.asset.json";
import leao from "@/assets/trabalhos/roupa-bebe-leao.jpg.asset.json";
import leaoMini from "@/assets/trabalhos/roupa-bebe-leao-mini.webp.asset.json";
import abelhas from "@/assets/trabalhos/roupa-bebe-abelhas.jpg.asset.json";
import abelhasMini from "@/assets/trabalhos/roupa-bebe-abelhas-mini.webp.asset.json";
import vela from "@/assets/trabalhos/vela-batizado.jpg.asset.json";
import velaMini from "@/assets/trabalhos/vela-batizado-mini.webp.asset.json";
import anjo from "@/assets/trabalhos/toalha-batizado-anjo.jpg.asset.json";
import anjoMini from "@/assets/trabalhos/toalha-batizado-anjo-mini.webp.asset.json";
import luanaAtelie from "@/assets/sobre/luana-atelie.jpeg.asset.json";

export const WHATSAPP_NUMERO = "5588993185348";
export const WHATSAPP_EXIBICAO = "+55 88 99318-5348";
export const INSTAGRAM_URL = "https://www.instagram.com/luana.bordados_/";
export const INSTAGRAM_USUARIO = "@luana.bordados_";
export const LOGO_SRC: string = logoAsset.url;
export const FOTO_INICIO = { src: anjoMini.url, alt: "Toalha de batizado com anjinho, nome João Lucas e bordado dourado" };
export const FOTO_SOBRE = { src: luanaAtelie.url, alt: "Luana sorrindo ao lado da máquina de bordar Brother PE810L no ateliê, com bastidores de linha e uma peça em bordado" };

export const whatsappLink = (mensagem?: string) =>
  `https://wa.me/${WHATSAPP_NUMERO}${mensagem ? `?text=${encodeURIComponent(mensagem)}` : ""}`;

export type Categoria = "toalhas" | "bebe" | "batizado" | "naninhas" | "encantadas" | "profissionais";

export const CATEGORIAS: { id: Categoria | "todos"; nome: string }[] = [
  { id: "todos", nome: "Todos" },
  { id: "toalhas", nome: "Toalhas" },
  { id: "bebe", nome: "Linha Bebê" },
  { id: "batizado", nome: "Batizado" },
  { id: "naninhas", nome: "Naninhas" },
  { id: "encantadas", nome: "Toalhas Encantadas" },
  { id: "profissionais", nome: "Bordados Profissionais" },
];

export type FotoProduto = { src: string; miniatura?: string; alt: string; arquivo?: string };
export type Produto = { id: string; nome: string; descricao: string; categoria: Categoria; imagem: string | null; miniatura?: string; fotos?: FotoProduto[]; enquadramento?: "contain" };

const fotoEncantada = (arquivo: string, src: string, miniatura: string, alt: string): FotoProduto => ({ arquivo, src, miniatura, alt });
const novasEncantadas: Produto[] = [
  { id: "encantadas-capivara", nome: "Toalhinha de capivara", descricao: "Nome bordado e capivaras entre flores e borboletas.", categoria: "encantadas", imagem: capivara.url, miniatura: capivaraMini.url, fotos: [fotoEncantada("encantas.jpeg", capivara.url, capivaraMini.url, "Toalhinha com capivaras")] },
  { id: "encantadas-dinossauros", nome: "Toalhinha de dinossauros", descricao: "Toalhinha verde com nome e dinossauros bordados.", categoria: "encantadas", imagem: dinossauros.url, miniatura: dinossaurosMini.url, fotos: [fotoEncantada("encantas1.jpeg", dinossauros.url, dinossaurosMini.url, "Toalhinha com dinossauros")] },
  { id: "encantadas-caracol", nome: "Toalhinhas de bichinhos", descricao: "Bordados de caracol e bichinhos, com nome personalizado.", categoria: "encantadas", imagem: caracol.url, miniatura: caracolMini.url, fotos: [fotoEncantada("encantas3.jpeg", caracol.url, caracolMini.url, "Toalhinha rosa com caracol"), fotoEncantada("encantas4.jpeg", dupla.url, duplaMini.url, "Toalhinhas rosa e lilás com bichinhos")] },
  { id: "encantadas-quebra-cabeca", nome: "Toalhinha de quebra-cabeça", descricao: "Nome bordado junto a peças coloridas de quebra-cabeça.", categoria: "encantadas", imagem: quebraCabeca.url, miniatura: quebraCabecaMini.url, fotos: [fotoEncantada("encantas5.jpeg", quebraCabeca.url, quebraCabecaMini.url, "Toalhinha com quebra-cabeça")] },
  { id: "encantadas-castelo", nome: "Toalhinha de castelo", descricao: "Toalhinha rosa com nome, castelo e coroa bordados.", categoria: "encantadas", imagem: castelo.url, miniatura: casteloMini.url, fotos: [fotoEncantada("encantas6.jpeg", castelo.url, casteloMini.url, "Toalhinha com castelo")] },
].map((produto) => ({ ...produto, categoria: categoriaDaFoto(produto.fotos?.[0]?.arquivo ?? "", "encantadas") ?? "encantadas" }));

export const PRODUTOS: Produto[] = [
  { id: "toalha-banho", nome: "Toalha de banho", descricao: "Bordada com nome, macia e delicada.", categoria: "toalhas", imagem: toalhaBanhoVerde.url },
  { id: "jogo-toalhas", nome: "Jogo de toalhas", descricao: "Par de toalhas com nomes bordados, ideal para presentear.", categoria: "toalhas", imagem: toalhasBanhoNomes.url, fotos: [{ src: toalhasBanhoNomes.url, alt: "Jogo de toalhas com nomes bordados" }, { src: toalhasMaria.url, miniatura: toalhasMariaMini.url, alt: "Jogo de toalhas com bordado Maria Eduarda", arquivo: "WhatsApp_Image_2026-11-13_at_09.37.48_1.jpeg" }] },
  { id: "toalha-profissao", nome: "Toalha de profissão", descricao: "Toalha personalizada com o símbolo da sua profissão.", categoria: "toalhas", imagem: toalhaNutricao.url },
  { id: "fraldas-safari", nome: "Fraldas personalizadas", descricao: "Fraldas de pano com bordados de bichinhos e o nome do bebê.", categoria: "bebe", imagem: fraldasSafari.url },
  { id: "toalha-fralda", nome: "Toalha fralda", descricao: "Leve e prática, com bordado personalizado para o dia a dia.", categoria: "bebe", imagem: fraldaUrsinho.url },
  { id: "kit-fralda-naninha", nome: "Kit fralda + naninha", descricao: "Conjunto combinando fralda bordada e naninha de bichinho.", categoria: "bebe", imagem: kitFraldaNaninha.url },
  { id: "toalha-batizado", nome: "Toalha de batizado", descricao: "Peça especial com bordado religioso para um dia abençoado.", categoria: "batizado", imagem: toalhaBatizadoNossaSenhora.url, fotos: [{ src: toalhaBatizadoNossaSenhora.url, alt: "Toalha de batizado com Nossa Senhora" }, { src: anjo.url, miniatura: anjoMini.url, alt: "Toalha de batizado com anjinho e nome João Lucas", arquivo: "WhatsApp_Image_2026-11-12_at_16.47.58.jpeg" }] },
  { id: "toalha-batismo-floral", nome: "Toalha de batismo floral", descricao: "Bordado delicado com flores, laço e o nome do bebê.", categoria: "batizado", imagem: toalhaBatismoFlores.url },
  { id: "naninha-elefante", nome: "Naninha elefantinho", descricao: "Naninha de pelúcia com o nome bordado, para acalentar o sono.", categoria: "naninhas", imagem: naninhaElefante.url },
  { id: "naninha-flor", nome: "Naninha flor", descricao: "Naninha fofinha em formato de flor, com o nome bordado.", categoria: "naninhas", imagem: naninhaFlor.url },
  { id: "uniformes-fonoaudiologia", nome: "Uniformes de fonoaudiologia", descricao: "Bordados com nomes e identificação da profissão.", categoria: "profissionais", imagem: uniformes.url, miniatura: uniformesMini.url },
  ...novasEncantadas,
  { id: "uniformes-farmacia", nome: "Uniformes com logotipo", descricao: "Peças brancas com logotipo bordado da Farmácia da Lapa.", categoria: "profissionais", imagem: farmacia.url, miniatura: farmaciaMini.url, enquadramento: "contain" },
  { id: "roupas-bebe", nome: "Roupinhas bordadas", descricao: "Roupinhas com nomes, iniciais e detalhes bordados nas golas.", categoria: "bebe", imagem: abelhas.url, miniatura: abelhasMini.url, enquadramento: "contain", fotos: [
    { src: abelhas.url, miniatura: abelhasMini.url, alt: "Roupinha cinza com nome Álvaro e abelhas bordadas", arquivo: "WhatsApp_Image_2026-11-13_at_09.22.02.jpeg" },
    { src: iniciais.url, miniatura: iniciaisMini.url, alt: "Gola branca com iniciais BD e bordado dourado", arquivo: "WhatsApp_Image_2026-11-13_at_09.22.02_1.jpeg" },
    { src: leao.url, miniatura: leaoMini.url, alt: "Roupinha verde com nome Gabriel Filho e leão bordado", arquivo: "WhatsApp_Image_2026-11-13_at_09.22.02_2.jpeg" },
  ] },
  { id: "vela-batizado", nome: "Vela de batizado", descricao: "Vela com laço branco, cruz e inicial bordadas nas fitas.", categoria: "batizado", imagem: vela.url, miniatura: velaMini.url, enquadramento: "contain" },
];
