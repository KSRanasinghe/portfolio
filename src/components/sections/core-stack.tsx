import Backdrop from "@/components/backdrop";
import SectionHeading from "@/components/section-heading";
import TagList from "@/components/tag-list";
import { coreStack } from "@/data/portfolio";

export default function CoreStack() {
  return (
    <section id="core-stack" className="relative isolate py-18 md:py-24">
      <Backdrop side="right" tone="coral" ring />
      <div className="page-container">
        <SectionHeading title={coreStack.title} />

        <ol className="grid gap-10 lg:grid-cols-3 lg:gap-12">
          {coreStack.items.map((item, index) => (
            <li key={item.name} className="draw-line flex flex-col pt-6">
              <p
                aria-hidden
                className="text-[5.5rem] leading-none font-extralight tracking-[-0.05em] text-brand"
              >
                0{index + 1}
              </p>
              <p className="mt-5 text-muted-foreground">{item.role}</p>
              <h3 className="text-2xl leading-snug font-bold tracking-[-0.02em]">
                {item.name}
              </h3>
              <p className="mt-3 text-muted-foreground">{item.text}</p>
              <div className="mt-auto">
                <TagList tags={item.tags} />
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
