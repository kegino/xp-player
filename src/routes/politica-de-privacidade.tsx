import { createFileRoute } from "@tanstack/react-router";
import { pageMeta, SITE_URL } from "@/lib/seo";
import { Breadcrumb } from "@/components/Breadcrumb";
import { WHATSAPP_DISPLAY } from "@/lib/whatsapp";

const TITLE = "Política de Privacidade — XP Player";
const DESCRIPTION =
  "Política de Privacidade do XP Player (xpplayer.site): tratamento transparente de dados pessoais conforme a LGPD.";

export const Route = createFileRoute("/politica-de-privacidade")({
  head: () => ({
    ...pageMeta({ title: TITLE, description: DESCRIPTION, path: "/politica-de-privacidade" }),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Início", item: `${SITE_URL}/` },
            {
              "@type": "ListItem",
              position: 2,
              name: "Política de Privacidade",
              item: `${SITE_URL}/politica-de-privacidade`,
            },
          ],
        }),
      },
    ],
  }),
  component: PoliticaPage,
});

function PoliticaPage() {
  return (
    <div className="pt-20">
      <div className="container-page py-8">
        <Breadcrumb
          items={[{ label: "Início", to: "/" }, { label: "Política de Privacidade" }]}
        />
      </div>
      <article className="container-page pb-20 mx-auto max-w-3xl">
        <h1 className="font-display text-4xl font-bold text-foreground sm:text-5xl">
          Política de Privacidade
        </h1>
        <p className="mt-4 font-mono text-xs text-primary">
          Última atualização: 13 de dezembro de 2026
        </p>

        <div className="mt-8 space-y-6 text-muted-foreground leading-relaxed">
          <section className="hud-panel rounded-2xl p-6">
            <h2 className="font-display text-xl font-bold text-foreground">
              1. Dados coletados
            </h2>
            <p className="mt-2 text-sm sm:text-base">
              O XP Player coleta apenas as informações estritamente necessárias para ativação, suporte e comunicação de serviço: nome, número de WhatsApp e confirmação de pagamento emitida pelo gateway oficial. Dados bancários ou de cartão nunca são armazenados em nossos servidores.
            </p>
          </section>
          <section className="hud-panel rounded-2xl p-6">
            <h2 className="font-display text-xl font-bold text-foreground">
              2. Finalidade do uso
            </h2>
            <p className="mt-2 text-sm sm:text-base">
              Utilizamos seus dados exclusivamente para envio das credenciais vinculadas ao código 98653, suporte técnico na instalação de players, renovações solicitadas e avisos operacionais. Não vendemos ou compartilhamos dados com terceiros para fins publicitários.
            </p>
          </section>
          <section className="hud-panel rounded-2xl p-6">
            <h2 className="font-display text-xl font-bold text-foreground">
              3. Cookies e métricas
            </h2>
            <p className="mt-2 text-sm sm:text-base">
              Utilizamos cookies essenciais para navegação e estatísticas agregadas anônimas de desempenho e audiência do site xpplayer.site.
            </p>
          </section>
          <section className="hud-panel rounded-2xl p-6">
            <h2 className="font-display text-xl font-bold text-foreground">
              4. Direitos do titular (LGPD)
            </h2>
            <p className="mt-2 text-sm sm:text-base">
              Conforme a Lei Geral de Proteção de Dados (Lei nº 13.709/2018), você pode solicitar confirmação, acesso, atualização ou exclusão dos seus dados a qualquer momento pelo nosso atendimento oficial.
            </p>
          </section>
          <section className="hud-panel rounded-2xl p-6">
            <h2 className="font-display text-xl font-bold text-foreground">
              5. Canal de contato
            </h2>
            <p className="mt-2 text-sm sm:text-base">
              Para solicitações sobre privacidade, fale com o time XP Player pelo WhatsApp {WHATSAPP_DISPLAY}.
            </p>
          </section>
        </div>
      </article>
    </div>
  );
}
