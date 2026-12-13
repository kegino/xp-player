import { createFileRoute } from "@tanstack/react-router";
import { CheckCircle2, Terminal } from "lucide-react";
import { pageMeta, SITE_URL } from "@/lib/seo";
import { SectionHeading } from "@/components/SectionHeading";
import { Breadcrumb } from "@/components/Breadcrumb";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { CHECKOUT_URL } from "@/lib/whatsapp";

const TITLE = "Teste Grátis XP Player — Libere o Código 98653 pelo WhatsApp";
const DESCRIPTION =
  "Peça seu teste grátis do XP Player (Código 98653) pelo WhatsApp. Valide 35.000+ canais, filmes, séries e futebol 4K 60fps em H265 antes de assinar.";

const INCLUDES = [
  "Liberação rápida em minutos pelo WhatsApp",
  "Acesso com código oficial 98653 (M3U / MAG / HLS / MPEGTS / RTMP)",
  "35.000+ canais ao vivo em 4K, Full HD, HD e SD",
  "Filmes, séries, desenhos e legendados atualizados",
  "Futebol e esportes ao vivo em 60fps sem travamentos",
  "Compatível com Smart TV, Fire Stick, TV Box, Android e iOS",
];

export const Route = createFileRoute("/teste")({
  head: () => ({
    ...pageMeta({ title: TITLE, description: DESCRIPTION, path: "/teste" }),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Início", item: `${SITE_URL}/` },
            { "@type": "ListItem", position: 2, name: "Teste Grátis", item: `${SITE_URL}/teste` },
          ],
        }),
      },
    ],
  }),
  component: TestePage,
});

function TestePage() {
  return (
    <div className="pt-20">
      <div className="container-page py-8">
        <Breadcrumb items={[{ label: "Início", to: "/" }, { label: "Teste Grátis" }]} />
      </div>
      <section className="container-page pb-20">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <SectionHeading
              eyebrow="Demonstração Sem Compromisso"
              title={
                <>
                  Teste o <span className="gradient-text">XP Player 4K</span> antes de pagar
                </>
              }
              description="Não exigimos cartão de crédito para liberar o acesso de teste. Confira a velocidade do código 98653 direto no seu aparelho."
              center={false}
            />
            <ul className="mt-8 space-y-3">
              {INCLUDES.map((i) => (
                <li key={i} className="flex items-start gap-3 text-muted-foreground">
                  <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-accent" aria-hidden="true" />
                  <span>{i}</span>
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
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

          <aside className="hud-panel rounded-3xl p-8 sm:p-10 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/15 to-accent/10" aria-hidden="true" />
            <div className="relative">
              <div className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-widest text-primary">
                <Terminal className="size-4 text-accent" aria-hidden="true" />
                <span>Protocolo de Teste</span>
              </div>
              <h2 className="mt-3 font-display text-2xl font-bold text-foreground sm:text-3xl">
                3 passos para testar agora
              </h2>
              <ol className="mt-6 space-y-4 text-sm text-muted-foreground">
                <li>
                  <strong className="font-mono text-primary">01.</strong> Clique em &quot;Fazer Teste&quot; para abrir o WhatsApp com a mensagem pré-preenchida.
                </li>
                <li>
                  <strong className="font-mono text-primary">02.</strong> Informe qual aparelho você utiliza (Smart TV, Fire Stick, TV Box ou celular).
                </li>
                <li>
                  <strong className="font-mono text-primary">03.</strong> Receba o acesso vinculado ao código 98653 e valide os canais em 4K 60fps na hora.
                </li>
              </ol>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
