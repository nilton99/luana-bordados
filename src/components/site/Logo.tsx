import { LOGO_SRC } from "@/data/site";

export function Logo({ className = "" }: { className?: string }) {
  if (LOGO_SRC) return <img src={LOGO_SRC} alt="Luana Bordados" className={`h-12 w-auto ${className}`} />;
  return (
    <span className={`font-display text-2xl leading-none text-primary ${className}`}>
      Luana <em className="text-accent-foreground">Bordados</em>
    </span>
  );
}
