import { HeartHandshake, MessageCircle, Palette, Scissors, Sparkles } from "lucide-react";
import { FOTO_SOBRE, INSTAGRAM_URL, INSTAGRAM_USUARIO, PRODUTOS, VIDEOS_TRABALHOS, WHATSAPP_EXIBICAO, whatsappLink } from "@/data/site";
import { midiasDoProduto, type VideoProduto } from "@/data/product-media";
import { OCASIOES, ocasioesDoProduto, type Ocasiao } from "@/data/catalog-meta";
import { pausarOutrosVideos } from "@/lib/video-playback";
import { InstagramIcon, WhatsAppIcon } from "./Icons";
import { EmbroideredFlower, Spool, StitchDivider } from "./Embroidery";
import { Logo } from "./Logo";
import { LINKS_NAV } from "./Header";

const ext = { target: "_blank", rel: "noopener noreferrer" } as const;

export function Moments({ onEscolher }: { onEscolher: (o: Ocasiao) => void }) {
  const capas = OCASIOES.map((o) => {
    const produtos = PRODUTOS.filter((p) => ocasioesDoProduto(p).includes(o.id));
    return { ...o, total: produtos.length, capa: produtos[(o.id.length) % Math.max(produtos.length, 1)] };
  }).filter((o) => o.total > 0 && o.capa);
  return (
    <section id="momentos" className="section bg-secondary/60">
      <div className="container-site">
        <p className="eyebrow">Ocasiões</p>
        <h2 className="section-title max-w-3xl">Bordados para momentos que merecem ser <em className="text-primary">lembrados.</em></h2>
        <ul className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-4">
          {capas.map((o, i) => (
            <li key={o.id} className={i === 0 || i === 5 ? "md:col-span-2 md:row-span-2" : ""}>
              <button type="button" onClick={() => onEscolher(o.id)} className="group relative block h-full min-h-48 w-full overflow-hidden rounded-2xl text-left relief focus-visible:outline-2 focus-visible:outline-primary">
                <img src={(i === 0 || i === 5 ? o.capa?.imagem : o.capa?.miniatura) ?? o.capa?.imagem ?? ""} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                <span className="absolute inset-0 bg-gradient-to-t from-walnut/85 via-walnut/25 to-transparent" />
                <span className="absolute inset-2 rounded-xl border border-dashed border-primary-foreground/40" />
                <span className="relative flex h-full flex-col justify-end p-5 text-primary-foreground">
                  <span className="font-display text-2xl leading-tight md:text-3xl">{o.nome}</span>
                  <span className="mt-1 text-xs opacity-85 md:text-sm">{o.frase}</span>
                  <span className="mt-2 text-[11px] tracking-widest uppercase opacity-80">{o.total} {o.total === 1 ? "produto" : "produtos"} →</span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function About() {
  return (
    <section id="sobre" className="section">
      <div className="container-site grid gap-14 lg:grid-cols-[1fr_1.05fr] lg:items-center">
        <div className="relative">
          <div className="absolute -inset-4 -rotate-2 rounded-[2rem] bg-rose/60" aria-hidden="true" />
          <figure className="stitched relative overflow-hidden rounded-[1.75rem] border border-border bg-card p-3 relief">
            <img src={FOTO_SOBRE.src} alt={FOTO_SOBRE.alt} loading="lazy" className="aspect-[4/3] w-full rounded-[1.25rem] object-cover object-left" />
            <figcaption className="script px-2 pt-3 pb-1 text-2xl">Luana, no ateliê</figcaption>
          </figure>
          <EmbroideredFlower className="absolute -top-10 -right-6 h-28 w-28 rotate-12" petal="var(--primary)" />
        </div>
        <div>
          <p className="eyebrow">Sobre a Luana</p>
          <h2 className="section-title">Por trás de cada ponto, existe uma <em className="text-primary">história.</em></h2>
          <p className="mt-6 text-lg text-muted-foreground">Há 10 anos, Luana transforma tecidos em peças especiais. Cada trabalho é produzido artesanalmente, com dedicação, cuidado e carinho em cada detalhe.</p>
          <StitchDivider className="my-8 h-5 w-full max-w-sm" />
          <ul className="grid gap-4 sm:grid-cols-3">
            {[["Artesanal", "Cada peça feita à mão, uma a uma."], ["Experiência", "10 anos de técnica e cuidado."], ["Personalizado", "Nomes, cores e detalhes do seu jeito."]].map(([t, d]) => (
              <li key={t} className="stitched rounded-2xl border border-border linen p-5 relief">
                <p className="font-display text-2xl text-primary">{t}</p>
                <p className="mt-1 text-sm text-muted-foreground">{d}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function todosOsVideos() {
  const vistos = new Set<string>();
  const lista: (VideoProduto & { produto?: string })[] = [];
  for (const v of VIDEOS_TRABALHOS) { vistos.add(v.src); lista.push(v); }
  for (const p of PRODUTOS) for (const m of midiasDoProduto(p)) if (m.tipo === "video" && !vistos.has(m.src)) { vistos.add(m.src); lista.push({ ...m, produto: p.id }); }
  return lista;
}

export function Backstage({ onAbrir }: { onAbrir: (id: string, modelo: number) => void }) {
  const videos = todosOsVideos();
  const detalhes = PRODUTOS.flatMap((p) => midiasDoProduto(p).map((m, i) => ({ p, m, i }))).filter(({ m }) => m.tipo === "foto" && m.miniatura).slice(0, 14);
  return (
    <section id="bastidores" className="section overflow-hidden bg-walnut text-primary-foreground">
      <div className="pointer-events-none absolute inset-0 opacity-40" style={{ backgroundImage: "var(--linen-texture)" }} aria-hidden="true" />
      <div className="container-site relative">
        <div className="grid gap-6 md:grid-cols-[1.2fr_1fr] md:items-end">
          <div>
            <p className="eyebrow !text-rose">Bastidores do ateliê</p>
            <h2 className="section-title !text-primary-foreground">A magia acontece nos <em className="text-rose">detalhes.</em></h2>
          </div>
          <p className="opacity-80">Linhas, tecidos, a máquina trabalhando e o acabamento de cada encomenda. Toque para assistir — os vídeos só tocam quando você quiser.</p>
        </div>
        <ul className="mt-12 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4" aria-label="Vídeos do ateliê">
          {videos.map((v) => (
            <li key={v.id} className="w-[68vw] max-w-[17rem] shrink-0 snap-start">
              <div className="overflow-hidden rounded-2xl border border-dashed border-rose/50 bg-foreground/20 p-1.5">
                <video aria-label={v.alt} className="aspect-[9/16] w-full rounded-xl bg-walnut object-cover" controls playsInline preload="none" poster={v.miniatura} onPlay={(e) => pausarOutrosVideos(e.currentTarget)}>
                  <source src={v.src} type="video/mp4" />Seu navegador não suporta este vídeo.
                </video>
              </div>
              <p className="mt-3 text-sm opacity-85">{v.alt}</p>
            </li>
          ))}
        </ul>
        <div className="mt-12 flex gap-3 overflow-x-auto pb-2" aria-label="Detalhes dos bordados">
          {detalhes.map(({ p, m, i }) => (
            <button type="button" key={m.id} onClick={() => onAbrir(p.id, i)} className="group relative h-28 w-28 shrink-0 overflow-hidden rounded-full border-4 border-gold/60 md:h-32 md:w-32" aria-label={`Ver ${m.alt}`}>
              <img src={m.miniatura} alt="" loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110" />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

const ETAPAS = [
  { icone: Sparkles, titulo: "Escolha seu modelo", texto: "Navegue pelo catálogo e abra os modelos que você mais gostou." },
  { icone: Palette, titulo: "Personalize os detalhes", texto: "Nome, cores, quantidade e data — tudo opcional." },
  { icone: MessageCircle, titulo: "Solicite pelo WhatsApp", texto: "A mensagem chega pronta; você revisa e envia." },
  { icone: HeartHandshake, titulo: "Receba sua peça", texto: "Feita especialmente para você, ponto a ponto." },
];

export function HowToOrder() {
  return (
    <section id="como-encomendar" className="section">
      <div className="container-site">
        <div className="text-center">
          <p className="eyebrow">Como encomendar</p>
          <h2 className="section-title">Do seu jeitinho, em <em className="text-primary">quatro pontos.</em></h2>
        </div>
        <ol className="relative mt-16 grid gap-10 md:grid-cols-4 md:gap-6">
          <svg className="pointer-events-none absolute top-10 left-[12%] hidden h-8 w-[76%] md:block" viewBox="0 0 600 30" preserveAspectRatio="none" aria-hidden="true">
            <path d="M0 15 C 75 -5, 125 35, 200 15 S 325 -5, 400 15 S 525 35, 600 15" fill="none" stroke="var(--primary)" strokeWidth="1.6" strokeDasharray="7 6" vectorEffect="non-scaling-stroke" />
          </svg>
          {ETAPAS.map(({ icone: Icone, titulo, texto }, i) => (
            <li key={titulo} className="relative text-center">
              <span className="relative mx-auto flex h-20 w-20 items-center justify-center rounded-full border border-border bg-card text-primary relief">
                <span className="absolute inset-1.5 rounded-full border-[1.5px] border-dashed border-primary/45" />
                <Icone className="h-7 w-7" strokeWidth={1.4} />
                <span className="absolute -top-1 -right-1 flex h-7 w-7 items-center justify-center rounded-full bg-sage font-display text-sm text-primary-foreground">{i + 1}</span>
              </span>
              <h3 className="mt-5 font-display text-2xl text-walnut">{titulo}</h3>
              <p className="mx-auto mt-2 max-w-[15rem] text-sm text-muted-foreground">{texto}</p>
            </li>
          ))}
        </ol>
        <div className="mt-14 text-center"><a href="#catalogo" className="btn-primary"><Scissors className="h-4 w-4" />Começar pelo catálogo</a></div>
      </div>
    </section>
  );
}

/** Depoimentos reais: preencha esta lista apenas com avaliações verdadeiras. Vazia = seção oculta. */
export const DEPOIMENTOS: { nome: string; texto: string }[] = [];
export function Testimonials() {
  if (!DEPOIMENTOS.length) return null;
  return (
    <section id="depoimentos" className="section bg-secondary/60">
      <div className="container-site">
        <p className="eyebrow">Depoimentos</p>
        <h2 className="section-title">Quem recebeu, conta.</h2>
        <ul className="mt-10 grid gap-6 md:grid-cols-3">{DEPOIMENTOS.map((d) => <li key={d.nome} className="stitched rounded-2xl border border-border bg-card p-6 relief"><p className="font-display text-xl italic text-walnut">“{d.texto}”</p><p className="mt-4 text-sm text-primary">{d.nome}</p></li>)}</ul>
      </div>
    </section>
  );
}

export function Contact() {
  return (
    <section id="contato" className="section">
      <div className="container-site">
        <div className="stitched relative overflow-hidden rounded-[2rem] bg-primary px-6 py-16 text-center text-primary-foreground relief sm:px-12">
          <EmbroideredFlower className="absolute -top-6 -left-6 h-32 w-32 opacity-70" petal="var(--rose)" />
          <Spool className="absolute right-8 -bottom-4 h-28 w-20 rotate-12 opacity-90" color="var(--sage)" />
          <p className="eyebrow !text-primary-foreground/80 justify-center">Contato</p>
          <h2 className="font-display text-4xl sm:text-6xl">Vamos criar algo especial para você?</h2>
          <p className="mx-auto mt-4 max-w-lg opacity-90">Atendimento na localidade e cidades vizinhas.</p>
          <a href={whatsappLink()} {...ext} className="mt-6 inline-block font-display text-3xl hover:underline">{WHATSAPP_EXIBICAO}</a>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <a href={whatsappLink("Olá, Luana! Conheci seu trabalho pelo site e gostaria de fazer uma encomenda.")} {...ext} className="btn-light"><WhatsAppIcon className="h-4 w-4" />Conversar com a Luana</a>
            <a href={INSTAGRAM_URL} {...ext} className="btn-base border border-primary-foreground/70 hover:bg-primary-foreground hover:text-primary"><InstagramIcon className="h-4 w-4" />Seguir {INSTAGRAM_USUARIO}</a>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="relative border-t border-dashed border-border bg-secondary/70 pt-16 pb-24">
      <svg className="absolute -top-px left-1/2 h-10 w-10 -translate-x-1/2 -translate-y-1/2" viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="7" fill="var(--primary)" /><path d="M20 13 C 26 6, 32 10, 28 16" fill="none" stroke="var(--primary)" strokeWidth="1.6" /></svg>
      <div className="container-site grid gap-10 text-center md:grid-cols-[1.3fr_1fr_1fr] md:text-left">
        <div>
          <Logo className="mx-auto h-20 md:mx-0" />
          <p className="script mt-5 text-3xl leading-tight">Cada bordado começa com uma linha e termina com uma história.</p>
        </div>
        <nav aria-label="Rodapé" className="flex flex-col gap-2 text-sm">
          <p className="mb-2 text-xs tracking-[0.25em] text-primary uppercase">Navegação</p>
          {LINKS_NAV.map((l) => <a key={l.href} href={l.href} className="text-muted-foreground hover:text-primary">{l.label}</a>)}
        </nav>
        <div className="flex flex-col gap-2 text-sm">
          <p className="mb-2 text-xs tracking-[0.25em] text-primary uppercase">Atendimento</p>
          <a href={whatsappLink()} {...ext} className="inline-flex items-center justify-center gap-2 text-muted-foreground hover:text-primary md:justify-start"><WhatsAppIcon className="h-4 w-4" />{WHATSAPP_EXIBICAO}</a>
          <a href={INSTAGRAM_URL} {...ext} className="inline-flex items-center justify-center gap-2 text-muted-foreground hover:text-primary md:justify-start"><InstagramIcon className="h-4 w-4" />{INSTAGRAM_USUARIO}</a>
          <p className="text-muted-foreground">Atendimento na localidade e cidades vizinhas.</p>
          <p className="text-muted-foreground">Valores sob consulta · peças sob encomenda.</p>
        </div>
      </div>
      <p className="mt-12 text-center text-xs text-muted-foreground">© {new Date().getFullYear()} Luana Bordados. Todos os direitos reservados.</p>
    </footer>
  );
}
