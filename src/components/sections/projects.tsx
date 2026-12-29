import Image from "next/image";
import { FaGithub } from "react-icons/fa";
import Backdrop from "@/components/backdrop";
import SectionHeading from "@/components/section-heading";
import TagList from "@/components/tag-list";
import { projects, type Project } from "@/data/portfolio";

function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-2xl border bg-card shadow-soft transition duration-500 ease-out group-hover:border-brand/50 group-hover:shadow-lift motion-safe:group-hover:-translate-y-1.5">
      <div className="relative aspect-video overflow-hidden border-b">
        <Image
          src={project.image}
          alt={`Screenshot of ${project.name}`}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
          className="object-cover object-top transition-transform duration-500 ease-out motion-safe:group-hover:scale-[1.04]"
        />
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <h3 className="text-xl leading-snug font-bold tracking-[-0.01em]">{project.name}</h3>
          {project.status && (
            <span className="rounded-full bg-sky px-2.5 py-0.5 text-xs font-semibold text-sky-ink">
              {project.status}
            </span>
          )}
        </div>
        <p className="mt-2 text-[0.95rem] text-muted-foreground">
          {project.summary}
        </p>

        <ul className="mt-4 list-disc space-y-1.5 pl-5 text-sm marker:text-brand">
          {project.points.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>

        <TagList tags={project.tags} />

        <div className="mt-auto pt-5">
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`GitHub: ${project.name}`}
            className="inline-flex items-center gap-2 py-1 text-sm font-semibold text-accent-foreground"
          >
            <FaGithub aria-hidden className="size-4" />
            <span className="link-line">GitHub</span>
          </a>
        </div>
      </div>
    </article>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="relative isolate bg-muted py-18 md:py-24">
      <Backdrop side="left" tone="coral" />
      <div className="page-container">
        <SectionHeading title={projects.title} />

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {projects.items.map((project) => (
            // The wrapper slides up on scroll and the card inside moves on hover.
            // On one element, the two movements would block each other.
            <div
              key={project.name}
              data-reveal
              className="group lg:nth-2:[--delay:0.12s] lg:nth-3:[--delay:0.24s]"
            >
              <ProjectCard project={project} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
