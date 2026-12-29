import Headline, { type HeadlineText } from "@/components/headline";

export default function SectionHeading({ title }: { title: HeadlineText }) {
  return (
    <h2 className="headline mb-9 text-balance text-[clamp(2.3rem,5.4vw,3.9rem)] md:mb-12">
      <Headline text={title} />
    </h2>
  );
}
