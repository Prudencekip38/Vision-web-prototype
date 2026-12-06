import { useEffect, useState } from "react";
import "./Header.css";

interface NavItem {
  label: string;
  href: string;
}

interface Column {
  heading: string;
  items: NavItem[];
}

const columns: Column[] = [
  {
    heading: "We Believe",
    items: [
      { label: "About Us", href: "#about" },
      { label: "Admission", href: "#admission" },
      { label: "Community", href: "#community" },
      { label: "Support Us", href: "#support" },
    ],
  },
  {
    heading: "Divisions",
    items: [
      { label: "Primary", href: "#primary" },
      { label: "Lower", href: "#lower" },
      { label: "Middle", href: "#middle" },
      { label: "Upper", href: "#upper" },
    ],
  },
  {
    heading: "Activities",
    items: [
      { label: "Athletics", href: "#athletics" },
      { label: "Academics", href: "#academics" },
      { label: "Arts", href: "#arts" },
    ],
  },
];

const otherLinks: NavItem[] = [
  { label: "Alumni", href: "#alumni" },
  { label: "Calendar", href: "#calendar" },
  { label: "Careers", href: "#careers" },
  { label: "Latest News", href: "#news" },
  { label: "Map and Directions", href: "#map" },
];

const topLinks: NavItem[] = [
  { label: "Inquire", href: "#inquire" },
  { label: "Visit", href: "#visit" },
  { label: "Summer", href: "#summer" },
  { label: "Portal", href: "#portal" },
];

const socials = [
  { label: "YouTube", short: "YT", href: "#" },
  { label: "LinkedIn", short: "in", href: "#" },
  { label: "Facebook", short: "f", href: "#" },
  { label: "X", short: "X", href: "#" },
  { label: "Instagram", short: "IG", href: "#" },
];

function SearchIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <circle cx="11" cy="11" r="7" />
      <line x1="16.5" y1="16.5" x2="22" y2="22" />
    </svg>
  );
}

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

  // Close on Escape key
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      {/* Top bar over the video */}
      <header className="header">
        <a href="/" className="logo">
          Logo
        </a>
        <div className="header__right">
          <button className="icon-btn" aria-label="Search">
            <SearchIcon />
          </button>
          <button
            className="menu-btn"
            onClick={() => setOpen(true)}
            aria-expanded={open}
          >
            MENU
          </button>
        </div>
      </header>

      {/* Full-screen menu */}
      <div className={`overlay ${open ? "overlay--open" : ""}`} aria-hidden={!open}>
        <div className="overlay__top">
          <a href="/" className="logo">
            Your Logo
          </a>
          <div className="overlay__topRight">
            <nav className="toplinks">
              {topLinks.map((l) => (
                <a key={l.label} href={l.href}>
                  {l.label}
                </a>
              ))}
            </nav>
            <button className="icon-btn" aria-label="Search">
              <SearchIcon />
            </button>
            <button
              className="icon-btn"
              aria-label="Close menu"
              onClick={() => setOpen(false)}
            >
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
                      <a href={item.href} onClick={() => setOpen(false)}>
                        <span>{item.label}</span>
                        <ChevronIcon />
                      </a>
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
                    <a href={item.href} onClick={() => setOpen(false)}>
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="overlay__image" />
        </div>

        <footer className="overlay__footer">
          <p>
            (000) 000-0000 | <strong>Main Campus</strong> - Your address here
          </p>
          <div className="socials">
            {socials.map((s) => (
              <a key={s.label} href={s.href} aria-label={s.label}>
                {s.short}
              </a>
            ))}
          </div>
        </footer>
      </div>
    </>
  );
}