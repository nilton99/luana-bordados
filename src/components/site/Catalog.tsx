import { useState } from "react";
import { CATEGORIAS, PRODUTOS, whatsappLink, type Categoria } from "@/data/site";
import { PhotoPlaceholder } from "./PhotoPlaceholder";
import { WhatsAppIcon } from "./Icons";

export function Catalog() {
  const [filtro, setFiltro] = useState<Categoria | "todos">("todos");
  const lista = filtro === "todos" ? PRODUTOS : PRODUTOS.filter((p) => p.categoria === filtro);
  return (
    <section id="produtos" className="section bg-secondary/50">
      <div className="container-site">
        <p className="eyebrow">Catálogo</p>
        <h2 className="section-title">Nossos produtos</h2>
        <p className="mt-3 max-w-xl text-muted-foreground">Valores sob consulta — cada peça é feita sob encomenda e personalizada para você.</p>
        <div className="mt-8 flex gap-2 overflow-x-auto pb-2" role="tablist" aria-label="Filtrar por categoria">
          {CATEGORIAS.map((c) => (
            <button key={c.id} role="tab" aria-selected={filtro === c.id} onClick={() => setFiltro(c.id)}
              className={`chip ${filtro === c.id ? "chip-active" : ""}`}>{c.nome}</button>
          ))}
        </div>
        <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {lista.map((p) => (
            <li key={p.id} className="group overflow-hidden rounded-2xl border border-border bg-card shadow-soft transition hover:-translate-y-1">
              <div className="aspect-[4/3] overflow-hidden"><PhotoPlaceholder src={p.imagem} alt={p.nome} /></div>
              <div className="p-5">
                <p className="text-xs tracking-widest text-primary uppercase">{CATEGORIAS.find((c) => c.id === p.categoria)?.nome}</p>
                <h3 className="mt-1 font-display text-2xl text-foreground">{p.nome}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{p.descricao}</p>
                <a href={whatsappLink(`Olá, Luana! Gostaria de saber mais sobre: ${p.nome}.`)} target="_blank" rel="noopener noreferrer" className="btn-outline mt-4 w-full">
                  <WhatsAppIcon className="h-4 w-4" /> Consultar pelo WhatsApp
                </a>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
