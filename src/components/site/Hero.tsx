import { ArrowDown } from "lucide-react";
import { FOTO_INICIO, PRODUTOS, whatsappLink } from "@/data/site";
import { WhatsAppIcon } from "./Icons";
import { EmbroideredFlower, NeedleThread, Spool } from "./Embroidery";

const polaroids = ["naninhas-ursinhos", "fraldas-safari", "encantadas-castelo"].map((id) => PRODUTOS.find((p) => p.id === id)).filter((p) => !!p);

export function Hero() {
  return (
    <section id="inicio" className="relative overflow-hidden pt-6 pb-20 md:pt-10 md:pb-28">
      <div className="pointer-events-none absolute -top-40 -left-40 h-[36rem] w-[36rem] rounded-full bg-rose/50 blur-3xl" aria-hidden="true" />
      <div className="container-site relative grid items-center gap-14 lg:grid-cols-[1.05fr_1fr]">
        <div className="relative z-10">
          <p className="eyebrow rise">Luana Bordados · ateliê artesanal</p>
          <h1 className="rise font-display text-[clamp(3rem,7.5vw,5.8rem)] leading-[0.95] font-medium text-walnut" style={{ animationDelay: "120ms" }}>
            Onde cada <span className="script text-[1.15em] leading-none">ponto</span><br />conta uma <em className="text-primary">história.</em>
          </h1>
          <p className="rise mt-7 max-w-lg text-lg text-muted-foreground" style={{ animationDelay: "240ms" }}>Transformamos linhas, tecidos e sentimentos em lembranças especiais, feitas com carinho para eternizar seus melhores momentos.</p>
          <div className="rise mt-9 flex flex-col gap-3 sm:flex-row" style={{ animationDelay: "360ms" }}>
            <a href="#catalogo" className="btn-primary">Explore nossas criações <ArrowDown className="h-4 w-4" /></a>
            <a href={whatsappLink("Olá, Luana! Conheci seu trabalho pelo site e gostaria de encomendar um bordado.")} target="_blank" rel="noopener noreferrer" className="btn-outline bg-card/60"><WhatsAppIcon className="h-4 w-4" />Encomende seu bordado</a>
          </div>
          <dl className="rise mt-12 flex gap-10 border-t border-dashed border-border pt-6" style={{ animationDelay: "480ms" }}>
            <div><dt className="text-xs tracking-widest text-muted-foreground uppercase">Experiência</dt><dd className="font-display text-4xl text-primary">10 anos</dd></div>
            <div><dt className="text-xs tracking-widest text-muted-foreground uppercase">Cada peça</dt><dd className="font-display text-4xl text-primary">feita à mão</dd></div>
          </dl>
        </div>

        <div className="relative mx-auto w-full max-w-[34rem]">
          <Spool className="parallax float-soft absolute -top-6 -left-2 z-20 h-24 w-16 md:h-32 md:w-20" color="var(--primary)" style={{ ["--r" as string]: "-12deg", ["--drift" as string]: "-60px" }} />
          <Spool className="parallax float-soft absolute right-0 -bottom-4 z-20 h-20 w-14 md:h-28 md:w-[4.5rem]" color="var(--sage)" style={{ ["--r" as string]: "14deg", ["--drift" as string]: "-30px", animationDelay: "1.5s" }} />
          <div className="hoop rise aspect-square" style={{ animationDelay: "200ms" }}>
            <div className="absolute top-1/2 -right-3 h-10 w-6 -translate-y-1/2 rounded-md bg-gradient-to-b from-gold to-walnut shadow-soft" aria-hidden="true" />
            <div className="relative h-full w-full overflow-hidden rounded-full bg-card shadow-[inset_0_6px_18px_color-mix(in_oklab,var(--walnut)_35%,transparent)]">
              <img src={FOTO_INICIO.src} alt={FOTO_INICIO.alt} fetchPriority="high" decoding="async" className="h-full w-full scale-[1.03] object-cover" />
              <div className="pointer-events-none absolute inset-0 rounded-full shadow-[inset_0_0_40px_color-mix(in_oklab,var(--walnut)_30%,transparent)]" />
            </div>
          </div>
          {polaroids.map((p, i) => (
            <figure key={p.id} className={`parallax absolute hidden rounded-md bg-card p-2 pb-6 shadow-soft sm:block ${["-left-16 bottom-16 w-32 -rotate-6", "-right-10 top-10 w-28 rotate-6", "left-1/3 -bottom-10 w-24 rotate-3"][i]}`} style={{ ["--drift" as string]: `${-40 - i * 25}px` }}>
              <img src={p.miniatura ?? p.imagem ?? ""} alt={p.nome} loading="lazy" className="aspect-square w-full object-cover" />
              <figcaption className="script absolute inset-x-0 bottom-0.5 text-center text-sm">{p.nome.split(" ")[0]}</figcaption>
            </figure>
          ))}
          <EmbroideredFlower className="absolute -bottom-10 -left-10 z-10 h-28 w-28 -rotate-12 md:h-36 md:w-36" />
          <NeedleThread className="absolute -top-14 right-6 h-24 w-48 opacity-90" />
        </div>
      </div>
    </section>
  );
}
