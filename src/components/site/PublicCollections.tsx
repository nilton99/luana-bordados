import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { CATEGORIAS, whatsappLink } from '@/data/site';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { TransformComponent, TransformWrapper } from 'react-zoom-pan-pinch';
import { pausarOutrosVideos } from '@/lib/video-playback';
import type { publicCatalog } from '@/lib/cms.functions';

type Media = Awaited<ReturnType<typeof publicCatalog>>['media'];
export function PublicCollections({media,kind,title}:{media:Media;kind:'foto'|'video';title:string}) {
 const [category,setCategory]=useState('todos');const [selected,setSelected]=useState<number|null>(null);
 const list=media.filter(m=>m.kind===kind && (category==='todos'||m.category===category));const current=selected===null?undefined:list[selected];
 return <section className="section border-t border-border" id={kind==='foto'?'galeria':'trabalhos'}><div className="container-site">
  <p className="eyebrow">{kind==='foto'?'Em cada ponto':'Bastidores e coleções'}</p><h2 className="section-title">{title}</h2>
  <div className="mt-6 flex gap-2 overflow-x-auto pb-2">{CATEGORIAS.map(c=><Button key={c.id} variant={category===c.id?'default':'outline'} onClick={()=>{setCategory(c.id);setSelected(null)}} className="shrink-0 rounded-full">{c.nome}</Button>)}</div>
  {!list.length && <p className="py-10 text-muted-foreground">Nenhuma mídia publicada nesta categoria.</p>}
  <div className="mt-6 columns-2 gap-4 md:columns-3 lg:columns-4">{list.map((m,i)=><Button key={m.id} variant="ghost" className="mb-4 block h-auto w-full break-inside-avoid overflow-hidden rounded-lg p-0 whitespace-normal" aria-label={`Ampliar ${m.title}`} onClick={()=>setSelected(i)}><img src={m.thumbnail ?? (kind==='foto'?m.url:undefined)} alt={m.alt} loading="lazy" className="h-auto w-full"/><span className="block p-3 text-left text-sm">{kind==='video'?'▶ ':''}{m.title}</span></Button>)}</div>
  <Dialog open={current!==undefined} onOpenChange={open=>{if(!open){document.querySelectorAll('video').forEach(v=>v.pause());setSelected(null)}}}><DialogContent className="max-h-[94dvh] max-w-4xl overflow-y-auto"><DialogTitle>{current?.title}</DialogTitle><DialogDescription>{current?.description || current?.alt}</DialogDescription>
   {current && (kind==='video'?<video key={current.id} src={current.url} poster={current.thumbnail ?? undefined} controls playsInline preload="none" onPlay={e=>pausarOutrosVideos(e.currentTarget)} className="h-[60dvh] w-full object-contain"/>:<TransformWrapper key={current.id} minScale={1} maxScale={5}><TransformComponent wrapperClass="!w-full" contentClass="!w-full"><img src={current.url} alt={current.alt} className="h-[60dvh] w-full object-contain"/></TransformComponent></TransformWrapper>)}
   <div className="flex items-center justify-between"><Button variant="outline" size="icon" aria-label="Foto anterior" disabled={selected===0} onClick={()=>setSelected(i=>Math.max(0,(i??0)-1))}><ChevronLeft/></Button><span>{selected===null?0:selected+1} / {list.length}</span><Button variant="outline" size="icon" aria-label="Foto seguinte" disabled={selected===list.length-1} onClick={()=>setSelected(i=>Math.min(list.length-1,(i??0)+1))}><ChevronRight/></Button></div>
   <Button asChild><a href={whatsappLink(`Olá, Luana! Gostaria de um orçamento para ${current?.title}.`)} target="_blank" rel="noopener noreferrer">Solicitar orçamento</a></Button>
  </DialogContent></Dialog>
 </div></section>;
}