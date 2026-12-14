// Contatos e catálogo. Para trocar uma foto, coloque o arquivo em public/images/produtos/
// e preencha "imagem" com o caminho (ex.: "/images/produtos/toalha-banho.jpg").
const logoAsset = { url: "/images/logo.png" };
const fraldasSafari = { url: "/images/produtos/fraldas-safari.jpg" };
const fraldaUrsinho = { url: "/images/produtos/fralda-ursinho.jpg" };
const naninhaFlor = { url: "/images/produtos/naninha-flor.jpg" };
const toalhaBatizadoNossaSenhora = { url: "/images/produtos/toalha-batizado-nossa-senhora.jpg" };
const toalhaBanhoVerde = { url: "/images/produtos/toalha-banho-verde.jpg" };
const toalhaNutricao = { url: "/images/produtos/toalha-nutricao.jpg" };
const toalhaBatismoFlores = { url: "/images/produtos/toalha-batismo-flores.jpg" };
const naninhaElefante = { url: "/images/produtos/naninha-elefante.jpg" };
const toalhasBanhoNomes = { url: "/images/produtos/toalhas-banho-nomes.jpg" };
const kitFraldaNaninha = { url: "/images/produtos/kit-fralda-naninha.jpg" };
const capivara = { url: "/images/trabalhos/encantadas-capivara.jpg" };
const capivaraMini = { url: "/images/trabalhos/encantadas-capivara-mini.webp" };
const dinossauros = { url: "/images/trabalhos/encantadas-dinossauros.jpg" };
const dinossaurosMini = { url: "/images/trabalhos/encantadas-dinossauros-mini.webp" };
const caracol = { url: "/images/trabalhos/encantadas-caracol.jpg" };
const caracolMini = { url: "/images/trabalhos/encantadas-caracol-mini.webp" };
const dupla = { url: "/images/trabalhos/encantadas-dupla.jpg" };
const duplaMini = { url: "/images/trabalhos/encantadas-dupla-mini.webp" };
const quebraCabeca = { url: "/images/trabalhos/encantadas-quebra-cabeca.jpg" };
const quebraCabecaMini = { url: "/images/trabalhos/encantadas-quebra-cabeca-mini.webp" };
const castelo = { url: "/images/trabalhos/encantadas-castelo.jpg" };
const casteloMini = { url: "/images/trabalhos/encantadas-castelo-mini.webp" };
const uniformes = { url: "/images/trabalhos/uniformes-fonoaudiologia.jpg" };
const uniformesMini = { url: "/images/trabalhos/uniformes-fonoaudiologia-mini.webp" };
const toalhasMaria = { url: "/images/trabalhos/toalhas-maria-eduarda.jpg" };
const toalhasMariaMini = { url: "/images/trabalhos/toalhas-maria-eduarda-mini.webp" };
import { categoriaDaFoto } from "./catalog-import";
import { FOTOS_NOVAS } from "./new-photos";
const farmacia = { url: "/images/trabalhos/uniformes-farmacia.jpg" };
const farmaciaMini = { url: "/images/trabalhos/uniformes-farmacia-mini.webp" };
const iniciais = { url: "/images/trabalhos/roupa-bebe-iniciais.jpg" };
const iniciaisMini = { url: "/images/trabalhos/roupa-bebe-iniciais-mini.webp" };
const leao = { url: "/images/trabalhos/roupa-bebe-leao.jpg" };
const leaoMini = { url: "/images/trabalhos/roupa-bebe-leao-mini.webp" };
const abelhas = { url: "/images/trabalhos/roupa-bebe-abelhas.jpg" };
const abelhasMini = { url: "/images/trabalhos/roupa-bebe-abelhas-mini.webp" };
const vela = { url: "/images/trabalhos/vela-batizado.jpg" };
const velaMini = { url: "/images/trabalhos/vela-batizado-mini.webp" };
const anjo = { url: "/images/trabalhos/toalha-batizado-anjo.jpg" };
const anjoMini = { url: "/images/trabalhos/toalha-batizado-anjo-mini.webp" };
const luanaAtelie = { url: "/images/sobre/luana-atelie.jpeg" };

