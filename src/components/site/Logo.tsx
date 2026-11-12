import { LOGO_SRC } from "@/data/site";

export function Logo({ className = "h-12" }: { className?: string }) {
  if (LOGO_SRC) return <img src={LOGO_SRC} alt="Luana Bordados" className={`w-auto ${className}`} />;
  return (
    <span className={`font-display text-2xl leading-none text-primary ${className}`}>
      Luana <em className="text-accent-foreground">Bordados</em>
    </span>
  );
}
