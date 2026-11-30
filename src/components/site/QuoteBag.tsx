import { Link } from "@tanstack/react-router";
import { Heart, ShoppingBag, Trash2, X } from "lucide-react";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { PRODUTOS, whatsappLink } from "@/data/site";
import { midiasDoProduto } from "@/data/product-media";
import { ROTULOS, codigoDoProduto, mensagemDeOrcamento } from "@/data/catalog-meta";
import { useQuoteStore } from "@/hooks/use-quote-store";
import { WhatsAppIcon } from "./Icons";

function Linha({ produtoId, modelo, detalhes, onRemover, onFechar, extra }: { produtoId: string; modelo: number; detalhes?: string; onRemover: () => void; onFechar: () => void; extra?: React.ReactNode }) {
  const produto = PRODUTOS.find((p) => p.id === produtoId);
  if (!produto) return null;
  const midia = midiasDoProduto(produto)[modelo];
  return (
    <li className="flex gap-3 rounded-xl border border-border bg-card p-3">
      <img src={midia?.miniatura ?? midia?.src ?? produto.imagem ?? ""} alt={midia?.alt ?? produto.nome} loading="lazy" className="h-16 w-16 shrink-0 rounded-lg bg-secondary object-cover" />
      <div className="min-w-0 flex-1">
        <Link to="/" search={{ produto: produto.id, modelo: modelo + 1 }} hash="catalogo" onClick={onFechar} className="block font-display text-lg leading-tight text-walnut hover:text-primary">{produto.nome}</Link>
        <p className="text-xs text-muted-foreground">{codigoDoProduto(produto)} · Modelo {modelo + 1}</p>
        {detalhes && <p className="mt-1 line-clamp-2 text-xs text-muted-foreground">{detalhes}</p>}
        {extra}
      </div>
      <Button variant="ghost" size="icon" aria-label={`Remover ${produto.nome}`} onClick={onRemover}><Trash2 className="h-4 w-4" /></Button>
    </li>
  );
}

export function QuoteBag({ open, onOpenChange, aba = "sacola" }: { open: boolean; onOpenChange: (v: boolean) => void; aba?: "sacola" | "favoritos" }) {
  const store = useQuoteStore();
  const origem = typeof window === "undefined" ? undefined : window.location.origin;
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="flex w-full flex-col gap-4 overflow-y-auto linen sm:max-w-md">
        <SheetHeader>
          <SheetTitle className="font-display text-3xl font-medium text-walnut">Seu orçamento</SheetTitle>
          <SheetDescription>Guardado só neste aparelho, sem cadastro. Nada é enviado sem você revisar.</SheetDescription>
        </SheetHeader>
        <Tabs key={aba} defaultValue={aba} className="flex-1">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="sacola"><ShoppingBag className="mr-1 h-4 w-4" />Sacola ({store.sacola.length})</TabsTrigger>
            <TabsTrigger value="favoritos"><Heart className="mr-1 h-4 w-4" />Favoritos ({store.favoritos.length})</TabsTrigger>
          </TabsList>
          <TabsContent value="sacola" className="mt-4 space-y-4">
            {!store.sacola.length ? <p className="py-8 text-center text-sm text-muted-foreground">Sua sacola está vazia. Abra um modelo e toque em “Adicionar à sacola”.</p> : <>
              <ul className="space-y-3">{store.sacola.map((i) => <Linha key={`${i.produtoId}-${i.modelo}`} produtoId={i.produtoId} modelo={i.modelo} onFechar={() => onOpenChange(false)} onRemover={() => store.removerDaSacola(i.produtoId, i.modelo)} detalhes={Object.entries(i.campos ?? {}).filter(([, v]) => v).map(([k, v]) => `${ROTULOS[k as keyof typeof ROTULOS]}: ${v}`).join(" · ")} />)}</ul>
              <Button asChild className="h-auto min-h-12 w-full rounded-full bg-whatsapp text-primary-foreground hover:bg-whatsapp/90"><a href={whatsappLink(mensagemDeOrcamento(store.sacola, origem))} target="_blank" rel="noopener noreferrer"><WhatsAppIcon className="h-5 w-5" />Enviar orçamento pelo WhatsApp</a></Button>
              <Button variant="ghost" className="w-full" onClick={store.limparSacola}><X className="h-4 w-4" />Esvaziar sacola</Button>
            </>}
          </TabsContent>
          <TabsContent value="favoritos" className="mt-4">
            {!store.favoritos.length ? <p className="py-8 text-center text-sm text-muted-foreground">Toque no coração de um modelo para guardá-lo aqui.</p> :
              <ul className="space-y-3">{store.favoritos.map((f) => <Linha key={`${f.produtoId}-${f.modelo}`} produtoId={f.produtoId} modelo={f.modelo} onFechar={() => onOpenChange(false)} onRemover={() => store.alternarFavorito(f.produtoId, f.modelo)} extra={<Button variant="link" className="h-auto p-0 text-xs" onClick={() => store.adicionarNaSacola({ produtoId: f.produtoId, modelo: f.modelo })}>{store.sacola.some((s) => s.produtoId === f.produtoId && s.modelo === f.modelo) ? "Na sacola ✓" : "Adicionar à sacola"}</Button>} />)}</ul>}
          </TabsContent>
        </Tabs>
      </SheetContent>
    </Sheet>
  );
}
