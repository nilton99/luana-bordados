import { useMemo, useState } from "react";
import { Heart, Images, MessageCircle, Play, Search, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CATEGORIAS, PRODUTOS, type Categoria, type Produto } from "@/data/site";
import { midiasDoProduto } from "@/data/product-media";
import { OCASIOES, codigoDoProduto, nomeDaCategoria, ocasioesDoProduto, type Ocasiao } from "@/data/catalog-meta";
import { useQuoteStore } from "@/hooks/use-quote-store";
import { ProductGallery } from "./ProductGallery";
import { EmbroideredFlower } from "./Embroidery";

const normalizar = (s: string) => s.toLocaleLowerCase("pt-BR").normalize("NFD").replace(/\p{Diacritic}/gu, "");

function inclinar(e: React.PointerEvent<HTMLElement>) {
  if (e.pointerType !== "mouse") return;
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--ry", `${((e.clientX - r.left) / r.width - 0.5) * 6}deg`);
  e.currentTarget.style.setProperty("--rx", `${(0.5 - (e.clientY - r.top) / r.height) * 6}deg`);
}
const soltar = (e: React.PointerEvent<HTMLElement>) => { e.currentTarget.style.setProperty("--rx", "0deg"); e.currentTarget.style.setProperty("--ry", "0deg"); };

function ProductCard({ produto, destaque, onAbrir }: { produto: Produto; destaque?: boolean; onAbrir: (orcamento?: boolean) => void }) {
  const store = useQuoteStore();
  const midias = midiasDoProduto(produto);
  const fotos = midias.filter((m) => m.tipo === "foto").length;
  const videos = midias.length - fotos;
  const fav = store.ehFavorito(produto.id, 0);
  return (
    <article onPointerMove={inclinar} onPointerLeave={soltar} className={`tilt stitched group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card relief ${destaque ? "sm:col-span-2 lg:row-span-2" : ""}`}>
      <div className={`relative overflow-hidden bg-secondary/60 ${destaque ? "aspect-[4/3] lg:aspect-auto lg:flex-1" : "aspect-[4/3]"}`}>
        <button type="button" onClick={() => onAbrir()} aria-label={`Ver modelos de ${produto.nome}`} className="block h-full w-full focus-visible:outline-2 focus-visible:outline-primary">
          <img src={destaque ? (produto.imagem ?? produto.miniatura ?? "") : (produto.miniatura ?? produto.imagem ?? "")} alt={produto.nome} loading="lazy" decoding="async" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
          <span className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-transparent via-transparent to-background/30 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
        </button>
        <span className="absolute top-4 left-4 rounded-full bg-background/90 px-3 py-1 text-[11px] tracking-wider text-walnut">{codigoDoProduto(produto)}</span>
        <Button variant="ghost" size="icon" aria-pressed={fav} aria-label={fav ? `Remover ${produto.nome} dos favoritos` : `Favoritar ${produto.nome}`} onClick={() => store.alternarFavorito(produto.id, 0)} className="absolute top-3 right-3 z-10 rounded-full bg-background/90 text-primary hover:bg-background"><Heart className={fav ? "fill-primary" : ""} /></Button>
        <span className="absolute right-4 bottom-4 flex items-center gap-2 rounded-full bg-background/90 px-3 py-1.5 text-xs text-primary"><Images className="h-3.5 w-3.5" />{fotos}{videos > 0 && <><Play className="ml-1 h-3.5 w-3.5" />{videos} {videos === 1 ? "vídeo" : "vídeos"}</>}</span>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <p className="text-[11px] tracking-[0.2em] text-primary uppercase">{nomeDaCategoria(produto.categoria)}</p>
        <h3 className={`mt-1 font-display leading-tight text-walnut ${destaque ? "text-4xl" : "text-2xl"}`}>{produto.nome}</h3>
        <p className="mt-2 text-sm text-muted-foreground">{produto.descricao}</p>
        <div className="mt-auto flex gap-2 pt-5">
          <Button variant="outline" className="flex-1 rounded-full border-primary text-primary" onClick={() => onAbrir()}><Images />Ver modelos</Button>
          <Button className="flex-1 rounded-full" onClick={() => onAbrir(true)}><MessageCircle />Orçamento</Button>
        </div>
      </div>
    </article>
  );
}

