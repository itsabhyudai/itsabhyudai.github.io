import { profile } from "../data/site";
import DecodeText from "../components/fx/DecodeText";

const ROWS = [
  { label: "Email", value: profile.email, href: `mailto:${profile.email}` },
  { label: "Phone", value: profile.phone, href: `tel:${profile.phoneHref}` },
  { label: "GitHub", value: "github.com/itsabhyudai", href: profile.github },
  { label: "LinkedIn", value: "in/itsabhyudai", href: profile.linkedin },
  { label: "Résumé", value: "Download PDF", href: profile.resume },
];

export default function Contact() {
  return (
    <main className="page-main">
      <header className="page-header">
        <h1 className="page-title">
          <DecodeText text="Contact" perChar={55} />
        </h1>
        <p className="page-lede">
          I'm open to AI/ML engineering roles and interesting collaborations —
          based in {profile.location}, and open to relocation. Email is the
          fastest way to reach me.
        </p>
      </header>

      <div className="contact-list">
        {ROWS.map((row) => (
          <a
            key={row.label}
            className="contact-row"
            href={row.href}
            target={row.href.startsWith("http") ? "_blank" : undefined}
            rel="noreferrer"
          >
            <span className="label">{row.label}</span>
            <span className="value">{row.value}</span>
          </a>
        ))}
      </div>
    </main>
  );
}
