import { useState } from "react";
import { Send } from "lucide-react";
import { profile } from "../../data/site";
import { GithubIcon, LinkedinIcon } from "../../components/ui/BrandIcons";

// Builds a mailto: link — nothing is sent from the site itself.
export default function MailApp() {
  const [subject, setSubject] = useState("");
  const [body, setBody] = useState("");

  const send = (e) => {
    e.preventDefault();
    const href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.location.href = href;
  };

  return (
    <form className="mail" onSubmit={send}>
      <div className="mail-row">
        <span className="mail-label">To:</span>
        <span className="mail-chip">{profile.name}</span>
        <span className="mail-addr">{profile.email}</span>
      </div>
      <label className="mail-row">
        <span className="mail-label">Subject:</span>
        <input value={subject} onChange={(e) => setSubject(e.target.value)} placeholder="Let's talk about…" />
      </label>
      <textarea
        className="mail-body"
        value={body}
        onChange={(e) => setBody(e.target.value)}
        placeholder="Write your message…"
        aria-label="Message"
      />
      <div className="mail-foot">
        <div className="mail-socials">
          <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
            <LinkedinIcon className="mail-social" />
          </a>
          <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub">
            <GithubIcon className="mail-social" />
          </a>
        </div>
        <button className="btn" type="submit">
          <Send size={14} aria-hidden="true" /> Send
        </button>
      </div>
      <p className="mail-note">Send opens your email app with the message ready to go.</p>
    </form>
  );
}
