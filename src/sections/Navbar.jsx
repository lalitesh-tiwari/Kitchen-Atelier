import { useState, useEffect } from "react";
import { COMPANY, NAV_LINKS } from "../data/content";
import Button from "../components/Button";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  // Detect scroll to toggle navbar appearance
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  const navClass = [
    "navbar",
    scrolled ? "navbar--scrolled" : "navbar--transparent",
  ].join(" ");

  return (
    <nav className={navClass} aria-label="Main navigation">
      <div className="container">
        {/* Logo */}
        <a
          href="#hero"
          className="navbar__logo"
          onClick={closeMenu}
          aria-label={COMPANY.name}
        >
          <img
            src="/logo.png"
            alt={COMPANY.name}
            className="navbar__logo-img"
          />
        </a>

        {/* Desktop Nav */}
        <div
          className={`navbar__nav${menuOpen ? " is-open" : ""}`}
          role="dialog"
          aria-modal="true"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="navbar__link"
              onClick={closeMenu}
            >
              {link.label}
            </a>
          ))}
          <Button
            label="Get a Quote"
            href="#contact"
            variant={scrolled ? "accent" : "outline-light"}
            className="navbar__cta"
            onClick={closeMenu}
          />
        </div>

        {/* Hamburger */}
        <button
          className={`navbar__hamburger${menuOpen ? " is-open" : ""}`}
          onClick={() => setMenuOpen((o) => !o)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
        >
          <span />
          <span />
          <span />
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
