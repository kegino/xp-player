import { createFileRoute } from "@tanstack/react-router";
import { pageMeta, SITE_URL } from "@/lib/seo";
import { Breadcrumb } from "@/components/Breadcrumb";

const TITLE = "Termos de Uso — XP Player";
const DESCRIPTION =
  "Termos de Uso do XP Player (xpplayer.site): condições de assinatura, uso das credenciais, suporte e renovação.";

export const Route = createFileRoute("/termos-de-uso")({
  head: () => ({
    ...pageMeta({ title: TITLE, description: DESCRIPTION, path: "/termos-de-uso" }),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Início", item: `${SITE_URL}/` },
            { "@type": "ListItem", position: 2, name: "Termos de Uso", item: `${SITE_URL}/termos-de-uso` },
          ],
        }),
      },
    ],
  }),
  component: TermosPage,
});

function TermosPage() {
  return (
    <div className="pt-20">
      <div className="container-page py-8">
        <Breadcrumb items={[{ label: "Início", to: "/" }, { label: "Termos de Uso" }]} />
      </div>
      <article className="container-page pb-20 mx-auto max-w-3xl">
        <h1 className="font-display text-4xl font-bold text-foreground sm:text-5xl">
          Termos de Uso
        </h1>
        <p className="mt-4 font-mono text-xs text-primary">
          Última atualização: 13 de dezembro de 2026
        </p>

        <div className="mt-8 space-y-6 text-muted-foreground leading-relaxed">
          <section className="hud-panel rounded-2xl p-6">
            <h2 className="font-display text-xl font-bold text-foreground">1. Aceitação</h2>
            <p className="mt-2 text-sm sm:text-base">
              Ao utilizar o site xpplayer.site ou contratar qualquer plano do XP Player, você concorda integralmente com estes Termos de Uso e com a nossa Política de Privacidade.
            </p>
          </section>
          <section className="hud-panel rounded-2xl p-6">
            <h2 className="font-display text-xl font-bold text-foreground">
              2. Objeto do serviço
            </h2>
            <p className="mt-2 text-sm sm:text-base">
              O XP Player fornece credenciais de acesso a servidores de mídia por streaming nos formatos M3U, MAG, HLS, MPEGTS e RTMP durante o período contratado (Mensal, Trimestral, Semestral ou Anual).
            </p>
          </section>
          <section className="hud-panel rounded-2xl p-6">
            <h2 className="font-display text-xl font-bold text-foreground">
              3. Uso pessoal das credenciais
            </h2>
            <p className="mt-2 text-sm sm:text-base">
              Cada assinatura padrão garante uma conexão simultânea. O compartilhamento não autorizado de usuário, senha ou código 98653 para acessos paralelos pode acarretar bloqueio temporário por segurança.
            </p>
          </section>
          <section className="hud-panel rounded-2xl p-6">
            <h2 className="font-display text-xl font-bold text-foreground">
              4. Pagamento e renovação
            </h2>
            <p className="mt-2 text-sm sm:text-base">
              A liberação ocorre após a confirmação do pagamento no checkout oficial. Não praticamos cobrança automática oculta: a renovação é opcional e realizada mediante solicitação do assinante.
            </p>
          </section>
          <section className="hud-panel rounded-2xl p-6">
            <h2 className="font-display text-xl font-bold text-foreground">
              5. Suporte e disponibilidade
            </h2>
            <p className="mt-2 text-sm sm:text-base">
              O suporte técnico funciona diariamente pelo WhatsApp para auxiliar na instalação, atualização de lista e recomendações de velocidade de internet (mínimo recomendado de 15 a 25 Mbps para 4K H265).
            </p>
          </section>
          <section className="hud-panel rounded-2xl p-6">
            <h2 className="font-display text-xl font-bold text-foreground">
              6. Atualizações deste termo
            </h2>
            <p className="mt-2 text-sm sm:text-base">
              Estes termos podem ser atualizados periodicamente para refletir melhorias técnicas ou adequações legais, entrando em vigor na data de sua publicação nesta página.
            </p>
          </section>
        </div>
      </article>
    </div>
  );
}
