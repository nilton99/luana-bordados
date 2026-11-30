import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { Header } from "@/components/site/Header";
import { Hero } from "@/components/site/Hero";
import { Catalog } from "@/components/site/Catalog";
import { About, Backstage, Contact, Footer, HowToOrder, Moments, Testimonials } from "@/components/site/Sections";
import { ScrollThread } from "@/components/site/Embroidery";
import { WhatsAppIcon } from "@/components/site/Icons";
import { INSTAGRAM_URL, LOGO_SRC, PRODUTOS, WHATSAPP_EXIBICAO, whatsappLink } from "@/data/site";
import { SITE_URL, codigoDoProduto, type Ocasiao } from "@/data/catalog-meta";
import { midiasDoProduto } from "@/data/product-media";

type Busca = { produto?: string; modelo?: number };

export const Route = createFileRoute("/")({
  validateSearch: (s: Record<string, unknown>): Busca => {
    const produto = typeof s["produto"] === "string" && PRODUTOS.some((p) => p.id === s["produto"]) ? s["produto"] : undefined;
    const modelo = Number(s["modelo"]);
    return { ...(produto ? { produto } : {}), ...(produto && Number.isInteger(modelo) && modelo > 0 ? { modelo } : {}) };
  },
  head: ({ match }) => {
    const produto = PRODUTOS.find((p) => p.id === match.search.produto);
    const midia = produto ? midiasDoProduto(produto)[(match.search.modelo ?? 1) - 1] : undefined;
    const titulo = produto ? `${produto.nome} (${codigoDoProduto(produto)}) — Luana Bordados` : "Luana Bordados — Onde cada ponto conta uma história";
    const descricao = produto ? `${produto.descricao} Bordado artesanal personalizado. Peça seu orçamento pelo WhatsApp.` : "Toalhas, linha bebê, naninhas e batizado bordados à mão, com 10 anos de experiência. Peças personalizadas sob encomenda pelo WhatsApp.";
    const imagem = midia?.tipo === "foto" ? midia.src : midia?.miniatura;
    return {
      meta: [
        { title: titulo },
        { name: "description", content: descricao },
        { property: "og:title", content: titulo },
        { property: "og:description", content: descricao },
        { property: "og:type", content: produto ? "product" : "website" },
        { property: "og:url", content: produto ? `${SITE_URL}/?produto=${produto.id}${match.search.modelo ? `&modelo=${match.search.modelo}` : ""}` : SITE_URL },
        { name: "twitter:card", content: "summary_large_image" },
        ...(imagem ? [{ property: "og:image", content: `${SITE_URL}${imagem}` }, { name: "twitter:image", content: `${SITE_URL}${imagem}` }] : []),
      ],
      links: [{ rel: "canonical", href: SITE_URL + "/" }],
      scripts: [{
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org", "@type": "Store", name: "Luana Bordados", url: SITE_URL, image: `${SITE_URL}${LOGO_SRC}`,
          description: "Bordados artesanais personalizados: toalhas, linha bebê, naninhas, batizado e bordados profissionais.",
          telephone: WHATSAPP_EXIBICAO, sameAs: [INSTAGRAM_URL], priceRange: "Sob consulta",
        }),
      }],
    };
  },
  component: Index,
});

function Index() {
  const busca = Route.useSearch();
  const navigate = useNavigate({ from: "/" });
  const [ocasiao, setOcasiao] = useState<Ocasiao | null>(null);
  const [focarOrcamento, setFocarOrcamento] = useState(false);
  const abrir = (produto: string, modelo: number, orcamento = false) => {
    setFocarOrcamento(orcamento);
    void navigate({ search: { produto, modelo: modelo + 1 }, replace: true, resetScroll: false });
  };
  const escolherOcasiao = (o: Ocasiao | null) => {
    setOcasiao(o);
    if (o) document.getElementById("catalogo")?.scrollIntoView({ behavior: "smooth" });
  };
  return (
    <div className="relative min-h-screen overflow-x-clip">
      <a href="#catalogo" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-full focus:bg-card focus:px-4 focus:py-2">Pular para o catálogo</a>
      <Header />
      <main className="relative">
        <ScrollThread />
        <Hero />
        <Catalog produtoAtivo={busca.produto} modelo={(busca.modelo ?? 1) - 1} focarOrcamento={focarOrcamento}
          onAbrir={abrir} onModelo={(i) => void navigate({ search: (s) => ({ ...s, modelo: i + 1 }), replace: true, resetScroll: false })}
          onFechar={() => void navigate({ search: {}, replace: true, resetScroll: false })} ocasiao={ocasiao} onOcasiao={setOcasiao} />
        <Moments onEscolher={escolherOcasiao} />
        <About />
        <Backstage onAbrir={(id, m) => abrir(id, m)} />
        <HowToOrder />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
      <a href={whatsappLink("Olá, Luana! Conheci seu trabalho pelo site e gostaria de fazer uma encomenda.")} target="_blank" rel="noopener noreferrer" aria-label="Falar pelo WhatsApp" className="fab-whatsapp"><WhatsAppIcon className="h-7 w-7" /></a>
    </div>
  );
}
