import { createFileRoute } from "@tanstack/react-router";
import { pageMeta, SITE_URL } from "@/lib/seo";
import { SectionHeading } from "@/components/SectionHeading";
import { Breadcrumb } from "@/components/Breadcrumb";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { CHECKOUT_URL } from "@/lib/whatsapp";

const TITLE = "Como funciona o XP Player — Ativação Código 98653 em minutos";
const DESCRIPTION =
  "Veja como funciona o XP Player passo a passo: escolha do plano, recebimento do código oficial 98653, configuração M3U/MAG na Smart TV e suporte no WhatsApp.";

const STEPS = [
  {
    n: "01",
    t: "Escolha seu plano ou solicite o teste",
    d: "Decida entre Mensal (R$35), Trimestral (R$90), Semestral (R$170) ou Anual (R$280), ou peça um teste grátis antes no WhatsApp.",
  },
  {
    n: "02",
    t: "Ativação rápida e segura",
    d: "Ao concluir o pagamento no checkout oficial via Pix, cartão ou boleto, sua assinatura é validada em instantes.",
  },
  {
    n: "03",
    t: "Receba o código 98653 e credenciais",
    d: "Enviamos usuário, senha, URL M3U, dados Xtream e orientações para o código oficial 98653 direto no seu WhatsApp.",
  },
  {
    n: "04",
    t: "Instale o aplicativo na sua tela",
    d: "Baixe o player compatível na Smart TV (Samsung, LG, Roku, Android TV), Fire Stick, TV Box, celular ou receptor MAG.",
  },
  {
    n: "05",
    t: "Importe a lista e selecione o protocolo",
    d: "Cole os dados recebidos. O app carrega os 35.000+ canais e VOD automaticamente com suporte a H265, HLS, MPEGTS e RTMP.",
  },
  {
    n: "06",
    t: "Curta em 4K 60fps com suporte humano",
    d: "Qualquer ajuste de qualidade, bloqueio +18 por PIN ou renovação futura conta com atendimento humano todos os dias.",
  },
];

export const Route = createFileRoute("/como-funciona")({
  head: () => ({
    ...pageMeta({ title: TITLE, description: DESCRIPTION, path: "/como-funciona" }),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "HowTo",
          name: "Como ativar e configurar o XP Player com o código 98653",
          step: STEPS.map((s, i) => ({
            "@type": "HowToStep",
            position: i + 1,
            name: s.t,
            text: s.d,
          })),
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Início", item: `${SITE_URL}/` },
            { "@type": "ListItem", position: 2, name: "Como Funciona", item: `${SITE_URL}/como-funciona` },
          ],
        }),
      },
    ],
  }),
  component: ComoFunciona,
});

function ComoFunciona() {
  return (
    <div className="pt-20">
      <div className="container-page py-8">
        <Breadcrumb items={[{ label: "Início", to: "/" }, { label: "Como Funciona" }]} />
      </div>
      <section className="container-page pb-20">
        <SectionHeading
          eyebrow="Fluxo de Instalação"
          title={
            <>
              Do primeiro contato à tela em <span className="gradient-text">4K 60fps</span>
            </>
          }
          description="Configuração simplificada em seis etapas diretas, com acompanhamento completo pelo WhatsApp."
        />
        <ol className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {STEPS.map((s) => (
            <li key={s.n} className="hud-panel rounded-2xl p-7">
              <span className="font-mono text-3xl font-bold text-primary">//{s.n}</span>
              <h2 className="mt-3 font-display text-xl font-bold text-foreground">{s.t}</h2>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{s.d}</p>
            </li>
          ))}
        </ol>
        <div className="mt-14 flex flex-col justify-center gap-3 sm:flex-row">
          <WhatsAppButton
            keyword="Ativação XP Player 98653"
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
      </section>
    </div>
  );
}
