export type HeadlineText = {
  start: string;
  // The bold part
  highlight: string;
  end?: string;
};

// Thin text with one bold part, which grows from thin to bold on scroll
export default function Headline({
  text: { start, highlight, end },
  highlightClass = "",
}: {
  text: HeadlineText;
  highlightClass?: string;
}) {
  return (
    <>
      {start}{" "}
      <span data-text={highlight} className={`grow-bold ${highlightClass}`}>
        {highlight}
      </span>
      {end}
    </>
  );
}
