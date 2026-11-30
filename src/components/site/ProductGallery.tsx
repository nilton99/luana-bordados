import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Expand, Heart, Play, RotateCcw, Share2, ShoppingBag, ZoomIn, ZoomOut } from "lucide-react";
import { TransformComponent, TransformWrapper } from "react-zoom-pan-pinch";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { whatsappLink, type Produto } from "@/data/site";
import { midiasDoProduto } from "@/data/product-media";
import { ROTULOS, camposDoProduto, codigoDoProduto, linkDoModelo, mensagemDeOrcamento, nomeDaCategoria, type Personalizacao } from "@/data/catalog-meta";
import { useQuoteStore } from "@/hooks/use-quote-store";
import { pausarOutrosVideos } from "@/lib/video-playback";
import { WhatsAppIcon } from "./Icons";

type Props = { produto: Produto; open: boolean; indice: number; onIndice: (i: number) => void; onOpenChange: (v: boolean) => void; focarOrcamento?: boolean };

export function ProductGallery({ produto, open, indice, onIndice, onOpenChange, focarOrcamento }: Props) {
  const [expanded, setExpanded] = useState(false);
  const [zoom, setZoom] = useState(1);
  const [campos, setCampos] = useState<Personalizacao>({});
  const conteudo = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const formRef = useRef<HTMLFieldSetElement>(null);
  const toque = useRef<{ x: number; y: number } | null>(null);
  const store = useQuoteStore();
  const midias = midiasDoProduto(produto);
  const atual = Math.min(Math.max(indice, 0), Math.max(midias.length - 1, 0));
  const midia = midias[atual];
  const codigo = codigoDoProduto(produto);
  const origem = typeof window === "undefined" ? undefined : window.location.origin;
  const favorito = store.ehFavorito(produto.id, atual);
  const naSacola = store.sacola.some((s) => s.produtoId === produto.id && s.modelo === atual);

  useEffect(() => { const v = videoRef.current; return () => { v?.pause(); }; }, [open, atual]);
  useEffect(() => { if (open && focarOrcamento) setTimeout(() => formRef.current?.scrollIntoView({ behavior: "smooth", block: "center" }), 250); }, [open, focarOrcamento]);
  const mover = (passo: number) => {
    if (!midias.length) return;
    videoRef.current?.pause(); setZoom(1);
    onIndice((atual + passo + midias.length) % midias.length);
  };
  const fechar = (valor: boolean) => {
    videoRef.current?.pause();
    if (!valor) { if (document.fullscreenElement) void document.exitFullscreen().catch(() => {}); setExpanded(false); }
    onOpenChange(valor);
  };
  useEffect(() => {
    if (!open) return;
    const teclado = (e: KeyboardEvent) => {
      const alvo = e.target as HTMLElement | null;
      if (alvo && /INPUT|TEXTAREA|SELECT/.test(alvo.tagName)) return;
      if (e.key === "ArrowLeft" || e.key === "ArrowRight") { e.preventDefault(); mover(e.key === "ArrowLeft" ? -1 : 1); }
    };
    const fs = () => { if (!document.fullscreenElement) setExpanded(false); };
    window.addEventListener("keydown", teclado); document.addEventListener("fullscreenchange", fs);
    return () => { window.removeEventListener("keydown", teclado); document.removeEventListener("fullscreenchange", fs); };
  });
  const telaCheia = async () => {
    if (expanded) { if (document.fullscreenElement) await document.exitFullscreen(); setExpanded(false); }
    else { setExpanded(true); try { await conteudo.current?.requestFullscreen?.(); } catch { /* o modo expandido funciona sem tela cheia nativa */ } }
  };
  const compartilhar = async () => {
    const url = linkDoModelo(produto.id, atual, origem);
    const dados = { title: `${produto.nome} — Luana Bordados`, text: `${produto.nome} (${codigo}, modelo ${atual + 1})`, url };
    try {
      if (navigator.share) { await navigator.share(dados); return; }
      await navigator.clipboard.writeText(url); toast.success("Link do modelo copiado!");
    } catch (e) { if ((e as Error).name !== "AbortError") toast.error("Não foi possível compartilhar. Copie o endereço da página."); }
  };
  const mensagem = mensagemDeOrcamento([{ produtoId: produto.id, modelo: atual, campos }], origem);

  return (
    <Dialog open={open} onOpenChange={fechar}>
      <DialogContent ref={conteudo} onOpenAutoFocus={(e) => { e.preventDefault(); conteudo.current?.focus({ preventScroll: true }); }} className={`product-gallery linen flex flex-col gap-4 [&>*]:shrink-0 ${expanded ? "h-dvh w-screen max-w-none rounded-none" : "max-h-[94dvh] w-[calc(100%-1rem)] max-w-5xl"} overflow-y-auto p-3 sm:p-6`}>
        <div className="pr-8">
          <p className="text-xs tracking-[0.2em] text-primary uppercase">{nomeDaCategoria(produto.categoria)} · {codigo}</p>
          <DialogTitle className="font-display text-3xl font-medium text-walnut">{produto.nome}</DialogTitle>
          <DialogDescription>{midia?.alt}</DialogDescription>
        </div>
        {midia && <div className={`grid gap-5 ${expanded ? "" : "lg:grid-cols-[1.4fr_1fr]"}`}>
          <div className="flex min-w-0 flex-col gap-3">
            <div className={`relative flex w-full items-center justify-center overflow-hidden rounded-xl bg-secondary/60 relief ${expanded ? "h-[70dvh]" : "h-[46dvh] lg:h-[56dvh]"}`}
              onTouchStart={(e) => { const t = e.touches[0]; toque.current = e.touches.length === 1 && t ? { x: t.clientX, y: t.clientY } : null; }}
              onTouchEnd={(e) => { const t = e.changedTouches[0]; const ini = toque.current; toque.current = null; if (!t || !ini || zoom > 1) return; const dx = t.clientX - ini.x; const dy = t.clientY - ini.y; if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.5) mover(dx > 0 ? -1 : 1); }}>
              {midia.tipo === "video"
                ? <video key={midia.id} ref={videoRef} aria-label={midia.alt} controls playsInline preload="none" poster={midia.miniatura} className="h-full w-full object-contain" onPlay={(e) => pausarOutrosVideos(e.currentTarget)} src={midia.src} />
                : <TransformWrapper key={midia.id} minScale={1} maxScale={5} centerOnInit onTransform={(_, s) => setZoom(s.scale)}>
                  {({ zoomIn, zoomOut, resetTransform }) => <>
                    <TransformComponent wrapperClass="!h-full !w-full" contentClass="!h-full !w-full"><img src={midia.src} alt={midia.alt} className="h-full w-full object-contain" draggable={false} /></TransformComponent>
                    <div className="absolute right-2 bottom-2 flex gap-1 rounded-full bg-background/95 p-1 shadow-soft">
                      <Button variant="ghost" size="icon" className="rounded-full" title="Ampliar" aria-label="Ampliar" onClick={() => zoomIn()}><ZoomIn /></Button>
                      <Button variant="ghost" size="icon" className="rounded-full" title="Reduzir" aria-label="Reduzir" onClick={() => zoomOut()}><ZoomOut /></Button>
                      <Button variant="ghost" size="icon" className="rounded-full" title="Restaurar zoom" aria-label="Restaurar zoom" onClick={() => resetTransform()}><RotateCcw /></Button>
                    </div>
                  </>}
                </TransformWrapper>}
              <span className="absolute top-2 left-2 rounded-full bg-background/90 px-3 py-1 text-xs text-primary">Modelo {String(atual + 1).padStart(2, "0")}</span>
            </div>
            <div className="flex items-center justify-between gap-2">
              <Button variant="outline" size="icon" className="rounded-full" title="Modelo anterior" aria-label="Modelo anterior" disabled={midias.length < 2} onClick={() => mover(-1)}><ChevronLeft /></Button>
              <span className="text-sm text-muted-foreground" aria-live="polite">{atual + 1} / {midias.length}</span>
              <div className="flex gap-2">
                <Button variant="outline" size="icon" className="rounded-full" title="Tela cheia" aria-label="Tela cheia" onClick={() => void telaCheia()}><Expand /></Button>
                <Button variant="outline" size="icon" className="rounded-full" title="Próximo modelo" aria-label="Próximo modelo" disabled={midias.length < 2} onClick={() => mover(1)}><ChevronRight /></Button>
              </div>
            </div>
            <div className="flex gap-2 overflow-x-auto pb-1">{midias.map((item, i) => <Button key={item.id} variant="ghost" title={item.alt} aria-label={`Ver modelo ${i + 1} de ${produto.nome}`} aria-pressed={i === atual} onClick={() => { videoRef.current?.pause(); setZoom(1); onIndice(i); }} className={`relative h-16 w-16 shrink-0 overflow-hidden rounded-lg border-2 p-0 ${i === atual ? "border-primary" : "border-transparent opacity-75"}`}><img src={item.miniatura ?? item.src} alt="" loading="lazy" className="h-full w-full object-cover" />{item.tipo === "video" && <Play className="absolute h-5 w-5 rounded-full bg-background/90 p-0.5 text-primary" />}</Button>)}</div>
          </div>
          {!expanded && <div className="flex flex-col gap-4">
            <p className="text-muted-foreground">{produto.descricao}</p>
            <div className="flex flex-wrap gap-2">
              <Button variant="outline" className="rounded-full" aria-pressed={favorito} onClick={() => store.alternarFavorito(produto.id, atual)}><Heart className={favorito ? "fill-primary text-primary" : ""} />{favorito ? "Favorito" : "Favoritar"}</Button>
              <Button variant="outline" className="rounded-full" onClick={() => void compartilhar()}><Share2 />Compartilhar</Button>
            </div>
            <fieldset ref={formRef} className="stitched rounded-xl border border-border bg-card p-5">
              <legend className="sr-only">Personalize seu pedido</legend>
              <p className="script text-2xl">Personalize</p>
              <p className="mb-3 text-xs text-muted-foreground">Tudo opcional — ajuda a Luana a preparar o orçamento.</p>
              <div className="grid grid-cols-2 gap-3">
                {camposDoProduto(produto).map((c) => {
                  const id = `${produto.id}-${c}`;
                  const comum = { id, value: campos[c] ?? "", onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setCampos((v) => ({ ...v, [c]: e.target.value })) };
                  return <div key={c} className={c === "nome" || c === "observacoes" ? "col-span-2" : ""}>
                    <Label htmlFor={id} className="text-xs">{ROTULOS[c]}</Label>
                    {c === "observacoes" ? <Textarea {...comum} rows={2} maxLength={400} className="mt-1 bg-background" />
                      : <Input {...comum} type={c === "quantidade" ? "number" : c === "data" ? "date" : "text"} min={c === "quantidade" ? 1 : undefined} maxLength={80} className="mt-1 bg-background" />}
                  </div>;
                })}
              </div>
            </fieldset>
            <Button asChild className="h-auto min-h-12 whitespace-normal rounded-full bg-whatsapp text-primary-foreground hover:bg-whatsapp/90"><a href={whatsappLink(mensagem)} target="_blank" rel="noopener noreferrer"><WhatsAppIcon className="h-5 w-5 shrink-0" />Solicitar orçamento deste modelo</a></Button>
            <Button variant="outline" className="h-auto min-h-11 rounded-full" onClick={() => { store.adicionarNaSacola({ produtoId: produto.id, modelo: atual, campos }); toast.success("Modelo adicionado à sacola de orçamento"); }}><ShoppingBag />{naSacola ? "Atualizar na sacola" : "Adicionar à sacola"}</Button>
          </div>}
        </div>}
      </DialogContent>
    </Dialog>
  );
}
