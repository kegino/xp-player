import { Star, ShieldCheck, Activity, Cpu, Tv } from "lucide-react";
import heroBg from "@/assets/hero-bg.webp";
import { WhatsAppButton } from "./WhatsAppButton";
import { CHECKOUT_URL } from "@/lib/whatsapp";

const TELEMETRY = [
  { label: "Código Oficial", value: "98653", accent: "text-accent" },
  { label: "Resolução Máx.", value: "4K 60fps", accent: "text-primary" },
  { label: "Canais Ao Vivo", value: "35.000+", accent: "text-foreground" },
  { label: "Codec Nativo", value: "H265 HEVC", accent: "text-primary" },
];

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden pt-20 pb-16 sm:pt-24 sm:pb-24 border-b border-[rgba(6,182,212,0.22)]">
      <img
        src={heroBg}
        alt="XP Player código 98653 — interface cinematográfica HUD de IPTV 4K 60fps"
        title="XP Player — Streaming 4K 60fps sem travamentos"
        width={1920}
        height={1080}
        decoding="async"
        fetchPriority="high"
        className="absolute inset-0 -z-20 h-full w-full object-cover opacity-40"
      />
      <div
        className="absolute inset-0 -z-10 bg-gradient-to-r from-[#050914] via-[#050914]/88 to-[#050914]/75"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 -z-10 bg-gradient-to-t from-[#050914] via-transparent to-[#050914]/85"
        aria-hidden="true"
      />
      <div className="absolute inset-0 -z-10 hud-grid-bg opacity-60" aria-hidden="true" />

      <div className="container-page relative">
        {/* Live Specs Strip */}
        <div className="mb-8 inline-flex flex-wrap items-center gap-2 rounded-lg border border-[rgba(6,182,212,0.3)] bg-[#0B1325]/90 px-3.5 py-2 font-mono text-xs text-foreground backdrop-blur-md">
          <span className="flex items-center gap-1.5 text-accent font-semibold">
            <span className="size-2 rounded-full bg-accent animate-pulse" aria-hidden="true" />
            ONLINE
          </span>
          <span className="text-primary/40" aria-hidden="true">|</span>
          <span className="text-primary font-semibold">4K 60fps</span>
          <span className="text-primary/40" aria-hidden="true">•</span>
          <span>H265</span>
          <span className="text-primary/40" aria-hidden="true">•</span>
          <span>Código 98653</span>
          <span className="text-primary/40" aria-hidden="true">•</span>
          <span className="text-foreground font-semibold">35.000+ Canais</span>
        </div>

        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          {/* Left Column: AIDA Copy + CTAs + Social Proof */}
          <div className="lg:col-span-7">
            <h1 className="font-display text-4xl font-bold leading-[1.06] tracking-tight text-foreground sm:text-5xl lg:text-6xl">
              <span className="text-primary">XP Player</span> — Streaming{" "}
              <span className="gradient-text">4K 60fps sem travamentos</span>{" "}
              com Código 98653
            </h1>

            <p className="mt-5 max-w-2xl text-base text-muted-foreground leading-relaxed sm:text-lg">
              Acesse <strong className="text-foreground">35.000+ canais ao vivo</strong>, filmes, séries, futebol em 60fps, desenhos e conteúdo adulto (+18) em{" "}
              <strong className="text-foreground">4K, Full HD, HD e SD</strong>. Infraestrutura com codec{" "}
              <strong className="text-primary">H265</strong> e entrega imediata a partir de{" "}
              <strong className="text-accent">R$35/mês</strong>.
            </p>

            {/* Dual CTAs */}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <WhatsAppButton
                keyword="Teste Grátis XP Player"
                label="Fazer Teste"
                variant="whatsapp"
                size="lg"
              />
              <WhatsAppButton
                href={CHECKOUT_URL}
                keyword="Assinatura XP Player"
                label="Assinar Agora"
                variant="primary"
                size="lg"
              />
            </div>

            {/* Social Proof */}
            <div className="mt-8 flex flex-wrap items-center gap-4 border-t border-[rgba(6,182,212,0.18)] pt-6">
              <div className="flex items-center gap-1.5" aria-label="Avaliação 4,9 de 5 estrelas">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="size-4.5 fill-gold text-gold" aria-hidden="true" />
                ))}
                <span className="ml-1.5 font-display text-sm font-bold text-foreground">4,9/5</span>
              </div>
              <span className="hidden sm:inline text-primary/40" aria-hidden="true">•</span>
              <p className="text-sm text-muted-foreground">
                <strong className="text-foreground">Mais de 8.700 assinantes ativos</strong> com o XP Player
              </p>
            </div>
          </div>

          {/* Right Column: HUD Telemetry Module */}
          <div className="lg:col-span-5">
            <aside className="hud-panel relative rounded-2xl p-6 sm:p-7">
              {/* HUD corner ticks */}
              <span className="pointer-events-none absolute top-0 left-0 size-4 border-t-2 border-l-2 border-primary rounded-tl-2xl" aria-hidden="true" />
              <span className="pointer-events-none absolute top-0 right-0 size-4 border-t-2 border-r-2 border-primary rounded-tr-2xl" aria-hidden="true" />
              <span className="pointer-events-none absolute bottom-0 left-0 size-4 border-b-2 border-l-2 border-accent rounded-bl-2xl" aria-hidden="true" />
              <span className="pointer-events-none absolute bottom-0 right-0 size-4 border-b-2 border-r-2 border-accent rounded-br-2xl" aria-hidden="true" />

              <div className="flex items-center justify-between border-b border-[rgba(6,182,212,0.2)] pb-4">
                <div className="flex items-center gap-2 font-mono text-xs font-semibold text-primary">
                  <Activity className="size-4 text-accent" aria-hidden="true" />
                  <span>HUD // PAINEL DE TELEMETRIA</span>
                </div>
                <span className="rounded bg-accent/15 px-2 py-0.5 font-mono text-[11px] font-bold text-accent border border-accent/30">
                  99,9% UPTIME
                </span>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-3">
                {TELEMETRY.map((item) => (
                  <div
                    key={item.label}
                    className="rounded-xl border border-[rgba(6,182,212,0.18)] bg-[#050914]/80 p-3.5"
                  >
                    <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                      {item.label}
                    </p>
                    <p className={`mt-1 font-display text-lg font-bold ${item.accent}`}>
                      {item.value}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-4 rounded-xl border border-[rgba(6,182,212,0.18)] bg-[#050914]/80 p-4 space-y-2.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="flex items-center gap-2 text-muted-foreground">
                    <Cpu className="size-4 text-primary" aria-hidden="true" /> Protocolos Suportados
                  </span>
                  <span className="font-mono font-semibold text-foreground">
                    M3U • MAG • HLS • MPEGTS • RTMP
                  </span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="flex items-center gap-2 text-muted-foreground">
                    <Tv className="size-4 text-primary" aria-hidden="true" /> Telas Compatíveis
                  </span>
                  <span className="font-semibold text-foreground">
                    Smart TV, Fire Stick, TV Box, Celular
                  </span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="flex items-center gap-2 text-muted-foreground">
                    <ShieldCheck className="size-4 text-accent" aria-hidden="true" /> Ativação Rápida
                  </span>
                  <span className="font-semibold text-accent">WhatsApp +55 62 98265-8713</span>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </div>
    </section>
  );
}
