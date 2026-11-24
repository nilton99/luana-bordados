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

import type { VideoProduto } from "./product-media";
import roupasVideo from "@/assets/trabalhos/roupas-bebe-detalhes.mp4.asset.json";
import roupasCapa from "@/assets/trabalhos/roupas-bebe-capa.jpg.asset.json";
import elefanteHeitor from "@/assets/modelos/naninha-elefante-heitor.webp.asset.json";
import elefanteHeitorMini from "@/assets/modelos/naninha-elefante-heitor-mini.webp.asset.json";
import ursaMaya from "@/assets/modelos/naninha-ursa-maya.webp.asset.json";
import ursaMayaMini from "@/assets/modelos/naninha-ursa-maya-mini.webp.asset.json";
import corujaLaura from "@/assets/modelos/naninha-corujinha-laura.webp.asset.json";
import corujaLauraMini from "@/assets/modelos/naninha-corujinha-laura-mini.webp.asset.json";
import ursoMoises from "@/assets/modelos/naninha-urso-moises.webp.asset.json";
import ursoMoisesMini from "@/assets/modelos/naninha-urso-moises-mini.webp.asset.json";
import batizadoArtony from "@/assets/modelos/batizado-artony-miguel.webp.asset.json";
import batizadoArtonyMini from "@/assets/modelos/batizado-artony-miguel-mini.webp.asset.json";
import fraldasHadassa from "@/assets/modelos/fraldas-maria-hadassa.webp.asset.json";
import fraldasHadassaMini from "@/assets/modelos/fraldas-maria-hadassa-mini.webp.asset.json";
import toalhasSacerdotes from "@/assets/modelos/toalhas-nomes-sacerdotes.webp.asset.json";
import toalhasSacerdotesMini from "@/assets/modelos/toalhas-nomes-sacerdotes-mini.webp.asset.json";
import fraldaLuna from "@/assets/modelos/fralda-luna.webp.asset.json";
import fraldaLunaMini from "@/assets/modelos/fralda-luna-mini.webp.asset.json";

import monogramaConjunto from "@/assets/modelos/fraldas-monograma-j-conjunto.webp.asset.json";
import monogramaConjuntoMini from "@/assets/modelos/fraldas-monograma-j-conjunto-mini.webp.asset.json";
import monogramaJ from "@/assets/modelos/fraldas-monograma-j.webp.asset.json";
import monogramaJMini from "@/assets/modelos/fraldas-monograma-j-mini.webp.asset.json";
import oliviaMaria from "@/assets/modelos/fraldas-olivia-maria.webp.asset.json";
import oliviaMariaMini from "@/assets/modelos/fraldas-olivia-maria-mini.webp.asset.json";
import auroraMaria from "@/assets/modelos/fraldas-aurora-maria.webp.asset.json";
import auroraMariaMini from "@/assets/modelos/fraldas-aurora-maria-mini.webp.asset.json";
import joaquimMiguel from "@/assets/modelos/fraldas-joaquim-miguel.webp.asset.json";
import joaquimMiguelMini from "@/assets/modelos/fraldas-joaquim-miguel-mini.webp.asset.json";
import aurora from "@/assets/modelos/fraldas-aurora.webp.asset.json";
import auroraMini from "@/assets/modelos/fraldas-aurora-mini.webp.asset.json";
import kitDorianVideo from "@/assets/modelos/kit-batizado-jose-dorian.mp4.asset.json";
import kitDorianCapa from "@/assets/modelos/kit-batizado-jose-dorian-capa.webp.asset.json";
import fraldasLauraVideo from "@/assets/modelos/fraldas-laura.mp4.asset.json";
import fraldasLauraCapa from "@/assets/modelos/fraldas-laura-capa.webp.asset.json";
import fraldasMariaLauraVideo from "@/assets/modelos/fraldas-maria-laura.mp4.asset.json";
import fraldasMariaLauraCapa from "@/assets/modelos/fraldas-maria-laura-capa.webp.asset.json";
import batizadoJohnVideo from "@/assets/modelos/toalha-batizado-john-kennedy.mp4.asset.json";
import batizadoJohnCapa from "@/assets/modelos/toalha-batizado-john-kennedy-capa.webp.asset.json";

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
  { id: "encantadas", nome: "Toalhas Infantis" },
  { id: "profissionais", nome: "Bordados Profissionais" },
];

