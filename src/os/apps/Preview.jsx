import { Download, ExternalLink } from "lucide-react";
import { profile } from "../../data/site";

export default function Preview() {
  return (
    <div className="preview">
      <div className="preview-bar">
        <a className="btn btn-ghost" href={profile.resume} download>
          <Download size={14} aria-hidden="true" /> Download
        </a>
        <a className="btn btn-ghost" href={profile.resume} target="_blank" rel="noreferrer">
          <ExternalLink size={14} aria-hidden="true" /> Open in new tab
        </a>
      </div>
      <iframe className="preview-frame" src={profile.resume} title="Resume PDF">
        <a href={profile.resume}>Download the resume</a>
      </iframe>
    </div>
  );
}
