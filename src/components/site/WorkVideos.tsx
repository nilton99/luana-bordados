import { VIDEOS_TRABALHOS } from "@/data/site";
import { pausarOutrosVideos } from "@/lib/video-playback";

export function WorkVideos() {
  return <section id="trabalhos" className="section">
    <div className="container-site">
      <p className="eyebrow">Bastidores</p>
      <h2 className="section-title">Nosso trabalho em cada detalhe</h2>
      <div className="mt-8 flex flex-wrap justify-center gap-8">
        {VIDEOS_TRABALHOS.map((video) => <video key={video.id} aria-label={video.alt} className="aspect-[9/16] w-full max-w-sm max-h-[75dvh] rounded-2xl bg-secondary object-contain shadow-soft" controls playsInline preload="none" poster={video.miniatura} onPlay={(event) => pausarOutrosVideos(event.currentTarget)}>
          <source src={video.src} type="video/mp4" />Seu navegador não suporta este vídeo.
        </video>)}
      </div>
    </div>
  </section>;
}
