import { useEffect, useState } from "react";
import { Menu, Moon, Sun, X } from "lucide-react";
import { NavLink } from "react-router-dom";
import { footerLinks, navLinks, profile } from "../data/site";

function getInitialTheme() {
  const stored = window.localStorage.getItem("theme");
  if (stored === "light" || stored === "dark") return stored;
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

export default function Header() {
  const [theme, setTheme] = useState(getInitialTheme);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    window.localStorage.setItem("theme", theme);
  }, [theme]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const initials = profile.name
    .split(" ")
    .map((part) => part[0])
    .join("");

  return (
    <>
      <header className="site-header">
        <NavLink to="/" className="site-logo" aria-label={`${profile.name} — home`}>
          <span className="logo-text">{initials}</span>
        </NavLink>

        <nav className="nav-links" aria-label="Primary">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}
            >
              {link.name}
            </NavLink>
          ))}
        </nav>

        <div className="nav-actions">
          <button
            type="button"
            className="theme-toggle"
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
          >
            {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          <button
            type="button"
            className="hamburger-button"
            onClick={() => setOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={open}
          >
            <Menu size={20} />
          </button>
        </div>
      </header>

      {open ? (
        <div className="slide-menu" role="dialog" aria-modal="true" aria-label="Navigation menu">
          <button
            type="button"
            className="slide-menu-close"
            onClick={() => setOpen(false)}
            aria-label="Close navigation menu"
          >
            <X size={22} />
          </button>

          {footerLinks.map((link, index) => (
            <NavLink
              key={link.to}
              to={link.to}
              onClick={() => setOpen(false)}
              className={({ isActive }) => (isActive ? "active" : undefined)}
            >
              <span className="idx">{String(index + 1).padStart(2, "0")}</span>
              {link.name}
            </NavLink>
          ))}
        </div>
      ) : null}
    </>
  );
}
