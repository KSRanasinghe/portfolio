import Backdrop from "@/components/backdrop";
import SectionHeading from "@/components/section-heading";
import TagList from "@/components/tag-list";
import { experience } from "@/data/portfolio";

export default function Experience() {
  return (
    <section id="experience" className="relative isolate scroll-mt-12 pb-18 md:scroll-mt-16 md:pb-24">
      <Backdrop side="right" tone="mint" />
      <div className="page-container">
        <SectionHeading title={experience.title} />

        <ol>
          {experience.jobs.map((job) => (
            <li
              key={job.period}
              className="grid gap-x-12 gap-y-5 draw-line py-8 last:pb-0 md:grid-cols-[1fr_1.7fr] md:py-10"
            >
              <div>
                <p className="text-lg font-light text-muted-foreground">
                  {job.period}
                </p>
                <h3 className="mt-1 text-2xl leading-snug font-bold tracking-[-0.02em]">
                  {job.role}
                </h3>
                <p className="mt-0.5 font-semibold text-accent-foreground">
                  {job.company}
                </p>
              </div>
              <div>
                <ul className="list-disc space-y-2 pl-5 text-muted-foreground marker:text-brand">
                  {job.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
                <TagList tags={job.tags} />
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
