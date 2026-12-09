import { useEffect, useState } from "react";
import PageHero from "../components/PageHero";
import Reveal from "../components/Reveal";
import CtaBand from "../components/CtaBand";

const photos = Array.from({ length: 12 }, (_, i) => ({
  src: `/photos/${i + 1}.jpg`,
  alt: `Student life photo ${i + 1}`,
}));

const shape = (i: number) =>
  i % 7 === 0 ? "gallery__item--tall" : i % 5 === 2 ? "gallery__item--wide" : "";

export default function StudentLife() {
  const [active, setActive] = useState<number | null>(null);

  useEffect(() => {
    if (active === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActive(null);
      if (e.key === "ArrowRight")
        setActive((i) => (i === null ? i : (i + 1) % photos.length));
      if (e.key === "ArrowLeft")
        setActive((i) => (i === null ? i : (i - 1 + photos.length) % photos.length));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [active]);

  return (
    <>
      <PageHero
        light="Student"
        bold="Life"
        image="/photos/7.jpg"
        text="Learning, playing and growing together, every single day."
      />

      <section className="about-intro">
        <Reveal>
          <p>
            Life at our school is full of <strong>laughter</strong>,{" "}
            <strong>friendship</strong> and <strong>discovery</strong>. Take a
            look at moments from our classrooms, events and activities.
          </p>
        </Reveal>
      </section>

      <section className="gallery">
        {photos.map((p, i) => (
          <Reveal
            key={p.src}
            variant="float"
            delay={(i % 4) * 120}
            className={`gallery__item ${shape(i)}`}
          >
            <button className="gallery__btn" onClick={() => setActive(i)} aria-label={`Open ${p.alt}`}>
              <img
                src={p.src}
                alt={p.alt}
                loading="lazy"
                onError={(e) => (e.currentTarget.style.visibility = "hidden")}
              />
            </button>
          </Reveal>
        ))}
      </section>

      {active !== null && (
        <div className="lb" onClick={() => setActive(null)}>
          <button className="lb__btn lb__close" aria-label="Close" onClick={() => setActive(null)}>
            ×
          </button>
          <button
            className="lb__btn lb__prev"
            aria-label="Previous"
            onClick={(e) => {
              e.stopPropagation();
              setActive((active - 1 + photos.length) % photos.length);
            }}
          >
            ‹
          </button>
          <img
            src={photos[active].src}
            alt={photos[active].alt}
            onClick={(e) => e.stopPropagation()}
          />
          <button
            className="lb__btn lb__next"
            aria-label="Next"
            onClick={(e) => {
              e.stopPropagation();
              setActive((active + 1) % photos.length);
            }}
          >
            ›
          </button>
        </div>
      )}

      <CtaBand title="Want your child to be part of this?" />
    </>
  );
}