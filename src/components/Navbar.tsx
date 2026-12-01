import React, { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { BookButton } from "./zx";

const sections = [
  { name: "See the Numbers", id: "stats" },
  { name: "How It Works", id: "how-it-works" },
  { name: "Learn More", id: "cta" },
];

const scrollToSection = (id: string) =>
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });

export const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { pathname, hash } = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  // Arriving from another page (or a shared /#section link): scroll once the sections exist.
  useEffect(() => {
    if (!hash) return;
    const timer = window.setTimeout(() => scrollToSection(hash.slice(1)), 150);
    return () => window.clearTimeout(timer);
  }, [pathname, hash]);

  const goTo = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    setOpen(false);
    if (pathname !== "/") navigate(`/#${id}`);
    else scrollToSection(id);
  };

  return (
    <header className={`zx nav${scrolled ? " scrolled" : ""}${open ? " open" : ""}`}>
      <div className="nav-inner">
        <Link className="brand" to="/" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
          <span className="brand-mark">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <defs>
                <linearGradient id="zg" x1="6" y1="6" x2="18" y2="18" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#a5b4fc" />
                  <stop offset=".5" stopColor="#6366f1" />
                  <stop offset="1" stopColor="#3b82f6" />
                </linearGradient>
              </defs>
              <path d="M7 7H17L7 17H17" stroke="url(#zg)" strokeWidth="2.6" fill="none" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
          <span className="brand-name">ZERPTIX</span>
        </Link>

        <nav className="nav-links" id="nav-links">
          {sections.map((s) => (
            <a key={s.id} href={`/#${s.id}`} onClick={(e) => goTo(e, s.id)}>
              {s.name}
            </a>
          ))}
          <Link to="/contact" aria-current={pathname === "/contact" ? "page" : undefined}>
            Contact
          </Link>
        </nav>

        <div className="nav-actions">
          <BookButton size="sm">Book a Demo</BookButton>
          <button
            type="button"
            className="nav-toggle"
            aria-label="Menu"
            aria-expanded={open}
            aria-controls="nav-links"
            onClick={() => setOpen(!open)}
          >
            <span />
            <span />
          </button>
        </div>
      </div>
    </header>
  );
};
