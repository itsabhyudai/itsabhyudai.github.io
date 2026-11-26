import { useSyncExternalStore } from "react";
import { WindowManagerProvider } from "./os/WindowManager";
import Desktop from "./os/Desktop";
import MobileNotes from "./os/MobileNotes";

const QUERY = "(max-width: 767px)";
const subscribe = (cb) => {
  const mq = window.matchMedia(QUERY);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
};
const isMobile = () => window.matchMedia(QUERY).matches;

// Routing is URL-driven inside Desktop / MobileNotes (HashRouter in main.jsx),
// e.g. #/notes/projects, #/terminal, #/finder, #/preview, #/mail.
export default function App() {
  const mobile = useSyncExternalStore(subscribe, isMobile, () => false);

  if (mobile) return <MobileNotes />;
  return (
    <WindowManagerProvider>
      <Desktop />
    </WindowManagerProvider>
  );
}
