import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { site } from "../siteConfig";
import "./Header.css";

interface NavItem {
  label: string;
  to: string;
}

interface Column {
  heading: string;
  items: NavItem[];
}

const columns: Column[] = [
  {
    heading: "About",
    items: [
      { label: "The School", to: "/about" },
      { label: "Our Values", to: "/about#values" },
      { label: "Why Choose Us", to: "/about#why-us" },
    ],
  },
  {
    heading: "Academics",
    items: [
      { label: "Pre-Primary", to: "/academics#pre-primary" },
      { label: "Lower Primary", to: "/academics#lower-primary" },
      { label: "Upper Primary", to: "/academics#upper-primary" },
      { label: "Junior High", to: "/academics#junior-high" },
    ],
  },
  {
    heading: "Connect",
    items: [
      { label: "Student Life", to: "/student-life" },
      { label: "Inquiry", to: "/inquiry" },
    ],
  },
];

const otherLinks: NavItem[] = [
  { label: "Home", to: "/" },
  { label: "Admission FAQs", to: "/academics#faq" },
  { label: "Contact", to: "/inquiry#contact" },
];

const topLinks: NavItem[] = [
  { label: "About", to: "/about" },
  { label: "Student Life", to: "/student-life" },
  { label: "Inquire", to: "/inquiry" },
];

const socials = [
  { label: "Facebook", short: "f" },
  { label: "Instagram", short: "IG" },
  { label: "YouTube", short: "YT" },
  { label: "X", short: "X" },
];

function ChevronIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="8 3 17 12 8 21" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round">
      <line x1="4" y1="4" x2="20" y2="20" />
      <line x1="20" y1="4" x2="4" y2="20" />
    </svg>
  );
}

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const close = () => setOpen(false);

  return (
    <>
                  <header className={`header ${scrolled ? "header--solid" : ""}`}>
        <Link to="/" className="logo">
          {site.name}
        </Link>
        <div className="header__right">
          <button className="menu-btn" onClick={() => setOpen(true)} aria-expanded={open}>
            MENU
          </button>
        </div>
      </header>

      

      <div className={`overlay ${open ? "overlay--open" : ""}`} aria-hidden={!open}>
        <div className="overlay__top">
          <Link to="/" className="logo" onClick={close}>
            {site.name}
          </Link>
          <div className="overlay__topRight">
            <nav className="toplinks">
              {topLinks.map((l) => (
                <Link key={l.label} to={l.to} onClick={close}>
                  {l.label}
                </Link>
              ))}
            </nav>
            <button className="icon-btn" aria-label="Close menu" onClick={close}>
              <CloseIcon />
            </button>
          </div>
        </div>

        <div className="overlay__body">
          <div className="overlay__cols">
            {columns.map((col) => (
              <div key={col.heading} className="col">
                <h3 className="col__heading">{col.heading}</h3>
                <ul>
                  {col.items.map((item) => (
                    <li key={item.label}>
                      <Link to={item.to} onClick={close}>
                        <span>{item.label}</span>
                        <ChevronIcon />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            <div className="col col--other">
              <h3 className="col__heading">Other</h3>
              <ul>
                {otherLinks.map((item) => (
                  <li key={item.label}>
                    <Link to={item.to} onClick={close}>
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="overlay__image" />
        </div>

        <footer className="overlay__footer">
          <p>
            {site.phone} | <strong>{site.name}</strong> - {site.address}
          </p>
          <div className="socials">
            {socials.map((s) => (
              <a key={s.label} href="#" aria-label={s.label}>
                {s.short}
              </a>
            ))}
          </div>
        </footer>
      </div>
    </>
  );
}