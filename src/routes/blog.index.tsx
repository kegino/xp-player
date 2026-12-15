import { createFileRoute, Link } from "@tanstack/react-router";
import { Clock } from "lucide-react";
import { pageMeta, SITE_URL } from "@/lib/seo";
import { SectionHeading } from "@/components/SectionHeading";
import { Breadcrumb } from "@/components/Breadcrumb";
import { POSTS } from "@/content/posts";

const TITLE = "Blog XP Player — Guias técnicos, Código 98653 e tutoriais 4K";
const DESCRIPTION =
  "Artigos e tutoriais completos do XP Player sobre configuração do código 98653, futebol ao vivo em 60fps, Smart TV, Fire Stick, H265, M3U e economia nos planos.";

export const Route = createFileRoute("/blog/")({
  head: () => ({
    ...pageMeta({ title: TITLE, description: DESCRIPTION, path: "/blog" }),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: "Blog XP Player",
          url: `${SITE_URL}/blog`,
          mainEntity: {
            "@type": "ItemList",
            itemListElement: POSTS.map((p, i) => ({
              "@type": "ListItem",
              position: i + 1,
              url: `${SITE_URL}/blog/${p.slug}`,
              name: p.title,
            })),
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
            { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE_URL}/blog` },
          ],
        }),
      },
    ],
  }),
  component: BlogIndex,
});

function BlogIndex() {
  return (
    <div className="pt-20">
      <div className="container-page py-8">
        <Breadcrumb items={[{ label: "Início", to: "/" }, { label: "Blog" }]} />
      </div>
      <section className="container-page pb-20">
        <SectionHeading
          eyebrow="Blog XP Player"
          title={
            <>
              Guias práticos e <span className="gradient-text">especificações 4K</span>
            </>
          }
          description="Tutoriais completos para ativar o código 98653, otimizar o codec H265 e escolher os melhores protocolos para sua rede."
        />
        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {POSTS.map((post) => (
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
                <h2 className="mt-2 font-display text-lg font-bold leading-snug text-foreground group-hover:text-primary transition-colors">
                  {post.title}
                </h2>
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
      </section>
    </div>
  );
}
