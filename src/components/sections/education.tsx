import Backdrop from "@/components/backdrop";
import SectionHeading from "@/components/section-heading";
import { education } from "@/data/portfolio";

export default function Education() {
  return (
    <section id="education" className="relative isolate py-18 md:py-24">
      <Backdrop side="right" tone="sky" ring />
      <div className="page-container">
        <SectionHeading title={education.title} />

        <ul>
          {education.items.map((item) => (
            <li
              key={item.title}
              className="grid gap-x-12 gap-y-1.5 draw-line py-6 last:pb-0 md:grid-cols-[1fr_1.7fr] md:items-baseline md:py-8"
            >
              <p className="text-lg font-light text-muted-foreground">
                {item.period}
              </p>
              <div>
                <h3 className="text-xl leading-snug font-bold tracking-[-0.01em]">
                  {item.title}
                </h3>
                <p className="mt-1 text-muted-foreground">{item.place}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
