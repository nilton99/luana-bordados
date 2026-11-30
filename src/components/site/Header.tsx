import { useEffect, useState } from "react";
import { Heart, Menu, ShoppingBag } from "lucide-react";
import { Sheet, SheetContent, SheetDescription, SheetTitle } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { INSTAGRAM_URL, whatsappLink } from "@/data/site";
import { useQuoteStore } from "@/hooks/use-quote-store";
import { Logo } from "./Logo";
import { InstagramIcon, WhatsAppIcon } from "./Icons";
import { QuoteBag } from "./QuoteBag";
import { StitchDivider } from "./Embroidery";

export const LINKS_NAV = [
  { href: "#inicio", label: "Início" },
  { href: "#catalogo", label: "Catálogo" },
  { href: "#sobre", label: "Sobre a Luana" },
  { href: "#bastidores", label: "Bastidores" },
  { href: "#como-encomendar", label: "Como encomendar" },
  { href: "#contato", label: "Contato" },
];
const ext = { target: "_blank", rel: "noopener noreferrer" } as const;

export function Header() {
  const [menu, setMenu] = useState(false);
  const [painel, setPainel] = useState<false | "sacola" | "favoritos">(false);
  const [rolou, setRolou] = useState(false);
  const { favoritos, sacola } = useQuoteStore();
  useEffect(() => {
    const f = () => setRolou(window.scrollY > 24);
    f(); window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);
  const contador = (n: number) => n > 0 && <span className="absolute -top-0.5 -right-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-primary px-1 text-[10px] text-primary-foreground">{n}</span>;
  return (
    <header className={`sticky top-0 z-40 transition-all duration-300 ${rolou ? "bg-background/90 shadow-soft backdrop-blur-md" : "bg-transparent"}`}>
      <div className="container-site flex h-[4.5rem] items-center justify-between gap-4">
        <a href="#inicio" aria-label="Luana Bordados — início" className="shrink-0"><Logo className="h-12 md:h-14" /></a>
        <nav className="hidden items-center gap-6 xl:flex" aria-label="Principal">
          {LINKS_NAV.map((l) => <a key={l.href} href={l.href} className="group relative py-2 text-sm text-foreground/80 transition-colors hover:text-primary">{l.label}<span className="absolute inset-x-0 bottom-0 origin-left scale-x-0 border-b-[1.5px] border-dashed border-primary transition-transform duration-300 group-hover:scale-x-100" /></a>)}
        </nav>
        <div className="flex items-center gap-1">
          <a href={INSTAGRAM_URL} {...ext} aria-label="Instagram" className="hidden h-10 w-10 items-center justify-center rounded-full text-primary hover:bg-secondary sm:flex"><InstagramIcon /></a>
          <a href={whatsappLink("Olá, Luana! Gostaria de fazer uma encomenda.")} {...ext} aria-label="WhatsApp" className="hidden h-10 w-10 items-center justify-center rounded-full text-primary hover:bg-secondary sm:flex"><WhatsAppIcon /></a>
          <Button variant="ghost" size="icon" className="relative rounded-full text-primary" aria-label={`Favoritos (${favoritos.length})`} onClick={() => setPainel("favoritos")}><Heart />{contador(favoritos.length)}</Button>
          <Button variant="ghost" size="icon" className="relative rounded-full text-primary" aria-label={`Sacola de orçamento (${sacola.length})`} onClick={() => setPainel("sacola")}><ShoppingBag />{contador(sacola.length)}</Button>
          <Button variant="ghost" size="icon" className="rounded-full text-primary xl:hidden" aria-label="Abrir menu" aria-expanded={menu} onClick={() => setMenu(true)}><Menu /></Button>
        </div>
      </div>
      <Sheet open={menu} onOpenChange={setMenu}>
        <SheetContent className="flex flex-col linen">
          <SheetTitle className="sr-only">Menu</SheetTitle>
          <SheetDescription className="sr-only">Navegue pelas seções do site</SheetDescription>
          <Logo className="h-14" />
          <StitchDivider className="h-5 w-full" />
          <nav className="flex flex-col" aria-label="Menu móvel">
            {LINKS_NAV.map((l, i) => <a key={l.href} href={l.href} onClick={() => setMenu(false)} className="rise flex items-baseline gap-3 border-b border-dashed border-border py-3 font-display text-3xl text-walnut hover:text-primary" style={{ animationDelay: `${i * 50}ms` }}><span className="font-sans text-xs text-primary">0{i + 1}</span>{l.label}</a>)}
          </nav>
          <div className="mt-auto flex gap-3 pt-6">
            <a href={whatsappLink("Olá, Luana! Gostaria de fazer uma encomenda.")} {...ext} className="btn-primary flex-1"><WhatsAppIcon className="h-4 w-4" />WhatsApp</a>
            <a href={INSTAGRAM_URL} {...ext} className="btn-outline flex-1"><InstagramIcon className="h-4 w-4" />Instagram</a>
          </div>
        </SheetContent>
      </Sheet>
      <QuoteBag open={!!painel} onOpenChange={(v) => !v && setPainel(false)} aba={painel || "sacola"} />
    </header>
  );
}
