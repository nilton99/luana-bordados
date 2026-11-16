export function PhotoPlaceholder({ src, alt, className = "" }: { src: string | null; alt: string; className?: string }) {
  if (src) return <img src={src} alt={alt} loading="lazy" className={`h-full w-full ${className.includes("object-contain") ? "object-contain" : "object-cover"} ${className}`} />;
  return (
    <div role="img" aria-label={`${alt} — foto em breve`} className={`stitch-pattern flex h-full w-full items-center justify-center ${className}`}>
      <span className="rounded-full bg-background/80 px-3 py-1 text-xs tracking-widest text-muted-foreground uppercase">Foto em breve</span>
    </div>
  );
}
