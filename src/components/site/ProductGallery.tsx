import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, ZoomIn } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import type { Produto } from "@/data/site";
import { PhotoPlaceholder } from "./PhotoPlaceholder";

export function ProductGallery({ produto }: { produto: Produto }) {
  const [open, setOpen] = useState(false);
  const [indice, setIndice] = useState(0);
  const fotos = produto.fotos ?? (produto.imagem ? [{ src: produto.imagem, miniatura: produto.miniatura, alt: produto.nome }] : []);
  const foto = fotos[indice];
  const mover = (passo: number) => setIndice((atual) => (atual + passo + fotos.length) % fotos.length);
  useEffect(() => {
    if (!open || fotos.length < 2) return;
    const teclado = (event: KeyboardEvent) => {
      if (event.key === "ArrowLeft") setIndice((atual) => (atual - 1 + fotos.length) % fotos.length);
      if (event.key === "ArrowRight") setIndice((atual) => (atual + 1) % fotos.length);
    };
    window.addEventListener("keydown", teclado);
    return () => window.removeEventListener("keydown", teclado);
  }, [open, fotos.length]);
  return (
    <>
      <Button variant="ghost" className="relative block h-auto w-full overflow-hidden rounded-none p-0 aspect-[4/3]" aria-label={`Ampliar fotos de ${produto.nome}`} onClick={() => { setIndice(0); setOpen(true); }} disabled={!fotos.length}>
        <PhotoPlaceholder src={produto.miniatura ?? produto.imagem} alt={produto.nome} className={produto.enquadramento === "contain" ? "object-contain" : ""} />
        <span className="absolute right-3 bottom-3 flex items-center gap-2 rounded-full bg-background/90 px-3 py-2 text-xs text-primary"><ZoomIn />{fotos.length > 1 && <span>{fotos.length} fotos</span>}</span>
      </Button>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="w-[calc(100%-2rem)] max-w-4xl max-h-[90dvh] overflow-y-auto p-4 sm:p-6" aria-describedby={`foto-descricao-${produto.id}`}>
          <DialogTitle className="pr-8 font-display text-2xl">{produto.nome}</DialogTitle>
          <DialogDescription id={`foto-descricao-${produto.id}`}>{foto?.alt}</DialogDescription>
          {foto && <img src={foto.src} alt={foto.alt} className="h-[55dvh] w-full object-contain" />}
          {fotos.length > 1 && <>
            <div className="flex items-center justify-between">
              <Button variant="outline" size="icon" title="Foto anterior" aria-label="Foto anterior" onClick={() => mover(-1)}><ChevronLeft /></Button>
              <span className="text-sm text-muted-foreground">{indice + 1} / {fotos.length}</span>
              <Button variant="outline" size="icon" title="Próxima foto" aria-label="Próxima foto" onClick={() => mover(1)}><ChevronRight /></Button>
            </div>
            <div className="flex gap-2 overflow-x-auto pb-1">{fotos.map((item, i) => <Button key={item.src} variant="ghost" aria-label={`Ver foto ${i + 1} de ${produto.nome}`} aria-pressed={i === indice} onClick={() => setIndice(i)} className={`h-16 w-16 shrink-0 overflow-hidden rounded-md p-0 border-2 ${i === indice ? "border-primary" : "border-transparent"}`}><img src={item.miniatura ?? item.src} alt={item.alt} loading="lazy" className="h-full w-full object-cover" /></Button>)}</div>
          </>}
        </DialogContent>
      </Dialog>
    </>
  );
}