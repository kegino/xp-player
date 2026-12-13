import { useState } from "react";
import { ChevronDown } from "lucide-react";
import type { FaqItem } from "@/content/faq";
import { cn } from "@/lib/utils";

export function FaqAccordion({ items }: { items: FaqItem[] }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="mx-auto max-w-3xl space-y-3">
      {items.map((item, i) => {
        const isOpen = open === i;
        return (
          <div
            key={item.q}
            className={cn(
              "hud-panel rounded-xl overflow-hidden transition-colors",
              isOpen && "border-primary/50",
            )}
          >
            <button
              type="button"
              aria-expanded={isOpen}
              aria-controls={`faq-panel-${i}`}
              onClick={() => setOpen(isOpen ? null : i)}
              className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-primary/5"
            >
              <span className="flex items-center gap-3 font-display font-semibold text-foreground">
                <span className="font-mono text-xs text-primary">
                  [{String(i + 1).padStart(2, "0")}]
                </span>
                <span>{item.q}</span>
              </span>
              <ChevronDown
                className={cn(
                  "size-5 shrink-0 text-primary transition-transform",
                  isOpen && "rotate-180 text-accent",
                )}
                aria-hidden="true"
              />
            </button>
            {isOpen && (
              <div
                id={`faq-panel-${i}`}
                className="border-t border-[rgba(6,182,212,0.14)] px-5 py-4 text-sm sm:text-base text-muted-foreground leading-relaxed"
              >
                {item.a}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
