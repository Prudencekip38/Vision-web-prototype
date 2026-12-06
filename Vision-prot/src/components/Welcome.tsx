import "./Welcome.css";

const cards = [
  { title: "Community", text: "Our Community Activities.", icon: "community" },
  { title: "Academics", text: "Our Academic Programs.", icon: "academics" },
  { title: "Student Life", text: "Student Life Around the School", icon: "life" },
  { title: "Activities", text: "Co-Curricula Activities", icon: "activities" },
] as const;

function Icon({ name }: { name: (typeof cards)[number]["icon"] }) {
  const common = { width: 56, height: 56, viewBox: "0 0 64 64", fill: "currentColor" };
  switch (name) {
    case "community":
      return (
        <svg {...common}>
          <circle cx="24" cy="20" r="9" />
          <circle cx="44" cy="24" r="8" />
          <path d="M6 52c0-10 8-17 18-17s18 7 18 17z" />
          <path d="M40 38c10 0 18 6 18 14H46c0-5-2-10-6-14z" />
        </svg>
      );
    case "academics":
      return (
        <svg {...common}>
          <polygon points="32,10 62,24 32,38 2,24" />
          <path d="M14 32v12c0 5 8 9 18 9s18-4 18-9V32l-18 9z" />
        </svg>
      );
    case "life":
      return (
        <svg {...common}>
          <rect x="8" y="12" width="48" height="44" rx="6" />
          <rect x="18" y="4" width="6" height="14" rx="3" />
          <rect x="40" y="4" width="6" height="14" rx="3" />
          <g fill="#0a1628">
            <rect x="16" y="26" width="8" height="7" />
            <rect x="28" y="26" width="8" height="7" />
            <rect x="40" y="26" width="8" height="7" />
            <rect x="16" y="38" width="8" height="7" />
            <rect x="28" y="38" width="8" height="7" />
            <rect x="40" y="38" width="8" height="7" />
          </g>
        </svg>
      );
    case "activities":
      return (
        <svg {...common}>
          <circle cx="32" cy="32" r="26" />
          <g fill="none" stroke="#0a1628" strokeWidth="3">
            <path d="M6 32h52" />
            <path d="M32 6c12 8 12 44 0 52" />
            <path d="M32 6C20 14 20 50 32 58" />
          </g>
        </svg>
      );
  }
}

function Arrow() {
  return (
    <svg width="10" height="12" viewBox="0 0 10 12" fill="currentColor">
      <polygon points="0,0 10,6 0,12" />
    </svg>
  );
}

export default function Welcome() {
  return (
    <section id="welcome" className="welcome">
      {/* Dark band with four cards + heading */}
      <div className="features">
        <div className="features__inner">
          <div className="features__cards">
            {cards.map((c) => (
              <a key={c.title} href={`#${c.title.toLowerCase()}`} className="card">
                <Icon name={c.icon} />
                <h3>{c.title}</h3>
                <p>{c.text}</p>
              </a>
            ))}
          </div>

          <div className="features__intro">
            <span className="eyebrow">You are welcome to</span>
            <h2>Your School Name</h2>
            <a href="#about" className="btn btn--white">
              Find out more <Arrow />
            </a>
          </div>
        </div>
      </div>

      {/* White area: welcome text + image */}
      <div className="about">
        <div className="about__text">
          <h2>Welcome</h2>
          <p>
            Welcome to our school, where we strive for academic excellence
            rooted in Christian principles.
          </p>
          <ul className="values">
            <li><span className="dot dot--blue" /> Christian Values</li>
            <li><span className="dot dot--black" /> Serene Environment</li>
            <li><span className="dot dot--sky" /> Good Instruction</li>
          </ul>
          <a href="#about" className="btn btn--blue">
            Find out more <Arrow />
          </a>
        </div>

        <img className="about__img" src="/photos/welcome.jpg" alt="School event" />
      </div>
    </section>
  );
}