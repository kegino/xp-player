import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Zap,
  ShieldCheck,
  Tv,
  Film,
  Trophy,
  Headphones,
  ArrowRight,
  Clock,
  Terminal,
} from "lucide-react";
import { canonicalUrl, pageMeta, SITE_URL } from "@/lib/seo";
import { Hero } from "@/components/Hero";
import { SectionHeading } from "@/components/SectionHeading";
import { PlanCard, PLANS } from "@/components/PlanCard";
import { ProtocolStrip } from "@/components/ProtocolStrip";
import { FaqAccordion } from "@/components/FaqAccordion";
import { HOME_FAQ } from "@/content/faq";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { CHECKOUT_URL } from "@/lib/whatsapp";
import { POSTS } from "@/content/posts";
import heroBg from "@/assets/hero-bg.webp";

const TITLE = "XP Player — IPTV 4K 60fps sem travar | Código 98653 • 35.000+ Canais";
const DESCRIPTION =
  "XP Player com código oficial 98653: 35.000+ canais, filmes, séries, futebol 60fps e esportes em 4K sem travamentos. H265, M3U, MAG, HLS, MPEGTS e RTMP. Teste grátis no WhatsApp.";

const BENEFITS = [
  {
    icon: Zap,
    title: "4K 60fps Sem Travamentos",
    desc: "Servidores dedicados com codec H265 e rotas CDN no Brasil mantêm o streaming fluido mesmo em horários de pico.",
  },
  {
    icon: Tv,
    title: "35.000+ Canais Ao Vivo",
    desc: "Grade nacional e internacional atualizada diariamente em 4K, Full HD, HD e SD para toda a família.",
  },
  {
    icon: Film,
    title: "Filmes, Séries e Legendados",
    desc: "Biblioteca VOD com estreias do cinema, séries completas dubladas e legendadas e programação Kids.",
  },
  {
    icon: Trophy,
    title: "Futebol e Esportes em 60fps",
    desc: "Brasileirão, Libertadores, Champions League, UFC, F1, NBA e canais pay-per-view inclusos sem taxa extra.",
  },
  {
    icon: ShieldCheck,
    title: "Ativação Código 98653",
    desc: "Pagamento seguro via Pix, cartão ou boleto com liberação rápida e controle parental para categoria Adulto (+18).",
  },
  {
    icon: Headphones,
    title: "Suporte Humano no WhatsApp",
    desc: "Especialistas reais todos os dias para configurar sua Smart TV, Fire Stick, TV Box, celular ou receptor MAG.",
  },
];

const STEPS = [
  {
    n: "01",
    title: "Escolha seu plano ou teste",
    desc: "Selecione entre Mensal (R$35), Trimestral (R$90), Semestral (R$170) ou Anual (R$280), ou peça um teste grátis antes.",
  },
  {
    n: "02",
    title: "Receba o código 98653",
    desc: "Após a confirmação no checkout ou WhatsApp, enviamos suas credenciais de acesso e o link de instalação.",
  },
  {
    n: "03",
    title: "Assista em até 4K 60fps",
    desc: "Carregue a lista M3U ou portal MAG no seu dispositivo e aproveite os 35.000+ canais na hora.",
  },
];

