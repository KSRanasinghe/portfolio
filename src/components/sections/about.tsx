import Backdrop from "@/components/backdrop";
import Headline from "@/components/headline";
import { about } from "@/data/portfolio";

export default function About() {
  return (
    <section id="about" className="relative isolate py-18 md:py-24">
      <Backdrop side="left" tone="sky" ring />
      <div className="page-container md:text-center">
        <h2 className="headline mx-auto max-w-[60rem] text-[clamp(2.5rem,7vw,5rem)] text-balance">
          <Headline text={about.headline} highlightClass="text-brand" />
        </h2>
        <p className="mx-auto mt-7 max-w-[42rem] text-muted-foreground md:text-lg">
          {about.text}
        </p>

        {/* Rows on phones, three columns from tablet up */}
        <dl className="mt-9 md:mt-14 md:grid md:grid-cols-3 md:divide-x md:border-y md:py-7">
          {about.details.map(({ label, value }) => (
            <div
              key={label}
              className="flex items-baseline justify-between gap-4 border-t py-3.5 md:block md:border-t-0 md:px-4 md:py-0"
            >
              <dt className="text-sm text-muted-foreground">{label}</dt>
              <dd className="text-right font-semibold md:mt-1 md:text-center md:text-lg">
                {value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