import type { VideoProduto } from "./product-media";
const roupasVideo = { url: "/videos/trabalhos/roupas-bebe-detalhes.mp4" };
const roupasCapa = { url: "/images/trabalhos/roupas-bebe-capa.jpg" };
const elefanteHeitor = { url: "/images/modelos/naninha-elefante-heitor.webp" };
const elefanteHeitorMini = { url: "/images/modelos/naninha-elefante-heitor-mini.webp" };
const ursaMaya = { url: "/images/modelos/naninha-ursa-maya.webp" };
const ursaMayaMini = { url: "/images/modelos/naninha-ursa-maya-mini.webp" };
const corujaLaura = { url: "/images/modelos/naninha-corujinha-laura.webp" };
const corujaLauraMini = { url: "/images/modelos/naninha-corujinha-laura-mini.webp" };
const ursoMoises = { url: "/images/modelos/naninha-urso-moises.webp" };
const ursoMoisesMini = { url: "/images/modelos/naninha-urso-moises-mini.webp" };
const batizadoArtony = { url: "/images/modelos/batizado-artony-miguel.webp" };
const batizadoArtonyMini = { url: "/images/modelos/batizado-artony-miguel-mini.webp" };
const fraldasHadassa = { url: "/images/modelos/fraldas-maria-hadassa.webp" };
const fraldasHadassaMini = { url: "/images/modelos/fraldas-maria-hadassa-mini.webp" };
const toalhasSacerdotes = { url: "/images/modelos/toalhas-nomes-sacerdotes.webp" };
const toalhasSacerdotesMini = { url: "/images/modelos/toalhas-nomes-sacerdotes-mini.webp" };
const fraldaLuna = { url: "/images/modelos/fralda-luna.webp" };
const fraldaLunaMini = { url: "/images/modelos/fralda-luna-mini.webp" };

