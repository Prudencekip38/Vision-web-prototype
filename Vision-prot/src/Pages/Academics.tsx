import { useState } from "react";
import { Link } from "react-router-dom";
import PageHero from "../components/PageHero";
import Reveal from "../components/Reveal";
import CtaBand from "../components/CtaBand";

const levels = [
  {
    id: "pre-primary",
    group: "Early Years",
    grades: "PP1 – PP2",
    light: "Our",
    bold: "Pre-Primary",
    text: "Our youngest learners build the early language, number, social and physical skills they need to succeed, through play, songs, stories and hands-on activities.",
    points: ["Play-based learning", "Language and number foundations", "Creative arts and movement"],
    image: "/photos/3.jpg",
  },
  {
    id: "lower-primary",
    group: "Primary School",
    grades: "Grades 1 – 3",
    light: "Our Lower",
    bold: "Primary",
    text: "In Lower Primary, pupils grow in reading, writing and numeracy while discovering their talents in a caring, structured classroom.",
    points: ["Strong literacy and numeracy", "Environmental and creative activities", "Christian values every day"],
    image: "/photos/4.jpg",
  },
  {
    id: "upper-primary",
    group: "Primary School",
    grades: "Grades 4 – 6",
    light: "Our Upper",
    bold: "Primary",
    text: "Upper Primary pupils deepen their knowledge across subjects, learn to think critically and take on more responsibility for their learning.",
    points: ["Subject depth and critical thinking", "Projects, presentations and teamwork", "Leadership and character growth"],
    image: "/photos/5.jpg",
  },
  {
    id: "junior-high",
    group: "Junior High",
    grades: "Grades 7 – 9",
    light: "Our Junior",
    bold: "High",
    text: "Junior High prepares learners for the next stage of their education with focused teaching, guidance and room to explore their interests and strengths.",
    points: ["Pathway guidance and mentoring", "Practical and creative learning", "Preparation for senior school"],
    image: "/photos/6.jpg",
  },
];

const faqs = [
  {
    q: "Which curriculum do you follow?",
    a: "We follow Kenya’s Competency Based Curriculum (CBC) from Pre-Primary through Junior High, enriched with our Christian values and co-curricular activities.",
  },
  {
    q: "Which levels do you offer?",
    a: "Pre-Primary (PP1–PP2), Primary School (Lower Primary Grades 1–3 and Upper Primary Grades 4–6) and Junior High (Grades 7–9).",
  },
  {
    q: "How do I apply for admission?",
    a: "Send us an inquiry using the form on our Inquiry page. Our admissions office will reply with the next steps.",
  },
  {
    q: "Where can I find the fee structure?",
    a: "Send us an inquiry and we will share the current fee structure for your child’s level.",
  },
  {
    q: "Can I visit the school before enrolling?",
    a: "Yes. Mention it in your inquiry and we will arrange a visit at a time that suits you.",
  },
  {
    q: "What co-curricular activities do you offer?",
    a: "Pupils take part in co-curricular activities alongside their classwork. Visit our Student Life page to see them in action.",
  },
];

function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="faq">
      {faqs.map((f, i) => (
        <div key={f.q} className={`faq__item ${open === i ? "is-open" : ""}`}>
          <button
            className="faq__q"
            onClick={() => setOpen(open === i ? null : i)}
            aria-expanded={open === i}
          >
            <span>{f.q}</span>
            <span className="faq__plus" />
          </button>
          <div className="faq__a">
            <div>
              <p>{f.a}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default function Academics() {
  return (
    <>
      <PageHero
        light="Our"
        bold="Academics"
        image="/photos/3.jpg"
        text="From first steps in Pre-Primary to confident learners in Junior High."
      />

      <section className="about-intro">
        <Reveal>
          <p>
            Our curriculum is built in stages so every child gets the right
            support at the right time. <strong>Primary School</strong> is made
            up of <strong>Lower Primary</strong> and <strong>Upper Primary</strong>,
            and it sits between our <strong>Pre-Primary</strong> and{" "}
            <strong>Junior High</strong> levels.
          </p>
        </Reveal>
        <Reveal delay={150} className="chips">
          {levels.map((l) => (
            <Link key={l.id} to={`/academics#${l.id}`} className="chip">
              {l.bold === "Primary" ? l.light.replace("Our ", "") + " Primary" : l.bold === "High" ? "Junior High" : l.bold}
            </Link>
          ))}
        </Reveal>
      </section>

      {levels.map((l, i) => (
        <section
          key={l.id}
          id={l.id}
          className={`banner ${i % 2 ? "banner--flip" : ""}`}
          style={{
            backgroundImage: `url(${l.image}), linear-gradient(135deg, #0b0b0f, #194ee6)`,
          }}
        >
          <div className="banner__shade" />
          <Reveal variant={i % 2 ? "right" : "left"} className="banner__body">
            <span className="banner__chip">
              {l.group} · {l.grades}
            </span>
            <h2 className="banner__title">
              <span>{l.light}</span>
              <strong>{l.bold}</strong>
            </h2>
            <p>{l.text}</p>
            <ul>
              {l.points.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
            <Link to="/inquiry" className="cta">
              Discover more
            </Link>
          </Reveal>
        </section>
      ))}

      <section id="faq" className="faqwrap">
        <Reveal variant="left">
          <Faq />
        </Reveal>
        <Reveal variant="right" delay={150} className="faqwrap__side">
          <h2>Admissions</h2>
          <p>
            Families interested in joining our school can start by sending us
            an inquiry. We will reply with the admission steps, the fee
            structure and available visit dates.
          </p>
          <p>
            Submitting an inquiry does not guarantee a place, but it is the
            first step towards joining our school family.
          </p>
          <Link to="/inquiry" className="cta">
            Send an inquiry
          </Link>
        </Reveal>
      </section>

      <CtaBand title="Ready to join us?" />
    </>
  );
}