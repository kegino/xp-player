import { createFileRoute } from "@tanstack/react-router";
import { pageMeta, SITE_URL } from "@/lib/seo";
import { SectionHeading } from "@/components/SectionHeading";
import { PlanCard, PLANS } from "@/components/PlanCard";
import { Breadcrumb } from "@/components/Breadcrumb";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { CHECKOUT_URL } from "@/lib/whatsapp";

const TITLE = "Planos XP Player — Mensal R$35, Trimestral R$90, Semestral R$170 e Anual R$280";
const DESCRIPTION =
  "Confira os 4 planos oficiais do XP Player (Código 98653): Mensal R$35, Trimestral R$90, Semestral R$170 e Anual R$280. 35.000+ canais, 4K 60fps, filmes e futebol.";

export const Route = createFileRoute("/planos")({
  head: () => ({
    ...pageMeta({ title: TITLE, description: DESCRIPTION, path: "/planos" }),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "OfferCatalog",
          name: "Planos XP Player",
          url: `${SITE_URL}/planos`,
          itemListElement: PLANS.map((p, i) => ({
            "@type": "Offer",
            position: i + 1,
            name: `XP Player ${p.name}`,
            price: p.price.replace(/[^\d]/g, ""),
            priceCurrency: "BRL",
            availability: "https://schema.org/InStock",
            url: `${SITE_URL}/planos`,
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
            { "@type": "ListItem", position: 2, name: "Planos", item: `${SITE_URL}/planos` },
          ],
        }),
      },
    ],
  }),
  component: PlanosPage,
});

function PlanosPage() {
  return (
    <div className="pt-20">
      <div className="container-page py-8">
        <Breadcrumb items={[{ label: "Início", to: "/" }, { label: "Planos" }]} />
      </div>
      <section className="container-page pb-20">
        <SectionHeading
          eyebrow="Planos Oficiais XP Player"
          title={
            <>
              Escolha a duração e ative com <span className="gradient-text">o código 98653</span>
            </>
          }
          description="Catálogo completo idêntico nos quatro planos: 35.000+ canais, filmes, séries, 4K, Full HD, HD, SD, futebol, esportes, desenhos, adulto (+18) e suporte H265."
        />
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PLANS.map((p) => (
            <PlanCard key={p.id} plan={p} />
          ))}
        </div>

        <div className="mt-16 hud-panel rounded-2xl p-8 sm:p-10 text-center">
          <h2 className="font-display text-2xl font-bold text-foreground sm:text-3xl">
            Quer testar antes de fechar seu plano?
          </h2>
          <p className="mt-3 text-muted-foreground max-w-2xl mx-auto">
            Fale com nossa equipe pelo WhatsApp para liberar um acesso de avaliação ou concluir sua assinatura direto no checkout oficial com Pix.
          </p>
          <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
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
      </section>
    </div>
  );
}
