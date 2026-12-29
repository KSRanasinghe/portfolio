import { cn } from "cn";

const tones = {
  coral: "[--tone:var(--hero-glow)]",
  sky: "[--tone:var(--sky)]",
  mint: "[--tone:var(--mint)]",
};

type Props = {
  side: "left" | "right";
  tone: keyof typeof tones;
  // Also shows the curved line
  ring?: boolean;
};

// Soft background that repeats the Hero's glow and dots on one side of a
// section. The section needs the classes "relative isolate".
export default function Backdrop({ side, tone, ring }: Props) {
  return (
    <div
      aria-hidden
      className={cn(
        "pointer-events-none absolute inset-0 -z-10 overflow-clip",
        tones[tone],
        side === "left" ? "[--side:0%]" : "[--side:100%]",
      )}
    >
      <div className="backdrop-glow absolute inset-0 max-md:opacity-60" />
      <div className="backdrop-dots absolute inset-0 max-md:opacity-60" />
      {ring && (
        <div
          className={cn(
            "blob drift absolute top-1/2 -mt-[13rem] h-[26rem] w-[22rem] border-2 border-brand/35 max-xl:hidden",
            side === "left" ? "-left-[14rem]" : "-right-[14rem]",
          )}
        />
      )}
    </div>
  );
}
