import { Link } from "react-router-dom";
import { site } from "../siteConfig";

const socials = [
  { label: "Facebook", short: "f" },
  { label: "Instagram", short: "IG" },
  { label: "YouTube", short: "YT" },
  { label: "X", short: "X" },
];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__accent" />

      <div className="footer__main">
        <div className="footer__brand">
          <Link to="/" className="footer__logo">
            {site.name}
          </Link>
          <p>{site.tagline}</p>
          {/* Optional cut-out photo: put footer-student.png in /public */}
          <img
            className="footer__cutout"
            src="/footer-student.png"
            alt=""
            onError={(e) => (e.currentTarget.style.display = "none")}
          />
        </div>

        <div className="footer__cols">
          <div>
            <h4>Explore</h4>
            <ul>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/about">About the School</Link></li>
              <li><Link to="/student-life">Student Life</Link></li>
              <li><Link to="/inquiry">Inquiry</Link></li>
            </ul>
          </div>

          <div>
            <h4>Academics</h4>
            <ul>
              <li><Link to="/academics#pre-primary">Pre-Primary</Link></li>
              <li><Link to="/academics#lower-primary">Lower Primary</Link></li>
              <li><Link to="/academics#upper-primary">Upper Primary</Link></li>
              <li><Link to="/academics#junior-high">Junior High</Link></li>
            </ul>
          </div>

          <div>
            <h4>Contact</h4>
            <ul>
              <li><a href={`tel:${site.phone.replace(/\s/g, "")}`}>{site.phone}</a></li>
              <li><a href={`mailto:${site.email}`}>{site.email}</a></li>
              <li><span className="footer__plain">{site.address}</span></li>
            </ul>
          </div>
        </div>
      </div>

      <div className="footer__bar">
        <p>
          © {new Date().getFullYear()} {site.name}. All rights reserved.
        </p>
        <div className="footer__social">
          {socials.map((s) => (
            <a key={s.label} href="#" aria-label={s.label}>
              {s.short}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}