const monogramaConjunto = { url: "/images/modelos/fraldas-monograma-j-conjunto.webp" };
const monogramaConjuntoMini = { url: "/images/modelos/fraldas-monograma-j-conjunto-mini.webp" };
const monogramaJ = { url: "/images/modelos/fraldas-monograma-j.webp" };
const monogramaJMini = { url: "/images/modelos/fraldas-monograma-j-mini.webp" };
const oliviaMaria = { url: "/images/modelos/fraldas-olivia-maria.webp" };
const oliviaMariaMini = { url: "/images/modelos/fraldas-olivia-maria-mini.webp" };
const auroraMaria = { url: "/images/modelos/fraldas-aurora-maria.webp" };
const auroraMariaMini = { url: "/images/modelos/fraldas-aurora-maria-mini.webp" };
const joaquimMiguel = { url: "/images/modelos/fraldas-joaquim-miguel.webp" };
const joaquimMiguelMini = { url: "/images/modelos/fraldas-joaquim-miguel-mini.webp" };
const aurora = { url: "/images/modelos/fraldas-aurora.webp" };
const auroraMini = { url: "/images/modelos/fraldas-aurora-mini.webp" };
const kitDorianVideo = { url: "/videos/modelos/kit-batizado-jose-dorian.mp4" };
const kitDorianCapa = { url: "/images/modelos/kit-batizado-jose-dorian-capa.webp" };
const fraldasLauraVideo = { url: "/videos/modelos/fraldas-laura.mp4" };
const fraldasLauraCapa = { url: "/images/modelos/fraldas-laura-capa.webp" };
const fraldasMariaLauraVideo = { url: "/videos/modelos/fraldas-maria-laura.mp4" };
const fraldasMariaLauraCapa = { url: "/images/modelos/fraldas-maria-laura-capa.webp" };
const batizadoJohnVideo = { url: "/videos/modelos/toalha-batizado-john-kennedy.mp4" };
const batizadoJohnCapa = { url: "/images/modelos/toalha-batizado-john-kennedy-capa.webp" };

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
// Vídeos enviados em 30/11/2026, otimizados em public/videos/modelos com capa em public/images/modelos.
const videoModelo = (id: string, alt: string): VideoProduto => ({ id, tipo: "video", src: `/videos/modelos/${id}.mp4`, miniatura: `/images/modelos/${id}-capa.webp`, alt });
const VIDEOS_FRALDAS_NOVOS: VideoProduto[] = [
  videoModelo("fraldas-nathanael-safari", "Fraldas Nathanael com girafa, leão e zebra bordados"),
  videoModelo("fraldas-rael-safari", "Fraldas Rael com elefante, leão e girafa bordados"),
  videoModelo("fraldas-saulo", "Fraldas Saulo com monograma S, cachorrinho e barrado chevron"),
  videoModelo("fraldas-maria-elisa", "Fraldas Maria Elisa com gaiola, borboleta e flores"),
  videoModelo("fraldas-luis-guilherme", "Fralda Luis Guilherme com dinossauro bordado"),
];
const VIDEOS_GIRAFINHAS: VideoProduto[] = [
  videoModelo("naninha-girafa-maria-isis", "Naninha de girafinha com mantinha rosa e nome Maria Isis"),
  videoModelo("naninha-girafa-davi", "Naninha de girafinha com mantinha amarela e nome Davi"),
];
const videosPorProduto: Record<string, VideoProduto[]> = {
  "roupas-bebe": VIDEOS_TRABALHOS,
  "fraldas-safari": [...VIDEOS_FRALDAS, ...VIDEOS_FRALDAS_NOVOS],
  "toalha-batizado": [VIDEO_BATIZADO, videoModelo("toalha-batismo-joseph", "Toalha Meu Batismo Joseph com pomba e renda")],
  "vela-batizado": [videoModelo("vela-batismo-detalhes", "Vela de batismo com laço de renda e fita prateada")],
  "uniformes-fonoaudiologia": [videoModelo("jaleco-podologa-mirelly", "Jaleco bordado Mirelly Rodrigues Podóloga")],
};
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
    // Inclui também as fotografias que estavam somente na antiga biblioteca online.
    const adicionais = [...(novasFotos[produto.id] ?? []), ...FOTOS_NOVAS.filter((f) => f.produto === produto.id).map(({ produto: _p, ...foto }) => foto)];
    let fotos = adicionais.length ? [...(produto.fotos ?? (produto.imagem ? [{ src: produto.imagem, alt: produto.nome, ...(produto.miniatura ? { miniatura: produto.miniatura } : {}) }] : [])), ...adicionais] : produto.fotos;
    const principal = produto.id === "uniformes-fonoaudiologia" ? fotos?.find((foto) => foto.arquivo === "WhatsApp_Image_2026-12-02_at_16.38.51.jpeg") : undefined;
    if (principal && fotos) fotos = [principal, ...fotos.filter((foto) => foto !== principal)];
    return { ...produto, ...(principal ? { imagem: principal.src, miniatura: principal.miniatura } : {}), enquadramento: "contain" as const, ...(fotos ? { fotos } : {}), ...(videosPorProduto[produto.id] ? { videos: videosPorProduto[produto.id] } : {}) };
  }),
  { id: "naninhas-ursinhos", nome: "Naninhas de ursinhos", descricao: "Ursinhos com mantinha e nome bordado.", categoria: "naninhas", imagem: ursaMaya.url, miniatura: ursaMayaMini.url, enquadramento: "contain", fotos: [
    fotoNova(ursaMaya.url, ursaMayaMini.url, "Naninha rosa com ursinha, laço e nome Maya", "bicho2.jpeg"),
    fotoNova(ursoMoises.url, ursoMoisesMini.url, "Naninha azul com ursinho e nome Moisés", "bicho4.jpeg"),
  ] },
  { id: "naninha-corujinha", nome: "Naninha corujinha", descricao: "Corujinha rosa com mantinha personalizada.", categoria: "naninhas", imagem: corujaLaura.url, miniatura: corujaLauraMini.url, enquadramento: "contain", fotos: [fotoNova(corujaLaura.url, corujaLauraMini.url, "Naninha rosa de corujinha com nome Laura", "bicho3.jpeg")] },
  { id: "kit-batizado", nome: "Kit de batizado", videos: [VIDEO_KIT], descricao: "Toalha bordada e vela com laço para o batizado.", categoria: "batizado", imagem: batizadoArtony.url, miniatura: batizadoArtonyMini.url, enquadramento: "contain", fotos: [fotoNova(batizadoArtony.url, batizadoArtonyMini.url, "Toalha de batizado Artony Miguel com pomba e vela decorada", "vela1.jpeg")] },
  { id: "naninhas-girafinha", nome: "Naninhas de girafinha", videos: VIDEOS_GIRAFINHAS, descricao: "Girafinha com mantinha e nome bordado.", categoria: "naninhas", imagem: "/images/modelos/naninha-girafa-maria-isis-capa.webp", enquadramento: "contain", fotos: FOTOS_NOVAS.filter((f) => f.produto === "naninhas-girafinha").map(({ produto: _p, ...foto }) => foto) },
];
