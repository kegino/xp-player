import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Menu, X, Terminal } from "lucide-react";
import { WhatsAppButton } from "./WhatsAppButton";
import { CHECKOUT_URL } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

const NAV = [
  { to: "/", label: "Início" },
  { to: "/planos", label: "Planos" },
  { to: "/beneficios", label: "Benefícios" },
  { to: "/como-funciona", label: "Como Funciona" },
  { to: "/teste", label: "Teste Grátis" },
  { to: "/faq", label: "FAQ" },
  { to: "/blog", label: "Blog" },
  { to: "/contato", label: "Contato" },
] as const;

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300 border-b",
        scrolled
          ? "bg-[#050914]/92 backdrop-blur-xl border-[rgba(6,182,212,0.22)] shadow-[0_8px_32px_rgba(0,0,0,0.65)]"
          : "bg-[#050914]/65 backdrop-blur-md border-[rgba(6,182,212,0.12)]",
      )}
    >
      <div className="container-page flex h-16 items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Link
            to="/"
            className="flex items-center gap-2.5 font-display text-lg font-bold tracking-tight"
            aria-label="XP Player — Página inicial"
          >
            <img
              src="/logo.webp"
              alt="Logo XP Player"
              title="XP Player — Código 98653"
              width={36}
              height={36}
              decoding="async"
              className="size-9 rounded-lg border border-primary/40 shadow-[0_0_18px_rgba(6,182,212,0.4)] transition-transform duration-200 hover:scale-105 drop-shadow-sm"
            />
            <span className="text-foreground">
              XP <span className="text-primary">Player</span>
            </span>
          </Link>

          <span className="hidden sm:inline-flex items-center gap-1.5 rounded-md border border-[rgba(6,182,212,0.28)] bg-[#0B1325] px-2.5 py-1 font-mono text-[11px] font-semibold tracking-wider text-primary">
            <span
              className="size-1.5 rounded-full bg-primary shadow-[0_0_8px_#06B6D4] animate-pulse"
              aria-hidden="true"
            />
            CÓD 98653
          </span>
        </div>

        <nav aria-label="Navegação principal" className="hidden lg:flex items-center gap-1">
          {NAV.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="relative rounded-md px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-muted-foreground transition-colors hover:text-foreground"
              activeProps={{
                className:
                  "text-primary bg-primary/10 border border-[rgba(6,182,212,0.28)]",
              }}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-2">
          <WhatsAppButton
            href={CHECKOUT_URL}
            keyword="Assinatura XP Player"
            label="Assinar Agora"
            variant="primary"
            size="sm"
          />
        </div>

        <button
          type="button"
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          aria-expanded={open}
          className="lg:hidden inline-flex size-10 items-center justify-center rounded-lg border border-[rgba(6,182,212,0.24)] bg-[#0B1325] text-foreground hover:border-primary"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="size-5 text-primary" /> : <Menu className="size-5 text-primary" />}
        </button>
      </div>

      {open && (
        <div className="lg:hidden border-t border-[rgba(6,182,212,0.22)] bg-[#050914]/98 backdrop-blur-xl">
          <nav aria-label="Menu móvel" className="container-page py-4 flex flex-col gap-1">
            <div className="mb-2 flex items-center gap-2 rounded-md border border-[rgba(6,182,212,0.22)] bg-[#0B1325] px-3 py-2 text-xs font-mono text-primary">
              <Terminal className="size-3.5" aria-hidden="true" />
              <span>SERVIDOR ATIVO • CÓDIGO OFICIAL 98653</span>
            </div>
            {NAV.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm font-semibold text-muted-foreground hover:bg-[#0B1325] hover:text-foreground"
                activeProps={{ className: "text-primary bg-[#0B1325] border border-[rgba(6,182,212,0.22)]" }}
              >
                {item.label}
              </Link>
            ))}
            <div className="mt-3 grid grid-cols-2 gap-2">
              <WhatsAppButton
                keyword="Teste Grátis XP Player"
                label="Fazer Teste"
                variant="whatsapp"
                size="sm"
              />
              <WhatsAppButton
                href={CHECKOUT_URL}
                keyword="Assinatura XP Player"
                label="Assinar Agora"
                variant="primary"
                size="sm"
              />
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
