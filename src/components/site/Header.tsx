import { useState } from "react";
import { Logo } from "./Logo";
import { whatsappLink } from "@/data/site";

const LINKS = [
  { href: "#inicio", label: "Início" },
  { href: "#produtos", label: "Produtos" },
  { href: "#sobre", label: "Sobre" },
  { href: "#contato", label: "Contato" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur">
      <div className="container-site flex h-16 items-center justify-between">
        <a href="#inicio" aria-label="Luana Bordados — início"><Logo className="h-12" /></a>
        <nav className="hidden items-center gap-8 md:flex" aria-label="Principal">
          {LINKS.map((l) => <a key={l.href} href={l.href} className="text-sm text-foreground/80 hover:text-primary">{l.label}</a>)}
          <a href={whatsappLink("Olá, Luana! Gostaria de fazer uma encomenda.")} target="_blank" rel="noopener noreferrer" className="btn-primary">Faça sua encomenda</a>
        </nav>
        <button className="md:hidden p-2 text-foreground" aria-label={open ? "Fechar menu" : "Abrir menu"} aria-expanded={open} onClick={() => setOpen(!open)}>
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
            {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </div>
      {open && (
        <nav className="border-t border-border bg-background md:hidden" aria-label="Menu móvel">
          <div className="container-site flex flex-col gap-1 py-4">
            {LINKS.map((l) => <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="py-2 text-foreground">{l.label}</a>)}
            <a href={whatsappLink("Olá, Luana! Gostaria de fazer uma encomenda.")} target="_blank" rel="noopener noreferrer" className="btn-primary mt-2 text-center">Faça sua encomenda</a>
          </div>
        </nav>
      )}
    </header>
  );
}
