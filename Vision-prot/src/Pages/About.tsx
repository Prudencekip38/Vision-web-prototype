import { Link } from "react-router-dom";
import PageHero from "../components/PageHero";
import Reveal from "../components/Reveal";
import CtaBand from "../components/CtaBand";
import { site } from "../siteConfig";

const features = [
  {
    title: "Small classes & caring teachers",
    icon: (
      <svg viewBox="0 0 64 64" fill="currentColor" aria-hidden="true">
        <path d="M32 58S5 41 5 22a14 14 0 0 1 27-5 14 14 0 0 1 27 5c0 19-27 36-27 36z" />
      </svg>
    ),
  },
  {
    title: "Christian values",
    icon: (
      <svg viewBox="0 0 64 64" fill="currentColor" aria-hidden="true">
        <path d="M26 4h12v18h18v12H38v26H26V34H8V22h18z" />
      </svg>
    ),
  },
  {
    title: "Serene environment",
    icon: (
      <svg viewBox="0 0 64 64" fill="currentColor" aria-hidden="true">
        <circle cx="32" cy="32" r="12" />
        <g stroke="currentColor" strokeWidth="5" strokeLinecap="round">
          <path d="M32 4v8M32 52v8M4 32h8M52 32h8M12 12l6 6M46 46l6 6M12 52l6-6M46 18l6-6" />
        </g>
      </svg>
    ),
  },
  {
    title: "Good instruction",
    icon: (
      <svg viewBox="0 0 64 64" fill="currentColor" aria-hidden="true">
        <path d="M4 10h22a8 8 0 0 1 6 3 8 8 0 0 1 6-3h22v44H38a8 8 0 0 0-6 3 8 8 0 0 0-6-3H4z" />
      </svg>
    ),
  },
];

const pillars = [
  {
    title: "Our mission",
    text: "To give every child a strong academic foundation in an environment rooted in Christian principles, where each learner is known, valued and challenged.",
  },
  {
    title: "Our vision",
    text: "To raise confident, capable and caring young people who serve their communities and reach their God-given potential.",
  },
  {
    title: "Our promise",
    text: "Small classes, dedicated teachers and a safe, serene environment where children can learn, play and grow.",
  },
];

export default function About() {
  return (
    <>
      <PageHero
        light="About"
        bold="Our School"
        image="/photos/1.jpg"
        text="A place where every child is known, valued and prepared to shine."
      />

      <section id="story" className="about-intro">
        <Reveal variant="zoom">
          <img
            className="about-intro__logo"
            src="/logo.png"
            alt=""
            onError={(e) => (e.currentTarget.style.display = "none")}
          />
        </Reveal>
        <Reveal delay={150}>
          <p>
            At <strong>{site.name}</strong>, you’ll find a serene environment
            where <strong>Christian values</strong> and{" "}
            <strong>good instruction</strong> come together. Our teachers
            treasure each child as the individual he or she was created to be,
            and our programs help every learner reach{" "}
            <strong>academic excellence</strong> now and in the future.
          </p>
        </Reveal>
      </section>

      <section id="values" className="feat">
        {features.map((f, i) => (
          <Reveal key={f.title} variant="up" delay={i * 130} className="feat__item">
            {f.icon}
            <h3>{f.title}</h3>
          </Reveal>
        ))}
      </section>

      <section id="why-us" className="choose">
        <div className="choose__left">
          <Reveal variant="left">
            <h2 className="choose__word">Choose</h2>
          </Reveal>
          <Reveal variant="left" delay={200} className="choose__btns">
            <Link to="/inquiry" className="cta">Schedule a visit</Link>
            <Link to="/inquiry" className="cta">Request information</Link>
            <Link to="/academics" className="cta">Explore academics</Link>
          </Reveal>
        </div>

        <Reveal variant="float" delay={150} className="choose__panelwrap">
          <div className="choose__panel">
            <h2 className="choose__name">{site.short}</h2>
            <img src="/photos/2.jpg" alt="Pupils" />
          </div>
        </Reveal>

        <Reveal variant="right" delay={250} className="choose__right">
          <p className="choose__lead">
            We educate minds and hearts, from Pre-Primary through Junior High.
          </p>
          <p>
            {site.name} offers an individualized approach to learning, small
            class sizes and dedicated teachers who are committed to helping
            pupils reach their full God-given potential.
          </p>
          <p>
            We invite you to schedule a visit and learn more about what makes
            our school a place where children love to learn. We can’t wait to
            meet you!
          </p>
        </Reveal>
      </section>

      <section className="pillars">
        <div className="pillars__grid">
          {pillars.map((p, i) => (
            <Reveal key={p.title} variant="float" delay={i * 150}>
              <div className="pillar">
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <CtaBand />
    </>
  );
}