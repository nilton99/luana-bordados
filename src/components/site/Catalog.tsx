import { useState } from "react";
import { CATEGORIAS, PRODUTOS, type Categoria, type Produto } from "@/data/site";
import { ProductGallery } from "./ProductGallery";
import { Button } from "@/components/ui/button";

export function Catalog({ produtos = PRODUTOS, title = 'Nossos produtos', description = 'Valores sob consulta — cada peça é feita sob encomenda e personalizada para você.' }: { produtos?: Produto[]; title?: string; description?: string }) {
  const [filtro, setFiltro] = useState<Categoria | "todos">("todos");
  const [pesquisa, setPesquisa] = useState('');
  const lista = produtos.filter(p => (filtro === 'todos' || p.categoria === filtro) && p.nome.toLocaleLowerCase('pt-BR').includes(pesquisa.toLocaleLowerCase('pt-BR')));
  const tradicionais = lista.filter((p) => p.categoria !== "encantadas");
  const infantis = lista.filter((p) => p.categoria === "encantadas");
  const renderProdutos = (produtos: Produto[]) => <ul className="mt-8 grid items-start gap-6 sm:grid-cols-2 lg:grid-cols-3">{produtos.map((p) => <li key={p.id}><ProductGallery produto={p} /></li>)}</ul>;
  return <section id="produtos" className="section bg-secondary/50">
    <div className="container-site">
      <p className="eyebrow">Catálogo</p>
      <h2 className="section-title">{title}</h2>
      <p className="mt-3 max-w-xl text-muted-foreground">{description}</p>
      <label className="mt-6 block max-w-md text-sm">Pesquisar produtos<input type="search" value={pesquisa} onChange={e => setPesquisa(e.target.value)} className="mt-2 w-full rounded-md border border-input bg-background px-4 py-3" /></label>
      <div className="mt-8 flex gap-2 overflow-x-auto pb-2" role="tablist" aria-label="Filtrar por categoria">
        {CATEGORIAS.map((c) => <Button variant="ghost" key={c.id} role="tab" aria-selected={filtro === c.id} onClick={() => setFiltro(c.id)} className={`chip h-auto rounded-full px-5 py-2 ${filtro === c.id ? "chip-active hover:bg-primary hover:text-primary-foreground" : "hover:bg-card"}`}>{c.nome}</Button>)}
      </div>
      {tradicionais.length > 0 && renderProdutos(tradicionais)}
      {infantis.length > 0 && <div id="toalhas-infantis" className="mt-12">
        <h3 className="section-title">Toalhas Infantis</h3>
        <p className="mt-3 max-w-2xl text-muted-foreground">Um mundo de fofura e carinho em cada detalhe! Toalhinhas personalizadas com bichinhos e bordados encantadores, feitas especialmente para tornar cada momento ainda mais especial.</p>
        {renderProdutos(infantis)}
      </div>}
    </div>
  </section>;
}
