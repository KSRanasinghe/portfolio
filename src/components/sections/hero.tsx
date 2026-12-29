import Image from "next/image";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import HeroDots from "@/components/hero-dots";
import { Button } from "@/components/ui/button";
import { hero, links, site } from "@/data/portfolio";

const pill = "h-11 rounded-full px-5 font-semibold";
// Icon only on phone and tablet, icon and text on desktop
const socialPill =
  "h-11 rounded-full bg-card font-semibold max-lg:w-11 max-lg:has-[>svg]:px-0 dark:bg-card";
const socialLabel = "sr-only lg:not-sr-only";

export default function Hero() {
  return (
    <section id="home" className="hero-bg relative overflow-hidden">
      <HeroDots />
      <div className="page-container relative grid items-center gap-10 pt-22 pb-8 md:grid-cols-[1.25fr_1fr] md:gap-12 md:pt-26 md:pb-10">
        <div className="rise order-2 text-center md:order-1 md:text-left">
          <p className="mb-5 inline-flex items-center gap-2 rounded-full bg-mint px-3.5 py-1.5 text-[0.8rem] font-semibold text-mint-ink">
            <span aria-hidden className="size-2 rounded-full bg-current" />
            {hero.status}
          </p>
          <h1 className="headline mb-5 text-[clamp(2.4rem,13vw,4rem)] md:text-[clamp(3.6rem,8vw,5.4rem)]">
            {hero.greeting}{" "}
            <span
              data-text={hero.firstName}
              className="grow-bold grow-bold-now text-brand"
            >
              {hero.firstName}
            </span>{" "}
            {hero.lastName}
          </h1>
          <p className="text-balance mx-auto mb-7 max-w-[31.25rem] md:mx-0 text-lg text-muted-foreground">
            {hero.tagline}
          </p>
          <div className="flex flex-wrap justify-center gap-3 md:justify-start">
            <Button asChild className={pill}>
              <a href="#projects">View projects</a>
            </Button>
            <Button asChild variant="outline" className={socialPill}>
              <a href={links.github} target="_blank" rel="noopener noreferrer">
                <FaGithub />
                <span className={socialLabel}>GitHub</span>
              </a>
            </Button>
            <Button asChild variant="outline" className={socialPill}>
              <a href={links.linkedin} target="_blank" rel="noopener noreferrer">
                <FaLinkedin />
                <span className={socialLabel}>LinkedIn</span>
              </a>
            </Button>
          </div>
        </div>

        <div className="hero-photo relative order-1 w-full max-w-[16.25rem] justify-self-center md:order-2 md:max-w-[22.5rem]">
          <div
            aria-hidden
            className="blob absolute inset-0 motion-safe:animate-morph translate-x-3.5 translate-y-3.5 border-2 border-brand/60"
          />
          <div className="blob relative aspect-4/5 overflow-hidden bg-linear-160 from-(--photo-from) to-(--photo-to)">
            <Image
              src={hero.photo}
              alt={`Portrait of ${site.name}`}
              fill
              preload
              sizes="(min-width: 2400px) 495px, (min-width: 1536px) 428px, (min-width: 768px) 360px, 260px"
              className="object-cover object-top"
            />
          </div>
          <div className="absolute bottom-7 -left-3 rounded-2xl whitespace-nowrap border bg-card px-4 py-2.5 text-[0.8rem] leading-snug font-semibold shadow-soft md:-left-5">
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
