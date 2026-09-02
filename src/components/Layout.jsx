import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Header from "./Header";
import Footer from "./Footer";
import Intro from "./fx/Intro";
import SmoothScroll from "../lib/SmoothScroll";
import { useLenisRef } from "../lib/lenisContext";

function ScrollReset() {
  const { pathname } = useLocation();
  const lenisRef = useLenisRef();

  useEffect(() => {
    const lenis = lenisRef?.current;
    if (lenis) lenis.scrollTo(0, { immediate: true });
    else window.scrollTo(0, 0);
  }, [pathname, lenisRef]);

  return null;
}

export default function Layout() {
  return (
    <SmoothScroll>
      <Intro />
      <ScrollReset />
      <div className="site-shell">
        <Header />
        <Outlet />
        <Footer />
      </div>
    </SmoothScroll>
  );
}