export type FotoProduto = { src: string; miniatura?: string; alt: string; arquivo?: string };
export type Produto = { id: string; nome: string; descricao: string; categoria: Categoria; imagem: string | null; miniatura?: string; fotos?: FotoProduto[]; enquadramento?: "contain"; videos?: VideoProduto[] };

const fotoEncantada = (arquivo: string, src: string, miniatura: string, alt: string): FotoProduto => ({ arquivo, src, miniatura, alt });
const novasEncantadas: Produto[] = [
  { id: "encantadas-capivara", nome: "Toalhinha de capivara", descricao: "Nome bordado e capivaras entre flores e borboletas.", categoria: "encantadas", imagem: capivara.url, miniatura: capivaraMini.url, fotos: [fotoEncantada("encantas.jpeg", capivara.url, capivaraMini.url, "Toalhinha com capivaras")] },
  { id: "encantadas-dinossauros", nome: "Toalhinha de dinossauros", descricao: "Toalhinha verde com nome e dinossauros bordados.", categoria: "encantadas", imagem: dinossauros.url, miniatura: dinossaurosMini.url, fotos: [fotoEncantada("encantas1.jpeg", dinossauros.url, dinossaurosMini.url, "Toalhinha com dinossauros")] },
  { id: "encantadas-caracol", nome: "Toalhinhas de bichinhos", descricao: "Bordados de caracol e bichinhos, com nome personalizado.", categoria: "encantadas", imagem: caracol.url, miniatura: caracolMini.url, fotos: [fotoEncantada("encantas3.jpeg", caracol.url, caracolMini.url, "Toalhinha rosa com caracol"), fotoEncantada("encantas4.jpeg", dupla.url, duplaMini.url, "Toalhinhas rosa e lilás com bichinhos")] },
  { id: "encantadas-quebra-cabeca", nome: "Toalhinha de quebra-cabeça", descricao: "Nome bordado junto a peças coloridas de quebra-cabeça.", categoria: "encantadas", imagem: quebraCabeca.url, miniatura: quebraCabecaMini.url, fotos: [fotoEncantada("encantas5.jpeg", quebraCabeca.url, quebraCabecaMini.url, "Toalhinha com quebra-cabeça")] },
  { id: "encantadas-castelo", nome: "Toalhinha de castelo", descricao: "Toalhinha rosa com nome, castelo e coroa bordados.", categoria: "encantadas", imagem: castelo.url, miniatura: casteloMini.url, fotos: [fotoEncantada("encantas6.jpeg", castelo.url, casteloMini.url, "Toalhinha com castelo")] },
].map((produto) => ({ ...produto, categoria: categoriaDaFoto(produto.fotos?.[0]?.arquivo ?? "", "encantadas") ?? "encantadas" }));

