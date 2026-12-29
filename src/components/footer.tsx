import { footer } from "@/data/portfolio";

export default function Footer() {
  return (
    <footer className="border-t bg-inverse py-6 text-center text-sm text-muted-foreground">
      <p className="page-container">{footer}</p>
    </footer>
  );
}
