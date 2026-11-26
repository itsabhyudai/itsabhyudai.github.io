import { bin, resolve } from "../data/fs";
import { useWM } from "../core/WindowManager";

function readFile(path) {
  if (path.startsWith("bin/")) return bin.children[path.slice(4)] || null;
  const { node } = resolve(path);
  return node && node.type === "file" ? node : null;
}

export default function TextEdit() {
  const { textFile } = useWM();
  const file = readFile(textFile);
  const name = textFile.split("/").pop();

  return (
    <div className="textedit">
      <div className="textedit-bar">{name}</div>
      <pre className="textedit-body">{file?.content ?? `The file “${name}” couldn’t be opened.`}</pre>
    </div>
  );
}
