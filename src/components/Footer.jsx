import { Mail } from "lucide-react";
import { Link } from "react-router-dom";
import { GithubIcon, LinkedinIcon } from "./ui/BrandIcons";
import { footerLinks, profile } from "../data/site";

const CONNECT = [
  { name: "GitHub", href: profile.github, Icon: GithubIcon },
  { name: "LinkedIn", href: profile.linkedin, Icon: LinkedinIcon },
  { name: "Email", href: `mailto:${profile.email}`, Icon: Mail },
];

export default function Footer() {
  return (
    <footer className="site-footer-new">
      <div className="footer-content">
        <div className="footer-identity">
          <Link to="/" className="footer-avatar" aria-label={`${profile.name} — home`}>
            <img src={profile.avatar} alt="" />
          </Link>
          <div className="footer-info">
            <span className="footer-name">{profile.name}</span>
            <p className="footer-role">
              {profile.role} at {profile.company}
            </p>
            <p className="footer-copyright">
              © {new Date().getFullYear()} ·{" "}
              <a href={profile.github} target="_blank" rel="noreferrer">
                Source
                <span className="sr-only"> (opens in new tab)</span>
              </a>
            </p>
          </div>
        </div>

        <div className="footer-right">
          <nav className="footer-links" aria-label="Footer">
            <span className="footer-links-label">Explore</span>
            <div className="footer-links-grid">
              {footerLinks.map((link) => (
                <Link key={link.to} to={link.to}>
                  {link.name}
                </Link>
              ))}
            </div>
          </nav>

          <div className="footer-social">
            <span className="footer-social-label">Connect</span>
            <ul className="icons">
              {CONNECT.map(({ name, href, Icon }) => (
                <li key={name}>
                  <a
                    href={href}
                    target={href.startsWith("http") ? "_blank" : undefined}
                    rel="noreferrer"
                    aria-label={name}
                  >
                    <Icon className="size-4" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
