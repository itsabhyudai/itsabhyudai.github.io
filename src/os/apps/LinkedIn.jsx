import { useState } from "react";
import { ArrowRight, ExternalLink, Search } from "lucide-react";
import { dateRange, li } from "../../data/linkedin";
import { profile } from "../../data/site";
import { LinkedinIcon } from "../../components/ui/BrandIcons";
import "./linkedin.css";

// A faithful, read-only copy of the real LinkedIn profile (src/data/linkedin.js).
// Every "Open on LinkedIn" style action links to the real profile.

const LOGO_COLORS = {
  Technosys: "#1f6feb",
  CDAC: "#e35d2b",
  CodroidHub: "#7c3aed",
  Amity: "#f5b301",
  DAV: "#c81e1e",
  "St. Xavier's": "#1e3a8a",
  SAP: "#0a6ed1",
  GitHub: "#24292f",
  "Indian Institute": "#8b1a1a",
  Hacktoberfest: "#9333ea",
  AIKYAM: "#0f766e",
  HackIt: "#db2777",
};

function Logo({ name }) {
  const key = Object.keys(LOGO_COLORS).find((k) => name.startsWith(k));
  const initials = name
    .replace(/[^A-Za-z ]/g, "")
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join("");
  return (
    <span className="lk-logo" style={{ background: LOGO_COLORS[key] || "#56687a" }} aria-hidden="true">
      {initials}
    </span>
  );
}

function SeeMore({ children, lines = 3 }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="lk-more">
      <div className={open ? "" : "lk-clamp"} style={{ WebkitLineClamp: lines }}>
        {children}
      </div>
      {!open && (
        <button className="lk-more-btn" onClick={() => setOpen(true)}>
          …see more
        </button>
      )}
    </div>
  );
}

function Section({ title, children, footer }) {
  return (
    <section className="lk-card lk-pad">
      <h2 className="lk-h2">{title}</h2>
      {children}
      {footer}
    </section>
  );
}

function SkillsLine({ text }) {
  return (
    <p className="lk-skillsline">
      <span className="lk-diamond" aria-hidden="true">◆</span> {text}
    </p>
  );
}

