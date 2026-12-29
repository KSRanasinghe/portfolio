import Image from "next/image";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { Button } from "@/components/ui/button";
import { hero, links, site } from "@/data/portfolio";

const pill = "h-11 rounded-full px-5 font-semibold";
const outlinePill = `${pill} bg-card dark:bg-card`;

export default function Hero() {
  return (
    <section id="home" className="hero-bg">
      <div className="mx-auto grid max-w-[1088px] items-center gap-12 px-6 pt-28 pb-20 md:grid-cols-[1.25fr_1fr] md:pt-38 md:pb-24">
        <div className="order-2 md:order-1">
          <p className="mb-5 inline-flex items-center gap-2 rounded-full bg-mint px-3.5 py-1.5 text-[0.8rem] font-semibold text-mint-ink">
            <span aria-hidden className="size-2 rounded-full bg-current" />
            {hero.status}
          </p>
          <h1 className="mb-4 text-[clamp(2.4rem,6vw,3.9rem)] leading-[1.08] font-bold tracking-[-0.035em]">
            {hero.greeting} <span className="text-brand">{hero.firstName}</span>{" "}
            {hero.lastName}
          </h1>
          <p className="mb-7 max-w-[500px] text-lg text-muted-foreground">
            {hero.tagline}
          </p>
          <div className="flex flex-wrap gap-3">
            <Button asChild className={pill}>
              <a href="#projects">View projects</a>
            </Button>
            <Button asChild variant="outline" className={outlinePill}>
              <a href={links.github} target="_blank" rel="noopener noreferrer">
                <FaGithub /> GitHub
              </a>
            </Button>
            <Button asChild variant="outline" className={outlinePill}>
              <a href={links.linkedin} target="_blank" rel="noopener noreferrer">
                <FaLinkedin /> LinkedIn
              </a>
            </Button>
          </div>
        </div>

        <div className="relative order-1 w-full max-w-[260px] md:order-2 md:max-w-[360px] md:justify-self-center">
          <div
            aria-hidden
            className="blob absolute inset-0 translate-x-3.5 translate-y-3.5 border-2 border-brand/60"
          />
          <div className="blob relative aspect-4/5 overflow-hidden bg-linear-160 from-secondary to-sky">
            <Image
              src={hero.photo}
              alt={`Portrait of ${site.name}`}
              fill
              preload
              sizes="(min-width: 768px) 360px, 260px"
              className="object-cover object-bottom"
            />
          </div>
          <div className="absolute bottom-7 -left-3 max-w-[215px] rounded-2xl border bg-card px-4 py-2.5 text-[0.8rem] leading-snug font-semibold shadow-soft md:-left-5">
            {hero.cardTitle}
            <span className="mt-0.5 block font-medium text-muted-foreground">
              {hero.cardLocation}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
