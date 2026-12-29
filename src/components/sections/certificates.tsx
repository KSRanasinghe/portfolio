import Image from "next/image";
import SectionHeading from "@/components/section-heading";
import { certificates } from "@/data/portfolio";

const colors = ["text-accent-foreground", "text-mint-ink", "text-sky-ink"];

// Simple certificate drawing, shown until a real image is added
function CertificateDrawing() {
  return (
    <svg viewBox="0 0 320 200" aria-hidden className="size-full" fill="currentColor">
      <rect width="320" height="200" opacity=".12" />
      <rect x="18" y="16" width="284" height="168" rx="6" className="fill-card" stroke="currentColor" strokeWidth="2" />
      <rect x="100" y="40" width="120" height="8" rx="4" />
      <rect x="70" y="62" width="180" height="5" rx="2.5" opacity=".35" />
      <rect x="90" y="76" width="140" height="5" rx="2.5" opacity=".35" />
      <rect x="60" y="104" width="90" height="3" opacity=".5" />
      <rect x="60" y="140" width="70" height="3" opacity=".5" />
      <circle cx="240" cy="136" r="22" opacity=".85" />
      <circle cx="240" cy="136" r="14" fill="none" className="stroke-card" strokeWidth="2" />
    </svg>
  );
}

export default function Certificates() {
  return (
    <section id="certificates" className="py-18 md:py-24">
      <div className="page-container">
        <SectionHeading title={certificates.title} />

        <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {certificates.items.map((item, index) => (
            <li
              key={item.title}
              className="overflow-hidden rounded-2xl border bg-card shadow-soft"
            >
              <div
                className={`relative aspect-16/10 border-b ${colors[index % colors.length]}`}
              >
                {item.image ? (
                  <Image
                    src={item.image}
                    alt={`${item.title} certificate`}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                    className="object-cover object-top"
                  />
                ) : (
                  <CertificateDrawing />
                )}
              </div>
              <div className="p-5">
                <h3 className="text-lg leading-snug font-bold">{item.title}</h3>
                <p className="mt-1.5 text-[0.95rem] text-muted-foreground">
                  {[item.issuer, item.year].filter(Boolean).join(" · ")}
                </p>
                {item.href && (
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`View certificate: ${item.title}`}
                    className="mt-4 inline-block py-1 text-sm font-semibold text-accent-foreground"
                  >
                    <span className="link-line">View certificate</span>
                  </a>
                )}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