export default function LinkedIn() {
  const [allSkills, setAllSkills] = useState(false);
  const photo = li.photo || profile.avatar;
  const shownSkills = allSkills ? li.skills : li.skills.slice(0, 6);

  return (
    <div className="lk">
      <header className="lk-nav">
        <LinkedinIcon className="lk-nav-logo" />
        <span className="lk-nav-search">
          <Search size={14} /> Search
        </span>
        <a className="lk-nav-open" href={li.url} target="_blank" rel="noreferrer">
          Open on LinkedIn <ExternalLink size={12} />
        </a>
      </header>

      <div className="lk-scroll">
        {/* intro */}
        <section className="lk-card lk-intro">
          <div className="lk-banner" style={li.banner ? { backgroundImage: `url("${li.banner}")` } : undefined} />
          <div className="lk-intro-body">
            <img className="lk-photo" src={photo} alt={li.name} />
            <div className="lk-intro-grid">
              <div>
                <h1 className="lk-name">
                  {li.name} <span className="lk-pron">{li.pronouns}</span>
                </h1>
                <p className="lk-headline">{li.headline}</p>
                <p className="lk-meta">
                  {li.location} ·{" "}
                  <a href={`${li.url}/overlay/contact-info/`} target="_blank" rel="noreferrer">
                    Contact info
                  </a>
                </p>
                <p className="lk-conn">
                  <a href={li.url} target="_blank" rel="noreferrer">
                    {li.connections}
                  </a>{" "}
                  · <span>{li.followers}</span>
                </p>
              </div>
              <ul className="lk-orgs">
                <li>
                  <Logo name="Technosys" /> {li.currentCompany}
                </li>
                <li>
                  <Logo name="Amity" /> {li.school}
                </li>
              </ul>
            </div>
            <div className="lk-actions">
              <a className="lk-btn lk-btn--primary" href={li.url} target="_blank" rel="noreferrer">
                Connect
              </a>
              <a className="lk-btn" href={`mailto:${profile.email}`}>
                Message
              </a>
              <a className="lk-btn lk-btn--ghost" href={li.url} target="_blank" rel="noreferrer">
                More
              </a>
            </div>
          </div>
        </section>

        {/* about */}
        <Section title="About">
          <SeeMore lines={4}>
            {li.about.map((p) => (
              <p key={p} className="lk-p">
                {p}
              </p>
            ))}
          </SeeMore>
          <div className="lk-topskills">
            <span className="lk-diamond-lg" aria-hidden="true">◆</span>
            <div>
              <strong>Top skills</strong>
              <span>{li.topSkills.join(" • ")}</span>
            </div>
            <ArrowRight size={16} />
          </div>
        </Section>

        {/* activity */}
        <Section title="Activity">
          <p className="lk-follow">{li.followers}</p>
          <p className="lk-p lk-muted">
            {li.name.split(" ")[0]} hasn&rsquo;t posted lately. Recent posts and comments will show up here.
          </p>
        </Section>

        {/* experience */}
        <Section title="Experience">
          {li.experience.map((x) => (
            <article key={x.title + x.start} className="lk-item">
              <Logo name={x.company} />
              <div className="lk-item-body">
                <h3>{x.title}</h3>
                <p>
                  {x.company}
                  {x.type ? ` · ${x.type}` : ""}
                </p>
                <p className="lk-muted">{dateRange(x.start, x.end)}</p>
                <p className="lk-muted">{[x.location, x.mode].filter(Boolean).join(" · ")}</p>
                <SeeMore lines={3}>
                  {x.bullets ? (
                    x.bullets.map((b) => (
                      <p key={b} className="lk-p">
                        • {b}
                      </p>
                    ))
                  ) : (
                    <p className="lk-p">{x.text}</p>
                  )}
                </SeeMore>
                <SkillsLine text={x.skills} />
              </div>
            </article>
          ))}
        </Section>

        {/* education */}
        <Section title="Education">
          {li.education.map((e) => (
            <article key={e.school} className="lk-item">
              <Logo name={e.school} />
              <div className="lk-item-body">
                <h3>{e.school}</h3>
                <p>{e.degree}</p>
                <p className="lk-muted">{e.dates}</p>
                {e.text && <p className="lk-p">{e.text}</p>}
              </div>
            </article>
          ))}
        </Section>

        {/* certifications */}
        <Section title={`Licenses & certifications`}>
          {li.certifications.map((c) => (
            <article key={c.name} className="lk-item">
              <Logo name={c.issuer} />
              <div className="lk-item-body">
                <h3>{c.name}</h3>
                <p>{c.issuer}</p>
                <p className="lk-muted">Issued {c.issued}</p>
                {c.credentialId && <p className="lk-muted">Credential ID {c.credentialId}</p>}
                {c.url && (
                  <a className="lk-btn lk-btn--sm" href={c.url} target="_blank" rel="noreferrer">
                    Show credential <ExternalLink size={12} />
                  </a>
                )}
                <SkillsLine text={`Skills: ${c.skills}`} />
              </div>
            </article>
          ))}
        </Section>

        {/* projects */}
        <Section title="Projects">
          {li.projects.map((p) => (
            <article key={p.name} className="lk-item lk-item--plain">
              <div className="lk-item-body">
                <h3>{p.name}</h3>
                <SeeMore lines={3}>
                  <p className="lk-p">{p.text}</p>
                </SeeMore>
                <a className="lk-btn lk-btn--sm" href={p.url} target="_blank" rel="noreferrer">
                  Show project <ExternalLink size={12} />
                </a>
                <SkillsLine text={p.skills} />
              </div>
            </article>
          ))}
        </Section>

        {/* volunteering */}
        <Section title="Volunteering">
          {li.volunteering.map((v) => (
            <article key={v.org} className="lk-item">
              <Logo name={v.org} />
              <div className="lk-item-body">
                <h3>{v.role}</h3>
                <p>{v.org}</p>
                {v.dates && <p className="lk-muted">{v.dates}</p>}
                {v.cause && <p className="lk-muted">{v.cause}</p>}
                <SeeMore lines={3}>
                  <p className="lk-p">{v.text}</p>
                </SeeMore>
              </div>
            </article>
          ))}
        </Section>

        {/* skills */}
        <Section
          title="Skills"
          footer={
            <button className="lk-showall" onClick={() => setAllSkills((v) => !v)}>
              {allSkills ? "Show fewer skills" : `Show all ${li.skills.length} skills`} <ArrowRight size={14} />
            </button>
          }
        >
          <ul className="lk-skills">
            {shownSkills.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </Section>

        {/* languages */}
        <Section title="Languages">
          {li.languages.map((l) => (
            <div key={l.name} className="lk-lang">
              <h3>{l.name}</h3>
              <p className="lk-muted">{l.level}</p>
            </div>
          ))}
        </Section>

        {/* interests */}
        <Section title="Interests">
          <div className="lk-tabs">
            <span className="is-on">Companies</span>
            <span>Newsletters</span>
            <span>Schools</span>
          </div>
          <div className="lk-interests">
            {li.interests.map((c) => (
              <div key={c} className="lk-interest">
                <Logo name={c} />
                <span>{c}</span>
              </div>
            ))}
          </div>
        </Section>

        <a className="lk-footer-link" href={li.url} target="_blank" rel="noreferrer">
          View the full profile on LinkedIn <ExternalLink size={12} />
        </a>
      </div>
    </div>
  );
}
