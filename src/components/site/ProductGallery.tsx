import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Expand, Images, Play, RotateCcw, ZoomIn, ZoomOut } from "lucide-react";
import { TransformComponent, TransformWrapper } from "react-zoom-pan-pinch";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { CATEGORIAS, whatsappLink, type Produto } from "@/data/site";
import { mensagemDoModelo, midiasDoProduto } from "@/data/product-media";
import { pausarOutrosVideos } from "@/lib/video-playback";
import { PhotoPlaceholder } from "./PhotoPlaceholder";
import { WhatsAppIcon } from "./Icons";

export function ProductGallery({ produto }: { produto: Produto }) {
  const [open, setOpen] = useState(false);
  const [indice, setIndice] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const [zoom, setZoom] = useState(1);
  const conteudo = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const toque = useRef<{ x: number; y: number } | null>(null);
  const midias = midiasDoProduto(produto);
  const midia = midias[indice];
  const fotos = midias.filter((item) => item.tipo === "foto").length;
  const videos = midias.length - fotos;
  useEffect(() => {
    const video = videoRef.current;
    return () => { video?.pause(); };
  }, [open, indice]);
  const mover = (passo: number) => {
    if (!midias.length) return;
    videoRef.current?.pause();
    setZoom(1);
    setIndice((atual) => (atual + passo + midias.length) % midias.length);
  };
  const fechar = (valor: boolean) => {
    videoRef.current?.pause();
    if (!valor) {
      if (document.fullscreenElement) void document.exitFullscreen().catch(() => {});
      setExpanded(false);
    }
    setOpen(valor);
  };
  useEffect(() => {
    if (!open) return;
    const teclado = (event: KeyboardEvent) => {
      if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
        event.preventDefault();
        videoRef.current?.pause();
        setZoom(1);
        setIndice((atual) => (atual + (event.key === "ArrowLeft" ? -1 : 1) + midias.length) % midias.length);
      }
    };
    const fullscreen = () => { if (!document.fullscreenElement) setExpanded(false); };
    window.addEventListener("keydown", teclado);
    document.addEventListener("fullscreenchange", fullscreen);
    return () => { window.removeEventListener("keydown", teclado); document.removeEventListener("fullscreenchange", fullscreen); };
  }, [open, midias.length]);
  const telaCheia = async () => {
    if (expanded) {
      if (document.fullscreenElement) await document.exitFullscreen();
      setExpanded(false);
    } else {
      setExpanded(true);
      try { await conteudo.current?.requestFullscreen?.(); } catch { /* Expanded dialog also works without native fullscreen. */ }
    }
  };
  return <>
    <Button variant="ghost" aria-label={`Ver modelos de ${produto.nome}`} disabled={!midias.length} onClick={() => { setIndice(0); setZoom(1); setOpen(true); }} className="group block h-auto w-full overflow-hidden rounded-2xl border border-border bg-card p-0 text-left whitespace-normal shadow-soft transition motion-safe:hover:-translate-y-1 hover:bg-card focus-visible:ring-primary">
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-secondary/50">
        <PhotoPlaceholder src={produto.miniatura ?? produto.imagem} alt={produto.nome} className="object-contain" />
        <span className="absolute right-3 bottom-3 flex items-center gap-2 rounded-full bg-background/90 px-3 py-2 text-xs text-primary"><Images className="h-4 w-4" />{fotos} {fotos === 1 ? "foto" : "fotos"}{videos > 0 && ` · ${videos} ${videos === 1 ? "vídeo" : "vídeos"}`}</span>
      </div>
      <div className="p-5">
        <p className="text-xs text-primary uppercase">{CATEGORIAS.find((c) => c.id === produto.categoria)?.nome}</p>
        <h3 className="mt-1 font-display text-2xl text-foreground">{produto.nome}</h3>
        <p className="mt-2 text-sm font-normal text-muted-foreground">{produto.descricao}</p>
        <span className="btn-outline mt-4 w-full"><Images className="h-4 w-4" />Ver modelos</span>
      </div>
    </Button>
    <Dialog open={open} onOpenChange={fechar}>
      <DialogContent ref={conteudo} onOpenAutoFocus={(event) => { event.preventDefault(); conteudo.current?.focus({ preventScroll: true }); }} className={`product-gallery flex flex-col [&>*]:shrink-0 ${expanded ? "h-dvh w-screen max-w-none rounded-none" : "w-[calc(100%-1rem)] max-w-4xl max-h-[94dvh]"} overflow-y-auto p-3 sm:p-5`}>
        <div className="pr-8"><DialogTitle className="font-display text-2xl">{produto.nome}</DialogTitle><DialogDescription>{midia?.alt}</DialogDescription></div>
        {midia && <>
          <div className={`relative flex w-full items-center justify-center overflow-hidden bg-secondary/40 ${expanded ? "h-[60dvh]" : "h-[45dvh] sm:h-[50dvh]"}`} onTouchStart={(event) => { const t = event.touches[0]; toque.current = event.touches.length === 1 && t ? { x: t.clientX, y: t.clientY } : null; }} onTouchEnd={(event) => {
            const t = event.changedTouches[0]; const inicio = toque.current; toque.current = null;
            if (!t || !inicio || zoom > 1) return;
            const dx = t.clientX - inicio.x; const dy = t.clientY - inicio.y;
            if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.5) mover(dx > 0 ? -1 : 1);
          }}>
            {midia.tipo === "video" ? <video key={midia.id} ref={videoRef} aria-label={midia.alt} controls playsInline preload="none" poster={midia.miniatura} className="h-full w-full object-contain" onPlay={(event) => pausarOutrosVideos(event.currentTarget)} src={midia.src} /> : <TransformWrapper key={midia.id} minScale={1} maxScale={5} centerOnInit onTransform={(_, state) => setZoom(state.scale)}>
              {({ zoomIn, zoomOut, resetTransform }) => <>
                <TransformComponent wrapperClass="!h-full !w-full" contentClass="!h-full !w-full"><img src={midia.src} alt={midia.alt} className="h-full w-full object-contain" draggable={false} /></TransformComponent>
                <div className="absolute right-2 bottom-2 flex gap-1 rounded-md bg-background/95 p-1">
                  <Button variant="ghost" size="icon" title="Ampliar" aria-label="Ampliar" onClick={() => zoomIn()}><ZoomIn /></Button>
                  <Button variant="ghost" size="icon" title="Reduzir" aria-label="Reduzir" onClick={() => zoomOut()}><ZoomOut /></Button>
                  <Button variant="ghost" size="icon" title="Restaurar zoom" aria-label="Restaurar zoom" onClick={() => resetTransform()}><RotateCcw /></Button>
                </div>
              </>}
            </TransformWrapper>}
          </div>
          <div className="flex items-center justify-between gap-2">
            <Button variant="outline" size="icon" title="Modelo anterior" aria-label="Modelo anterior" disabled={midias.length < 2} onClick={() => mover(-1)}><ChevronLeft /></Button>
            <span className="text-sm text-muted-foreground" aria-live="polite">{indice + 1} / {midias.length}</span>
            <Button variant="outline" size="icon" title="Tela cheia" aria-label="Tela cheia" onClick={() => void telaCheia()}><Expand /></Button>
            <Button variant="outline" size="icon" title="Próximo modelo" aria-label="Próximo modelo" disabled={midias.length < 2} onClick={() => mover(1)}><ChevronRight /></Button>
          </div>
          <div className="flex gap-2 overflow-x-auto pb-1">{midias.map((item, i) => <Button key={item.id} variant="ghost" title={item.alt} aria-label={`Ver modelo ${i + 1} de ${produto.nome}`} aria-pressed={i === indice} onClick={() => { videoRef.current?.pause(); setZoom(1); setIndice(i); }} className={`relative h-14 w-14 shrink-0 overflow-hidden rounded-md border-2 p-0 ${i === indice ? "border-primary" : "border-transparent"}`}><img src={item.miniatura ?? item.src} alt={item.alt} loading="lazy" className="h-full w-full object-contain" />{item.tipo === "video" && <Play className="absolute h-5 w-5 rounded-full bg-background/90 text-primary" />}</Button>)}</div>
          <Button asChild className="h-auto min-h-11 whitespace-normal rounded-full"><a href={whatsappLink(mensagemDoModelo(produto, midia, indice))} target="_blank" rel="noopener noreferrer"><WhatsAppIcon className="h-4 w-4 shrink-0" />Quero encomendar este modelo</a></Button>
        </>}
      </DialogContent>
    </Dialog>
  </>;
}
