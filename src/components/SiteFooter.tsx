import { Link } from "@tanstack/react-router";
import { WhatsAppButton } from "./WhatsAppButton";
import { CHECKOUT_URL, WHATSAPP_DISPLAY } from "@/lib/whatsapp";

export function SiteFooter() {
  const year = new Date().getFullYear();
  return (
    <footer className="mt-20 border-t border-[rgba(6,182,212,0.22)] bg-[#050914]">
      <div className="container-page py-16 grid gap-10 md:grid-cols-12">
        <div className="md:col-span-5">
          <div className="flex items-center gap-3 font-display text-xl font-bold">
            <img
              src="/logo.webp"
              alt="Logo XP Player"
              title="XP Player — Código Oficial 98653"
              width={36}
              height={36}
              loading="lazy"
              decoding="async"
              className="size-9 rounded-lg border border-primary/40 transition-transform duration-200 hover:scale-105 drop-shadow-sm"
            />
            <span>
              XP <span className="text-primary">Player</span>
            </span>
            <span className="rounded border border-accent/30 bg-accent/10 px-2 py-0.5 font-mono text-[11px] font-bold text-accent">
              CÓD 98653
            </span>
          </div>
          <p className="mt-4 max-w-md text-sm text-muted-foreground leading-relaxed">
            XP Player oferece mais de 35.000 canais ao vivo, filmes, séries e futebol em 4K 60fps com codec H265, protocolos M3U, MAG, HLS, MPEGTS e RTMP e suporte humano diário no WhatsApp.
          </p>
          <p className="mt-3 font-mono text-xs text-primary">
            Atendimento WhatsApp: {WHATSAPP_DISPLAY}
          </p>
          <div className="mt-5 flex flex-wrap gap-2.5">
            <WhatsAppButton keyword="XP Player" label="Falar no WhatsApp" variant="whatsapp" size="sm" />
            <WhatsAppButton href={CHECKOUT_URL} keyword="Assinatura XP Player" label="Assinar Agora" variant="primary" size="sm" />
          </div>
        </div>

        <div className="md:col-span-4">
          <h2 className="font-mono text-xs font-bold uppercase tracking-widest text-primary">
            Plataforma
          </h2>
          <ul className="mt-4 grid grid-cols-2 gap-y-2.5 gap-x-4 text-sm text-muted-foreground">
            <li><Link to="/planos" className="hover:text-primary transition-colors">Planos XP Player</Link></li>
            <li><Link to="/beneficios" className="hover:text-primary transition-colors">Benefícios</Link></li>
            <li><Link to="/como-funciona" className="hover:text-primary transition-colors">Como Funciona</Link></li>
            <li><Link to="/teste" className="hover:text-primary transition-colors">Teste Grátis</Link></li>
            <li><Link to="/blog" className="hover:text-primary transition-colors">Blog & Guias</Link></li>
            <li><Link to="/faq" className="hover:text-primary transition-colors">FAQ</Link></li>
          </ul>
        </div>

        <div className="md:col-span-3">
          <h2 className="font-mono text-xs font-bold uppercase tracking-widest text-primary">
            Institucional
          </h2>
          <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
            <li><Link to="/contato" className="hover:text-primary transition-colors">Contato & Suporte</Link></li>
            <li><Link to="/politica-de-privacidade" className="hover:text-primary transition-colors">Política de Privacidade</Link></li>
            <li><Link to="/termos-de-uso" className="hover:text-primary transition-colors">Termos de Uso</Link></li>
          </ul>
        </div>
      </div>

      <div className="border-t border-[rgba(6,182,212,0.14)]">
        <div className="container-page py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-muted-foreground">
          <span>© {year} XP Player — Código Oficial 98653. Todos os direitos reservados.</span>
          <span className="font-mono text-[11px] text-primary/80">
            4K 60fps • H265 • M3U • MAG • HLS • MPEGTS • RTMP
          </span>
        </div>
      </div>
    </footer>
  );
}
