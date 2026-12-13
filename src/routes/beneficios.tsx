import { createFileRoute } from "@tanstack/react-router";
import {
  Zap,
  ShieldCheck,
  Tv,
  Film,
  Trophy,
  Headphones,
  Wifi,
  MonitorPlay,
  Globe,
  Terminal,
} from "lucide-react";
import { pageMeta, SITE_URL } from "@/lib/seo";
import { SectionHeading } from "@/components/SectionHeading";
import { Breadcrumb } from "@/components/Breadcrumb";
import { ProtocolStrip } from "@/components/ProtocolStrip";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { CHECKOUT_URL } from "@/lib/whatsapp";

const TITLE = "Benefícios do XP Player — 4K 60fps, H265 e 35.000+ Canais";
const DESCRIPTION =
  "Conheça todos os benefícios do XP Player (Código 98653): 4K 60fps sem travamentos, 35.000+ canais, futebol ao vivo, VOD atualizado, H265, M3U, MAG, HLS, MPEGTS e RTMP.";

const BENEFITS = [
  {
    icon: Zap,
    t: "Zero travamentos (H265)",
    d: "Servidores otimizados com CDN nacional e compressão HEVC para manter a imagem limpa e sem buffering.",
  },
  {
    icon: Tv,
    t: "35.000+ canais ao vivo",
    d: "Canais abertos, fechados, notícias, documentários e variedade em 4K, Full HD, HD e SD.",
  },
  {
    icon: Film,
    t: "Filmes, Séries e Legendados",
    d: "Acervo sob demanda atualizado toda semana com áudio dublado, original legendado e lançamentos.",
  },
  {
    icon: Trophy,
    t: "Futebol e Esportes 60fps",
    d: "Cobertura completa do Brasileirão, Libertadores, Champions, UFC, F1, NBA e pay-per-view.",
  },
  {
    icon: MonitorPlay,
    t: "Multiplataforma real",
    d: "Compatível com Smart TV Samsung, LG, Roku, Android TV, Fire Stick, TV Box, Android, iOS e PC.",
  },
  {
    icon: Globe,
    t: "M3U, MAG, HLS, MPEGTS e RTMP",
    d: "Protocolos flexíveis para adaptar o fluxo ao seu aparelho e à velocidade da sua conexão.",
  },
  {
    icon: Wifi,
    t: "Estabilidade em horários de pico",
    d: "Balanceamento de carga automático para não cair durante finais de campeonatos ou estreias.",
  },
  {
    icon: ShieldCheck,
    t: "Categoria Adulto (+18) protegida",
    d: "Grade completa incluindo desenhos infantis e seção +18 com bloqueio opcional por senha PIN.",
  },
  {
    icon: Headphones,
    t: "Atendimento humano diário",
    d: "Suporte direto pelo WhatsApp +55 62 98265-8713 para instalação, ajustes e renovações.",
  },
];

export const Route = createFileRoute("/beneficios")({
  head: () => ({
    ...pageMeta({ title: TITLE, description: DESCRIPTION, path: "/beneficios" }),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Início", item: `${SITE_URL}/` },
            { "@type": "ListItem", position: 2, name: "Benefícios", item: `${SITE_URL}/beneficios` },
          ],
        }),
      },
    ],
  }),
  component: BeneficiosPage,
});

function BeneficiosPage() {
  return (
    <div className="pt-20">
      <div className="container-page py-8">
        <Breadcrumb items={[{ label: "Início", to: "/" }, { label: "Benefícios" }]} />
      </div>
      <section className="container-page pb-20">
        <SectionHeading
          eyebrow="Vantagens XP Player"
          title={
            <>
              Por que mais de <span className="gradient-text">8.700 assinantes</span> usam o XP Player
            </>
          }
          description="Arquitetura de streaming desenvolvida para entregar imagem 4K 60fps real, catálogo gigantesco e suporte humano todos os dias."
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {BENEFITS.map(({ icon: Icon, t, d }) => (
            <article
              key={t}
              className="hud-panel rounded-2xl p-6 transition-all hover:-translate-y-1 hover:border-primary/60"
            >
              <div className="grid size-11 place-items-center rounded-xl border border-[rgba(6,182,212,0.3)] bg-[#050914] text-primary">
                <Icon className="size-5" aria-hidden="true" />
              </div>
              <h2 className="mt-4 font-display text-lg font-bold text-foreground">{t}</h2>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{d}</p>
            </article>
          ))}
        </div>

        <div className="mt-20">
          <SectionHeading
            eyebrow="Camada Técnica"
            title="Protocolos e Codecs Suportados"
            description="Cada sigla garante compatibilidade e estabilidade sob medida para o seu hardware."
          />
          <div className="mt-10">
            <ProtocolStrip />
          </div>
        </div>

        <div className="mt-16 hud-panel rounded-3xl p-8 sm:p-12 text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/15 to-accent/10" aria-hidden="true" />
          <div className="relative">
            <Terminal className="mx-auto size-8 text-accent" aria-hidden="true" />
            <h2 className="mt-4 font-display text-3xl font-bold text-foreground">
              Comprove o código 98653 na sua tela
            </h2>
            <p className="mt-3 text-muted-foreground max-w-xl mx-auto">
              Peça um teste grátis agora no WhatsApp ou garanta seu plano com ativação imediata.
            </p>
            <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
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
          </div>
        </div>
      </section>
    </div>
  );
}