export const Route = createFileRoute("/")({
  head: () => ({
    ...pageMeta({
      title: TITLE,
      description: DESCRIPTION,
      path: "/",
      image: "/og-image.webp",
    }),
    links: [
      { rel: "canonical", href: canonicalUrl("/") },
      { rel: "preload", as: "image", href: heroBg, fetchpriority: "high" } as any,
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Product",
          name: "XP Player — Assinatura IPTV 4K 60fps (Código 98653)",
          category: "Streaming IPTV",
          brand: { "@type": "Brand", name: "XP Player" },
          description: DESCRIPTION,
          image: `${SITE_URL}/og-image.webp`,
          aggregateRating: {
            "@type": "AggregateRating",
            ratingValue: "4.9",
            bestRating: "5",
            reviewCount: "8740",
          },
          offers: {
            "@type": "AggregateOffer",
            priceCurrency: "BRL",
            lowPrice: "35",
            highPrice: "280",
            offerCount: PLANS.length,
            url: `${SITE_URL}/planos`,
            availability: "https://schema.org/InStock",
            offers: PLANS.map((p) => ({
              "@type": "Offer",
              name: `XP Player ${p.name}`,
              price: p.price.replace(/[^\d]/g, ""),
              priceCurrency: "BRL",
              url: `${SITE_URL}/planos`,
              availability: "https://schema.org/InStock",
            })),
          },
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: HOME_FAQ.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "Artigos e guias do XP Player",
          itemListElement: POSTS.map((p, i) => ({
            "@type": "ListItem",
            position: i + 1,
            url: `${SITE_URL}/blog/${p.slug}`,
            name: p.title,
          })),
        }),
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <Hero />

      {/* Benefits HUD Grid */}
      <section className="py-20 sm:py-24">
        <div className="container-page">
          <SectionHeading
            eyebrow="Arquitetura XP Player"
            title={
              <>
                Desempenho de ponta para <span className="gradient-text">cada tela</span>
              </>
            }
            description="Combinamos infraestrutura H265 de baixa latência, grade com 35.000+ canais e suporte humano real pelo WhatsApp."
          />
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {BENEFITS.map(({ icon: Icon, title, desc }) => (
              <article
                key={title}
                className="hud-panel rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/60"
              >
                <div className="grid size-11 place-items-center rounded-xl border border-[rgba(6,182,212,0.3)] bg-[#050914] text-primary">
                  <Icon className="size-5" aria-hidden="true" />
                </div>
                <h3 className="mt-4 font-display text-lg font-bold text-foreground">{title}</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Horizontal Tech-Spec Protocols */}
      <section className="py-16 sm:py-20 border-t border-[rgba(6,182,212,0.16)] bg-[#070D1D]/70">
        <div className="container-page">
          <SectionHeading
            eyebrow="Especificações Técnicas"
            title={
              <>
                Codecs e protocolos <span className="text-primary">nativos</span>
              </>
            }
            description="Compatibilidade universal para rodar do aplicativo M3U na Smart TV até receptores MAG e players HLS/MPEGTS."
          />
          <div className="mt-12">
            <ProtocolStrip />
          </div>
        </div>
      </section>

      {/* 4-Tier Pricing Section */}
      <section id="planos" className="py-20 sm:py-24 border-t border-[rgba(6,182,212,0.16)]">
        <div className="container-page">
          <SectionHeading
            eyebrow="Planos XP Player"
            title={
              <>
                Quatro durações, <span className="gradient-text">o mesmo poder 4K</span>
              </>
            }
            description="Todos os planos incluem os 35.000+ canais, filmes, séries, esportes 60fps, desenhos, adulto (+18) e código 98653."
          />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {PLANS.map((p) => (
              <PlanCard key={p.id} plan={p} />
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link
              to="/planos"
              className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-primary hover:text-accent transition-colors"
            >
              Ver detalhes e comparativo completo <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 3-Step Activation */}
      <section className="py-20 sm:py-24 border-t border-[rgba(6,182,212,0.16)]">
        <div className="container-page">
          <SectionHeading
            eyebrow="Protocolo de Ativação"
            title="Online em 3 passos com o código 98653"
          />
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {STEPS.map((s) => (
              <div key={s.n} className="hud-panel relative rounded-2xl p-7">
                <span className="font-mono text-3xl font-bold text-primary">//{s.n}</span>
                <h3 className="mt-3 font-display text-xl font-bold text-foreground">{s.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Blog Preview */}
      <section className="py-20 sm:py-24 border-t border-[rgba(6,182,212,0.16)]">
        <div className="container-page">
          <SectionHeading
            eyebrow="Central de Conhecimento"
            title={
              <>
                Guias e tutoriais do <span className="text-primary">XP Player</span>
              </>
            }
            description="Aprenda a configurar o código 98653, escolher entre HLS e MPEGTS e extrair o máximo em 4K 60fps."
          />
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {POSTS.slice(0, 3).map((post) => (
              <Link
                key={post.slug}
                to="/blog/$slug"
                params={{ slug: post.slug }}
                className="group hud-panel rounded-2xl overflow-hidden flex flex-col transition-all hover:-translate-y-1 hover:border-primary/60"
              >
                <div className="aspect-[16/10] overflow-hidden bg-[#050914]">
                  <img
                    src={post.image}
                    alt={post.imageAlt}
                    title={post.title}
                    loading="lazy"
                    decoding="async"
                    width={1600}
                    height={1000}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-accent">
                    {post.category}
                  </span>
                  <h3 className="mt-2 font-display text-lg font-bold leading-snug text-foreground group-hover:text-primary transition-colors">
                    {post.title}
                  </h3>
                  <p className="mt-2 text-sm text-muted-foreground line-clamp-2 flex-1">
                    {post.description}
                  </p>
                  <div className="mt-4 flex items-center gap-3 font-mono text-xs text-muted-foreground">
                    <span>{new Date(post.date).toLocaleDateString("pt-BR", { timeZone: "UTC" })}</span>
                    <span aria-hidden="true">•</span>
                    <span className="flex items-center gap-1">
                      <Clock className="size-3 text-primary" aria-hidden="true" /> {post.readTime}
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link
              to="/blog"
              className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-primary hover:text-accent transition-colors"
            >
              Ver todos os artigos no blog <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Conversion Banner */}
      <section className="py-16 sm:py-20 border-t border-[rgba(6,182,212,0.16)]">
        <div className="container-page">
          <div className="hud-panel relative overflow-hidden rounded-3xl p-8 sm:p-14 text-center">
            <div
              className="absolute inset-0 bg-gradient-to-br from-primary/15 via-transparent to-accent/10"
              aria-hidden="true"
            />
            <div className="relative mx-auto max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-md border border-accent/35 bg-accent/10 px-3 py-1 font-mono text-xs font-bold text-accent">
                <Terminal className="size-3.5" aria-hidden="true" />
                LIBERAÇÃO IMEDIATA • CÓDIGO 98653
              </div>
              <h2 className="mt-5 font-display text-3xl font-bold text-foreground sm:text-5xl">
                Valide o <span className="gradient-text">XP Player 4K</span> sem compromisso
              </h2>
              <p className="mt-4 text-muted-foreground">
                Solicite seu teste grátis pelo WhatsApp ou ative seu plano agora com Pix e receba o código 98653 em minutos.
              </p>
              <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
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
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 sm:py-24 border-t border-[rgba(6,182,212,0.16)]">
        <div className="container-page">
          <SectionHeading
            eyebrow="Dúvidas Frequentes"
            title="Tudo sobre o XP Player e o código 98653"
          />
          <div className="mt-14">
            <FaqAccordion items={HOME_FAQ} />
            <p className="mt-8 text-center text-sm text-muted-foreground">
              Precisa de mais detalhes?{" "}
              <Link to="/faq" className="text-primary hover:underline">
                Acesse o FAQ completo
              </Link>{" "}
              ou{" "}
              <Link to="/contato" className="text-primary hover:underline">
                fale com o suporte
              </Link>
              .
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