const produtosExistentes: Produto[] = [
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


const VIDEO_KIT: VideoProduto = { id: "kit-batizado-jose-dorian", tipo: "video", src: kitDorianVideo.url, miniatura: kitDorianCapa.url, alt: "Kit de batizado José Dorian com toalha bordada e vela" };
const VIDEO_BATIZADO: VideoProduto = { id: "batizado-john-kennedy", tipo: "video", src: batizadoJohnVideo.url, miniatura: batizadoJohnCapa.url, alt: "Toalha Meu Batizado John Kennedy com bordado dourado" };
const VIDEOS_FRALDAS: VideoProduto[] = [
  { id: "fraldas-laura", tipo: "video", src: fraldasLauraVideo.url, miniatura: fraldasLauraCapa.url, alt: "Fraldas Laura com flores e monograma rosa" },
  { id: "fraldas-maria-laura", tipo: "video", src: fraldasMariaLauraVideo.url, miniatura: fraldasMariaLauraCapa.url, alt: "Fraldas Maria Laura com personagens bordados e acabamento floral" },
];
export const VIDEOS_TRABALHOS: VideoProduto[] = [
  { id: "roupas-bebe-video", tipo: "video", src: roupasVideo.url, miniatura: roupasCapa.url, alt: "Detalhes das roupinhas bordadas para bebês" },
];
const videosPorProduto: Record<string, VideoProduto[]> = { "roupas-bebe": VIDEOS_TRABALHOS, "fraldas-safari": VIDEOS_FRALDAS, "toalha-batizado": [VIDEO_BATIZADO] };
const fotoNova = (src: string, miniatura: string, alt: string, arquivo: string): FotoProduto => ({ src, miniatura, alt, arquivo });
const elefanteFoto = fotoNova(elefanteHeitor.url, elefanteHeitorMini.url, "Naninha verde de elefantinho com nome Heitor", "bicho1.jpeg");
const novasFotos: Record<string, FotoProduto[]> = {
  "naninha-elefante": [elefanteFoto],
  "jogo-toalhas": [fotoNova(toalhasSacerdotes.url, toalhasSacerdotesMini.url, "Toalhas marrons com nomes de sacerdotes bordados", "WhatsApp_Image_2026-11-12_at_16.47.55.jpeg")],
  "fraldas-safari": [
    fotoNova(fraldasHadassa.url, fraldasHadassaMini.url, "Fraldas Maria Hadassa com flores, borboletas e laços", "WhatsApp_Image_2026-11-12_at_16.47.55_5.jpeg"),
    fotoNova(monogramaConjunto.url, monogramaConjuntoMini.url, "Conjunto de fraldas e peças com monograma J verde e dourado", "WhatsApp_Image_2026-11-12_at_16.47.56_2.jpeg"),
    fotoNova(monogramaJ.url, monogramaJMini.url, "Fraldas brancas com monograma J e acabamento verde", "WhatsApp_Image_2026-11-12_at_16.47.56_4.jpeg"),
    fotoNova(oliviaMaria.url, oliviaMariaMini.url, "Fraldas Olivia Maria com flores, borboletas e acabamento rosa", "WhatsApp_Image_2026-11-12_at_16.47.57_1.jpeg"),
    fotoNova(auroraMaria.url, auroraMariaMini.url, "Fraldas Aurora Maria com passarinhos, ninhos e flores", "WhatsApp_Image_2026-11-12_at_16.47.57_2.jpeg"),
    fotoNova(joaquimMiguel.url, joaquimMiguelMini.url, "Fraldas Joaquim Miguel com safari e ursinho aviador", "WhatsApp_Image_2026-11-12_at_16.47.57_3.jpeg"),
    fotoNova(aurora.url, auroraMini.url, "Fraldas Aurora com borboletas, laços e flores", "WhatsApp_Image_2026-11-12_at_16.47.57_4.jpeg"),
    fotoNova(fraldaLuna.url, fraldaLunaMini.url, "Fralda Luna com borboleta e acabamento floral rosa", "WhatsApp_Image_2026-11-12_at_16.47.56_1.jpeg"),
  ],
};

export const PRODUTOS: Produto[] = [
  ...produtosExistentes.map((produto) => {
    const adicionais = novasFotos[produto.id];
    const fotos = adicionais ? [...(produto.fotos ?? (produto.imagem ? [{ src: produto.imagem, alt: produto.nome, ...(produto.miniatura ? { miniatura: produto.miniatura } : {}) }] : [])), ...adicionais] : produto.fotos;
    return { ...produto, enquadramento: "contain" as const, ...(fotos ? { fotos } : {}), ...(videosPorProduto[produto.id] ? { videos: videosPorProduto[produto.id] } : {}) };
  }),
  { id: "naninhas-ursinhos", nome: "Naninhas de ursinhos", descricao: "Ursinhos com mantinha e nome bordado.", categoria: "naninhas", imagem: ursaMaya.url, miniatura: ursaMayaMini.url, enquadramento: "contain", fotos: [
    fotoNova(ursaMaya.url, ursaMayaMini.url, "Naninha rosa com ursinha, laço e nome Maya", "bicho2.jpeg"),
    fotoNova(ursoMoises.url, ursoMoisesMini.url, "Naninha azul com ursinho e nome Moisés", "bicho4.jpeg"),
  ] },
  { id: "naninha-corujinha", nome: "Naninha corujinha", descricao: "Corujinha rosa com mantinha personalizada.", categoria: "naninhas", imagem: corujaLaura.url, miniatura: corujaLauraMini.url, enquadramento: "contain", fotos: [fotoNova(corujaLaura.url, corujaLauraMini.url, "Naninha rosa de corujinha com nome Laura", "bicho3.jpeg")] },
  { id: "kit-batizado", nome: "Kit de batizado", videos: [VIDEO_KIT], descricao: "Toalha bordada e vela com laço para o batizado.", categoria: "batizado", imagem: batizadoArtony.url, miniatura: batizadoArtonyMini.url, enquadramento: "contain", fotos: [fotoNova(batizadoArtony.url, batizadoArtonyMini.url, "Toalha de batizado Artony Miguel com pomba e vela decorada", "vela1.jpeg")] },
];
