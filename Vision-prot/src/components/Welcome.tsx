import { Link } from "react-router-dom";
import Reveal from "./Reveal";
import Badge from "./Badge";
import { site } from "../siteConfig";
import "./Welcome.css";

function Arrow() {
  return (
    <svg width="10" height="12" viewBox="0 0 10 12" fill="currentColor">
      <polygon points="0,0 10,6 0,12" />
    </svg>
  );
}

function CrossIcon() {
  return (
    <svg viewBox="0 0 64 64" fill="currentColor" aria-hidden="true">
      <path d="M26 4h12v18h18v12H38v26H26V34H8V22h18z" />
    </svg>
  );
}

// Edit these to match your school's real facts
const badges = [
  { top: "LEVELS", bottom: "OFFERED", value: "4" },
  { top: "CORE", bottom: "VALUES", value: "3" },
  { top: "GRADES", bottom: "OFFERED", value: "PP1–9" },
  { top: "CHRISTIAN", bottom: "EDUCATION", value: "cross" },
];

export default function Welcome() {
  return (
    <section id="welcome" className="welcome">
      {/* Dark welcome band */}
      <div className="features">
        <div className="features__inner">
          <Reveal variant="up" className="features__intro">
            <span className="eyebrow">You are welcome to</span>
            <h2>{site.name}</h2>
            <p className="features__tag">{site.tagline}</p>
            <Link to="/about" className="btn btn--white">
              Find out more <Arrow />
            </Link>
          </Reveal>
        </div>
      </div>

      {/* Welcome text, buttons and badges */}
      <div className="welcome-intro">
        <Reveal variant="up">
          <span className="eyebrow2">Welcome</span>
          <p>
            At <strong>{site.name}</strong>, you’ll find a serene environment
            where <strong>Christian values</strong> and{" "}
            <strong>good instruction</strong> come together. Our teachers
            treasure each child as the individual he or she was created to be.
          </p>
          <p>
            From Pre-Primary to Junior High, our programs help every learner
            grow in knowledge, character and faith, and strive for{" "}
            <strong>academic excellence</strong> now and in the future.
          </p>
          <div className="pillbtns">
            <Link to="/about#values" className="pillbtn">Christian values</Link>
            <Link to="/about#values" className="pillbtn">Serene environment</Link>
            <Link to="/academics" className="pillbtn">Good instruction</Link>
          </div>
        </Reveal>

        <div className="badges">
          {badges.map((b, i) => (
            <Reveal key={b.top} variant="float" delay={i * 150}>
              <Badge top={b.top} bottom={b.bottom}>
                {b.value === "cross" ? <CrossIcon /> : b.value}
              </Badge>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Photo, blue block, values */}
      <div className="values-row">
        <Reveal variant="left">
          <img className="values-row__photo" src="/photos/1.jpg" alt="Pupils" />
        </Reveal>

        <Reveal variant="float" delay={150}>
          <div className="values-row__block">
            <img src="/photos/2.jpg" alt="Pupil" />
          </div>
        </Reveal>

        <Reveal variant="right" delay={250} className="values-row__text">
          <h3>The values of</h3>
          <h2>{site.short}</h2>
          <ul className="values">
            <li><span className="dot dot--blue" /> Christian Values</li>
            <li><span className="dot dot--black" /> Serene Environment</li>
            <li><span className="dot dot--sky" /> Good Instruction</li>
          </ul>
          <Link to="/about" className="btn btn--blue">
            Find out more <Arrow />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}