import video from "@/assets/trabalhos/bordados-em-detalhe.mp4.asset.json";
import capa from "@/assets/trabalhos/bordados-em-detalhe-capa.jpg.asset.json";
import roupasVideo from "@/assets/trabalhos/roupas-bebe-detalhes.mp4.asset.json";
import roupasCapa from "@/assets/trabalhos/roupas-bebe-capa.jpg.asset.json";

export function WorkVideos() {
  return <section id="trabalhos" className="section">
    <div className="container-site">
      <p className="eyebrow">Bastidores</p>
      <h2 className="section-title">Nosso trabalho em cada detalhe</h2>
      <div className="mt-8 flex flex-wrap justify-center gap-8">
        <video aria-label="Bordado de uma toalha na máquina" className="aspect-[9/16] w-full max-w-sm max-h-[75dvh] rounded-2xl bg-secondary object-contain shadow-soft" controls playsInline preload="none" poster={capa.url}>
          <source src={video.url} type="video/mp4" />
          Seu navegador não suporta este vídeo.
        </video>
        <video aria-label="Detalhes das roupinhas bordadas para bebês" className="aspect-[9/16] w-full max-w-sm max-h-[75dvh] rounded-2xl bg-secondary object-contain shadow-soft" controls playsInline preload="none" poster={roupasCapa.url}>
          <source src={roupasVideo.url} type="video/mp4" />
          Seu navegador não suporta este vídeo.
        </video>
      </div>
    </div>
  </section>;
}