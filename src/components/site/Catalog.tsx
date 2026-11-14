import { useState } from "react";
import { CATEGORIAS, PRODUTOS, whatsappLink, type Categoria, type Produto } from "@/data/site";
import { ProductGallery } from "./ProductGallery";
import { Button } from "@/components/ui/button";
import { WhatsAppIcon } from "./Icons";

export function Catalog() {
  const [filtro, setFiltro] = useState<Categoria | "todos">("todos");
  const lista = filtro === "todos" ? PRODUTOS : PRODUTOS.filter((p) => p.categoria === filtro);
  const tradicionais = lista.filter((p) => p.categoria !== "encantadas");
  const encantadas = lista.filter((p) => p.categoria === "encantadas");
  const renderProdutos = (produtos: Produto[]) => <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
    {produtos.map((p) => <li key={p.id} className="group overflow-hidden rounded-2xl border border-border bg-card shadow-soft transition hover:-translate-y-1">
      <ProductGallery produto={p} />
      <div className="p-5">
        <p className="text-xs tracking-widest text-primary uppercase">{CATEGORIAS.find((c) => c.id === p.categoria)?.nome}</p>
        <h3 className="mt-1 font-display text-2xl text-foreground">{p.nome}</h3>
        <p className="mt-2 text-sm text-muted-foreground">{p.descricao}</p>
        <a href={whatsappLink(`Olá, Luana! Visitei seu site e gostaria de saber mais sobre: ${p.nome}${p.categoria === "encantadas" ? " — Toalhas Encantadas" : ""}.`)} target="_blank" rel="noopener noreferrer" className="btn-outline mt-4 w-full">
          <WhatsAppIcon className="h-4 w-4" /> {p.categoria === "encantadas" ? "Encomendar pelo WhatsApp" : "Consultar pelo WhatsApp"}
        </a>
      </div>
    </li>)}
  </ul>;
  return (
    <section id="produtos" className="section bg-secondary/50">
      <div className="container-site">
        <p className="eyebrow">Catálogo</p>
        <h2 className="section-title">Nossos produtos</h2>
        <p className="mt-3 max-w-xl text-muted-foreground">Valores sob consulta — cada peça é feita sob encomenda e personalizada para você.</p>
        <div className="mt-8 flex gap-2 overflow-x-auto pb-2" role="tablist" aria-label="Filtrar por categoria">
          {CATEGORIAS.map((c) => (
            <Button variant="ghost" key={c.id} role="tab" aria-selected={filtro === c.id} onClick={() => setFiltro(c.id)}
              className={`chip h-auto rounded-full px-5 py-2 ${filtro === c.id ? "chip-active hover:bg-primary hover:text-primary-foreground" : "hover:bg-card"}`}>{c.nome}</Button>
          ))}
        </div>
        {tradicionais.length > 0 && renderProdutos(tradicionais)}
        {encantadas.length > 0 && <div id="toalhas-encantadas" className="mt-12">
          <h3 className="section-title">Toalhas Encantadas</h3>
          <p className="mt-3 max-w-2xl text-muted-foreground">Um mundo de fofura e carinho em cada detalhe! Toalhinhas personalizadas com bichinhos e bordados encantadores, feitas especialmente para tornar cada momento ainda mais especial.</p>
          {renderProdutos(encantadas)}
        </div>}
      </div>
    </section>
  );
}
