import ContactForm from "@/components/contact-form";
import Headline from "@/components/headline";
import { contact, links } from "@/data/portfolio";

const place = encodeURIComponent(contact.mapPlace);

const details = [
  {
    label: "Email",
    value: contact.email,
    href: `mailto:${contact.email}`,
  },
  {
    label: "Location",
    value: contact.location,
    href: `https://www.google.com/maps/search/?api=1&query=${place}`,
  },
  { label: "GitHub", value: "KSRanasinghe", href: links.github },
  { label: "LinkedIn", value: "keshara-ranasinghe", href: links.linkedin },
];

export default function Contact() {
  return (
    <section
      id="contact"
      className="relative overflow-clip bg-muted pt-32 pb-16 md:pb-20"
    >
      {/* The map is taller than the section, so its pin sits in the open space
          above the cards. It is only decoration: the Location link opens it. */}
      <iframe
        src={`https://www.google.com/maps?q=${place}&z=15&output=embed`}
        title={`Map of ${contact.mapPlace}`}
        loading="lazy"
        tabIndex={-1}
        aria-hidden
        className="contact-map pointer-events-none absolute inset-x-0 bottom-0 w-full border-0"
      />
      <div aria-hidden className="contact-shade absolute inset-0" />

      <div className="page-container relative grid gap-4 lg:grid-cols-2 lg:gap-5">
        <div className="rounded-2xl border bg-card p-5 shadow-soft md:p-6">
          <h2 className="headline text-[clamp(2.1rem,3.6vw,2.9rem)]">
            <Headline text={contact.title} />
          </h2>
          <p className="mt-3 text-muted-foreground">{contact.text}</p>

          <dl className="mt-6">
            {details.map((item) => (
              <div key={item.label} className="border-t py-3 last:pb-0">
                <dt className="text-xs font-semibold tracking-[0.08em] text-muted-foreground uppercase">
                  {item.label}
                </dt>
                <dd className="mt-0.5 font-semibold break-words">
                  <a
                    href={item.href}
                    {...(item.href.startsWith("http") && {
                      target: "_blank",
                      rel: "noopener noreferrer",
                    })}
                    className="link-line hover:text-accent-foreground"
                  >
                    {item.value}
                  </a>
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <ContactForm />
      </div>
    </section>
  );
}
