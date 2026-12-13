import { Check, Zap } from "lucide-react";
import { WhatsAppButton } from "./WhatsAppButton";
import { CHECKOUT_URL } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

export interface Plan {
  id: string;
  name: string;
  price: string;
  period: string;
  equivalent: string;
  keyword: string;
  featured?: boolean;
  badge?: string;
}

export const PLAN_FEATURES = [
  "35.000+ Canais ao vivo",
  "Filmes e Séries (VOD atualizado)",
  "Qualidade 4K, Full HD, HD e SD",
  "Futebol 60fps e Esportes completos",
  "Desenhos e programação Kids",
  "Categoria Adulto (+18) com senha",
  "Opções Dublados e Legendados",
  "Sem Travamentos — Codec H265",
  "M3U, MAG, HLS, MPEGTS e RTMP",
];

export const PLANS: Plan[] = [
  {
    id: "mensal",
    name: "Mensal",
    price: "R$35",
    period: "1 Mês de acesso",
    equivalent: "Código 98653 • Renovação flexível",
    keyword: "Plano Mensal XP Player",
  },
  {
    id: "trimestral",
    name: "Trimestral",
    price: "R$90",
    period: "3 Meses de acesso",
    equivalent: "Equivale a R$30/mês",
    keyword: "Plano Trimestral XP Player",
  },
  {
    id: "semestral",
    name: "Semestral",
    price: "R$170",
    period: "6 Meses de acesso",
    equivalent: "Equivale a R$28,33/mês",
    keyword: "Plano Semestral XP Player",
  },
  {
    id: "anual",
    name: "Anual",
    price: "R$280",
    period: "1 Ano (12 Meses)",
    equivalent: "Economize R$140 • R$23,33/mês",
    keyword: "Plano Anual XP Player",
    featured: true,
    badge: "33% OFF • MELHOR VALOR",
  },
];

export function PlanCard({ plan }: { plan: Plan }) {
  return (
    <article
      className={cn(
        "relative flex flex-col rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1",
        plan.featured
          ? "bg-gradient-to-b from-[#0E1E38] via-[#0B1325] to-[#050914] border-2 border-accent shadow-lime"
          : "hud-panel hover:border-primary/60",
      )}
    >
      {plan.badge && (
        <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 inline-flex items-center gap-1.5 whitespace-nowrap rounded-md bg-accent px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-accent-foreground shadow-lime">
          <Zap className="size-3.5 fill-current" aria-hidden="true" /> {plan.badge}
        </span>
      )}

      <header className="border-b border-[rgba(6,182,212,0.18)] pb-5">
        <div className="flex items-center justify-between">
          <h3 className="font-display text-xl font-bold text-foreground">{plan.name}</h3>
          <span className="font-mono text-[11px] uppercase tracking-wider text-primary">
            CÓD 98653
          </span>
        </div>
        <div className="mt-4 flex items-baseline gap-2">
          <span className="font-display text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
            {plan.price}
          </span>
          <span className="text-xs font-medium text-muted-foreground">/ {plan.period}</span>
        </div>
        <p
          className={cn(
            "mt-2 font-mono text-xs font-semibold",
            plan.featured ? "text-accent" : "text-primary",
          )}
        >
          {plan.equivalent}
        </p>
      </header>

      <ul className="mt-5 flex-1 space-y-2.5 text-sm">
        {PLAN_FEATURES.map((f) => (
          <li key={f} className="flex items-start gap-2.5">
            <Check
              className={cn(
                "mt-0.5 size-4 shrink-0",
                plan.featured ? "text-accent" : "text-primary",
              )}
              aria-hidden="true"
            />
            <span className="text-muted-foreground">{f}</span>
          </li>
        ))}
      </ul>

      <div className="mt-7 flex flex-col gap-2.5">
        <WhatsAppButton
          href={CHECKOUT_URL}
          keyword={plan.keyword}
          label="Assinar Agora"
          variant={plan.featured ? "accent" : "primary"}
        />
        <WhatsAppButton
          keyword={`Teste ${plan.name} XP Player`}
          label="Fazer Teste"
          variant="ghost"
          size="sm"
        />
      </div>
    </article>
  );
}
