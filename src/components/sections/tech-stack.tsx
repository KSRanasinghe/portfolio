import type { CSSProperties } from "react";
import Backdrop from "@/components/backdrop";
import SectionHeading from "@/components/section-heading";
import { skills } from "@/data/portfolio";

export default function TechStack() {
  return (
    <section id="skills" className="relative isolate bg-muted py-18 md:py-24">
      {/* A glow on both sides, so it shows through all the cards */}
      <Backdrop side="left" tone="mint" />
      <Backdrop side="right" tone="sky" />
      <div className="page-container">
        <SectionHeading title={skills.title} />

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-8 lg:gap-5">
          {skills.groups.map((group) => (
            // On large screens a card is as wide as its number of skills
            <article
              key={group.label}
              style={{ "--count": group.items.length } as CSSProperties}
              data-reveal
              className="rounded-2xl border border-foreground/10 bg-card/50 p-4 shadow-soft md:p-5 md:even:[--delay:0.12s] lg:col-span-(--count)"
            >
              <h3 className="mb-4 text-lg font-light">{group.label}</h3>
              <ul className="grid grid-cols-[repeat(auto-fill,minmax(5.25rem,1fr))] gap-3 lg:grid-cols-[repeat(var(--count),minmax(0,1fr))]">
                {group.items.map(({ name, icon: Icon }) => (
                  <li
                    key={name}
                    className="flex aspect-square flex-col items-center justify-center gap-2.5 rounded-xl border border-foreground/10 bg-background/60 p-1.5 text-center text-xs leading-tight font-semibold transition hover:border-brand motion-safe:hover:-translate-y-1"
                  >
                    <Icon
                      aria-hidden
                      className="size-7 shrink-0 text-accent-foreground"
                    />
                    {name}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