type Props = {
  produtoAtivo?: string | undefined; modelo: number; focarOrcamento: boolean;
  onAbrir: (id: string, modelo: number, orcamento?: boolean) => void; onModelo: (i: number) => void; onFechar: () => void;
  ocasiao: Ocasiao | null; onOcasiao: (o: Ocasiao | null) => void;
};

export function Catalog({ produtoAtivo, modelo, focarOrcamento, onAbrir, onModelo, onFechar, ocasiao, onOcasiao }: Props) {
  const [filtro, setFiltro] = useState<Categoria | "todos">("todos");
  const [pesquisa, setPesquisa] = useState("");
  const lista = useMemo(() => {
    const q = normalizar(pesquisa.trim());
    return PRODUTOS.filter((p) => (filtro === "todos" || p.categoria === filtro) && (!ocasiao || ocasioesDoProduto(p).includes(ocasiao))
      && (!q || normalizar(`${p.nome} ${p.descricao} ${nomeDaCategoria(p.categoria)} ${codigoDoProduto(p)}`).includes(q)));
  }, [filtro, pesquisa, ocasiao]);
  const ativo = PRODUTOS.find((p) => p.id === produtoAtivo);
  return (
    <section id="catalogo" className="section">
      <EmbroideredFlower className="pointer-events-none absolute top-10 -right-8 h-40 w-40 rotate-12 opacity-80 md:h-56 md:w-56" />
      <div className="container-site relative">
        <div className="grid gap-6 md:grid-cols-[1.2fr_1fr] md:items-end">
          <div>
            <p className="eyebrow">Catálogo</p>
            <h2 className="section-title">Criações feitas <em className="text-primary">ponto a ponto</em></h2>
          </div>
          <p className="text-muted-foreground md:pb-2">Valores sob consulta — cada peça é feita sob encomenda e personalizada para você. Abra um produto para ver todos os modelos, aproximar os detalhes e pedir seu orçamento.</p>
        </div>
        <div className="mt-10 flex flex-col gap-4 lg:flex-row lg:items-center">
          <label className="relative block lg:w-80">
            <span className="sr-only">Pesquisar produtos</span>
            <Search className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input type="search" placeholder="Pesquisar por nome, tipo ou código" value={pesquisa} onChange={(e) => setPesquisa(e.target.value)} className="w-full rounded-full border border-input bg-card py-3 pr-4 pl-11 text-sm relief outline-none focus-visible:ring-2 focus-visible:ring-ring" />
          </label>
          <div className="flex gap-2 overflow-x-auto pb-1" role="group" aria-label="Filtrar por categoria">
            {CATEGORIAS.map((c) => <button type="button" key={c.id} aria-pressed={filtro === c.id} onClick={() => setFiltro(c.id)} className={`chip ${filtro === c.id ? "chip-active" : ""}`}>{c.nome}</button>)}
          </div>
        </div>
        {ocasiao && <p className="mt-4 flex items-center gap-2 text-sm">Ocasião: <button type="button" onClick={() => onOcasiao(null)} className="chip chip-active inline-flex items-center gap-1 py-1">{OCASIOES.find((o) => o.id === ocasiao)?.nome}<X className="h-3.5 w-3.5" /><span className="sr-only">remover filtro</span></button></p>}
        <p className="mt-6 text-sm text-muted-foreground" aria-live="polite">{lista.length} {lista.length === 1 ? "produto" : "produtos"}</p>
        {!lista.length ? <div className="mt-6 rounded-2xl border border-dashed border-border p-10 text-center text-muted-foreground">Nenhum produto encontrado. <button type="button" className="text-primary underline" onClick={() => { setPesquisa(""); setFiltro("todos"); onOcasiao(null); }}>Limpar filtros</button></div>
          : <ul className="mt-4 grid grid-flow-row-dense gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {lista.map((p, i) => <li key={p.id} className={i === 0 && lista.length > 3 ? "sm:col-span-2 lg:row-span-2" : ""}><ProductCard produto={p} destaque={i === 0 && lista.length > 3} onAbrir={(orc) => onAbrir(p.id, 0, orc)} /></li>)}
          </ul>}
      </div>
      {ativo && <ProductGallery produto={ativo} open indice={modelo} onIndice={onModelo} onOpenChange={(v) => !v && onFechar()} focarOrcamento={focarOrcamento} />}
    </section>
  );
}
