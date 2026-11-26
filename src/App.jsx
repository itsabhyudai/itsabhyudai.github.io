import { useSyncExternalStore } from "react";
import { WindowManagerProvider } from "./os/WindowManager";
import Desktop from "./os/Desktop";
import Phone from "./os/ios/Phone";

const QUERY = "(max-width: 767px)";
const subscribe = (cb) => {
  const mq = window.matchMedia(QUERY);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
};
const isMobile = () => window.matchMedia(QUERY).matches;

// Wide screens get the macOS desktop, phones get the iPhone home screen.
// Both are URL-driven (HashRouter in main.jsx), e.g. #/notes/projects.
export default function App() {
  const mobile = useSyncExternalStore(subscribe, isMobile, () => false);
  return <WindowManagerProvider>{mobile ? <Phone /> : <Desktop />}</WindowManagerProvider>;
}
