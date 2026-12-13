import { createFileRoute } from "@tanstack/react-router";
import { MessageCircle, Clock, Shield } from "lucide-react";
import { pageMeta, SITE_URL } from "@/lib/seo";
import { SectionHeading } from "@/components/SectionHeading";
import { Breadcrumb } from "@/components/Breadcrumb";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { WHATSAPP_DISPLAY, WHATSAPP_PHONE } from "@/lib/whatsapp";

const TITLE = "Contato XP Player — Suporte e Teste pelo WhatsApp";
const DESCRIPTION =
  "Entre em contato com o suporte oficial do XP Player (Código 98653) pelo WhatsApp +55 62 98265-8713 para teste grátis, assinatura, configuração ou renovação.";

export const Route = createFileRoute("/contato")({
  head: () => ({
    ...pageMeta({ title: TITLE, description: DESCRIPTION, path: "/contato" }),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ContactPage",
          url: `${SITE_URL}/contato`,
          mainEntity: {
            "@type": "Organization",
            name: "XP Player",
            contactPoint: {
              "@type": "ContactPoint",
              telephone: `+${WHATSAPP_PHONE}`,
              contactType: "customer support",
              availableLanguage: ["Portuguese"],
              areaServed: "BR",
            },
          },
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Início", item: `${SITE_URL}/` },
            { "@type": "ListItem", position: 2, name: "Contato", item: `${SITE_URL}/contato` },
          ],
        }),
      },
    ],
  }),
  component: ContatoPage,
});

function ContatoPage() {
  return (
    <div className="pt-20">
      <div className="container-page py-8">
        <Breadcrumb items={[{ label: "Início", to: "/" }, { label: "Contato" }]} />
      </div>
      <section className="container-page pb-20">
        <SectionHeading
          eyebrow="Central de Atendimento"
          title={
            <>
              Fale com a equipe <span className="gradient-text">XP Player</span>
            </>
          }
          description="Atendimento humano todos os dias via WhatsApp para liberar testes, tirar dúvidas sobre o código 98653, renovar planos e ajudar na instalação."
        />

        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {[
            {
              icon: MessageCircle,
              t: "Teste Grátis & Assinatura",
              d: "Quer testar os 35.000+ canais em 4K 60fps ou assinar agora? Comece pelo WhatsApp.",
              k: "Teste Grátis XP Player",
            },
            {
              icon: Clock,
              t: "Renovação de Acesso",
              d: "Renove seu plano Mensal, Trimestral, Semestral ou Anual mantendo seus favoritos intactos.",
              k: "Renovação XP Player",
            },
            {
              icon: Shield,
              t: "Suporte Técnico",
              d: "Ajuda rápida para configurar código 98653, M3U, MAG, HLS, MPEGTS ou RTMP no seu aparelho.",
              k: "Suporte XP Player",
            },
          ].map(({ icon: Icon, t, d, k }) => (
            <article key={t} className="hud-panel rounded-2xl p-7 flex flex-col">
              <div className="grid size-11 place-items-center rounded-xl border border-[rgba(6,182,212,0.3)] bg-[#050914] text-primary">
                <Icon className="size-5" aria-hidden="true" />
              </div>
              <h2 className="mt-4 font-display text-lg font-bold text-foreground">{t}</h2>
              <p className="mt-2 text-sm text-muted-foreground flex-1 leading-relaxed">{d}</p>
              <div className="mt-5">
                <WhatsAppButton keyword={k} label="Abrir WhatsApp" variant="whatsapp" size="sm" />
              </div>
            </article>
          ))}
        </div>

        <div className="mt-14 hud-panel rounded-2xl p-10 text-center">
          <p className="font-mono text-xs uppercase tracking-widest text-accent">
            Atendimento Humano • Todos os dias
          </p>
          <p className="mt-2 font-display text-2xl font-bold text-foreground sm:text-3xl">
            WhatsApp Oficial: {WHATSAPP_DISPLAY}
          </p>
        </div>
      </section>
    </div>
  );
}
