import { Rocket } from "lucide-react";

// Appears after the Hero (see .back-to-top in globals.css)
export default function BackToTop() {
  return (
    <a
      href="#home"
      aria-label="Back to top"
      className="back-to-top group fixed right-5 bottom-20 z-10 grid size-11 place-items-center rounded-full border bg-card text-accent-foreground shadow-lift transition-colors duration-300 hover:border-brand md:right-6 md:bottom-6"
    >
      <Rocket
        aria-hidden
        className="size-5 -rotate-45 transition-transform duration-300 ease-out motion-safe:group-hover:-translate-y-0.5"
      />
    </a>
  );
}
