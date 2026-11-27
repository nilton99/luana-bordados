import { createFileRoute } from "@tanstack/react-router";
import { useSuspenseQuery } from '@tanstack/react-query';
import { catalogQuery } from '@/lib/cms-query';
import { PublicCollections } from '@/components/site/PublicCollections';
import { Header } from "@/components/site/Header";
import { Catalog } from "@/components/site/Catalog";
import { Logo } from "@/components/site/Logo";
import { PhotoPlaceholder } from "@/components/site/PhotoPlaceholder";
import { InstagramIcon, WhatsAppIcon } from "@/components/site/Icons";
import { FOTO_INICIO, FOTO_SOBRE, INSTAGRAM_URL, INSTAGRAM_USUARIO, WHATSAPP_EXIBICAO, whatsappLink } from "@/data/site";

export const Route = createFileRoute("/")({
  loader: ({context}) => context.queryClient.ensureQueryData(catalogQuery),
  head: () => ({
    meta: [
      { title: "Luana Bordados — Bordados artesanais personalizados" },
      { name: "description", content: "Toalhas, linha bebê e batizado bordados à mão, com 10 anos de experiência. Encomendas pelo WhatsApp." },
      { property: "og:title", content: "Luana Bordados — Feito à mão, com carinho" },
      { property: "og:description", content: "Peças personalizadas que transformam momentos especiais em lembranças inesquecíveis." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const WA = whatsappLink("Olá, Luana! Gostaria de fazer uma encomenda.");
const ext = { target: "_blank", rel: "noopener noreferrer" } as const;

function Index() {
  const { data } = useSuspenseQuery(catalogQuery);
  const inicio = data.contents.find(c => c.id === 'inicio');
  const sobre = data.contents.find(c => c.id === 'sobre');
  const catalogo = data.contents.find(c => c.id === 'produtos');
  const galeria = data.contents.find(c => c.id === 'galeria');
  const videos = data.contents.find(c => c.id === 'videos');
  const contato = data.contents.find(c => c.id === 'contato');
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        {inicio && <section id="inicio" className="section overflow-hidden">
          <div className="container-site grid items-center gap-12 md:grid-cols-2">
            <div>
              <p className="eyebrow">Artesanato personalizado</p>
              <h1 className="font-display text-5xl leading-[1.05] text-foreground sm:text-6xl">
                {inicio.title}
              </h1>
              <p className="mt-6 max-w-md text-lg text-muted-foreground">{inicio.body}</p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a href="#produtos" className="btn-primary">Conheça os produtos</a>
                <a href={WA} {...ext} className="btn-outline"><WhatsAppIcon className="h-4 w-4" /> Falar pelo WhatsApp</a>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-[4/5] overflow-hidden rounded-t-full border border-border shadow-soft">
                 <PhotoPlaceholder src={inicio.image_url ?? FOTO_INICIO.src} alt={FOTO_INICIO.alt} className="object-contain" />
              </div>
              <div className="absolute -bottom-6 -left-4 rounded-2xl bg-card p-5 shadow-soft sm:-left-8">
                <p className="font-display text-5xl text-primary">10</p>
                <p className="text-sm text-muted-foreground">anos de<br />experiência</p>
              </div>
            </div>
          </div>
        </section>}

        {sobre && <section id="sobre" className="section">
          <div className="container-site grid gap-12 md:grid-cols-[1fr_1.2fr] md:items-center">
            <div className="aspect-[4/3] overflow-hidden rounded-[2rem] border border-border shadow-soft">
              <PhotoPlaceholder src={sobre.image_url ?? FOTO_SOBRE.src} alt={FOTO_SOBRE.alt} className="object-left" />
            </div>
            <div>
              <p className="eyebrow">Sobre a Luana</p>
               <h2 className="section-title">{sobre.title}</h2>
               <p className="mt-5 text-lg text-muted-foreground">{sobre.body}</p>
              <ul className="mt-8 grid gap-4 sm:grid-cols-3">
                {[["Artesanal", "Cada peça feita à mão, uma a uma."], ["Experiência", "10 anos de técnica e cuidado."], ["Personalizado", "Nomes, cores e detalhes do seu jeito."]].map(([t, d]) => (
                  <li key={t} className="rounded-2xl border border-border bg-card p-4">
                    <p className="font-display text-xl text-primary">{t}</p>
                    <p className="mt-1 text-sm text-muted-foreground">{d}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>}

        {catalogo && <Catalog produtos={data.products} title={catalogo.title} description={catalogo.body} />}
        {galeria && <PublicCollections media={data.media} kind="foto" title={galeria.title} />}
        {videos && <PublicCollections media={data.media} kind="video" title={videos.title} />}

        <section className="section">
          <div className="container-site rounded-[2rem] bg-primary px-6 py-14 text-center text-primary-foreground sm:px-12">
            <h2 className="font-display text-4xl sm:text-5xl">Do seu jeitinho, com um toque especial.</h2>
            <p className="mx-auto mt-4 max-w-lg opacity-90">Entre em contato e converse sobre sua encomenda personalizada.</p>
            <a href={WA} {...ext} className="btn-light mt-8"><WhatsAppIcon className="h-4 w-4" /> Conversar com a Luana</a>
          </div>
        </section>

        <section className="section pt-0">
          <div className="container-site flex flex-col items-center gap-4 text-center">
            <InstagramIcon className="h-8 w-8 text-primary" />
            <h2 className="section-title">Acompanhe os trabalhos no Instagram</h2>
            <p className="max-w-md text-muted-foreground">Novidades, bastidores e encomendas recém-finalizadas em {INSTAGRAM_USUARIO}.</p>
            <a href={INSTAGRAM_URL} {...ext} className="btn-outline">Seguir {INSTAGRAM_USUARIO}</a>
          </div>
        </section>

        {contato && <section id="contato" className="section bg-secondary/50">
          <div className="container-site text-center">
            <p className="eyebrow">Contato</p>
             <h2 className="section-title">{contato.title}</h2>
             <p className="mx-auto mt-4 max-w-md text-muted-foreground">{contato.body}</p>
            <a href={whatsappLink()} {...ext} className="mt-6 inline-block font-display text-3xl text-primary hover:underline">{WHATSAPP_EXIBICAO}</a>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <a href={WA} {...ext} className="btn-primary"><WhatsAppIcon className="h-4 w-4" /> Chamar no WhatsApp</a>
              <a href={INSTAGRAM_URL} {...ext} className="btn-outline"><InstagramIcon className="h-4 w-4" /> Instagram</a>
            </div>
          </div>
        </section>}
      </main>

      <footer className="border-t border-border py-10">
        <div className="container-site flex flex-col items-center gap-6 text-center md:flex-row md:justify-between md:text-left">
          <Logo className="h-16" />
          <nav className="flex gap-6 text-sm text-muted-foreground" aria-label="Rodapé">
            <a href="#inicio">Início</a><a href="#produtos">Produtos</a><a href="#sobre">Sobre</a><a href="#contato">Contato</a>
          </nav>
          <div className="flex gap-4 text-primary">
            <a href={INSTAGRAM_URL} {...ext} aria-label="Instagram"><InstagramIcon /></a>
            <a href={whatsappLink()} {...ext} aria-label="WhatsApp"><WhatsAppIcon /></a>
          </div>
        </div>
        <p className="mt-6 text-center text-xs text-muted-foreground">© {new Date().getFullYear()} Luana Bordados. Todos os direitos reservados.</p>
      </footer>

      <a href={WA} {...ext} aria-label="Falar pelo WhatsApp" className="fab-whatsapp"><WhatsAppIcon className="h-7 w-7" /></a>
    </div>
  );
}
