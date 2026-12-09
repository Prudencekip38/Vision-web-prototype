import { Link } from "react-router-dom";
import Reveal from "./Reveal";

interface CtaBandProps {
  title?: string;
  text?: string;
}

export default function CtaBand({
  title = "Come and see us",
  text = "We would love to meet you and your child. Send us an inquiry and we will get back to you.",
}: CtaBandProps) {
  return (
    <section className="ctaband">
      <Reveal variant="zoom">
        <h2>{title}</h2>
        <p>{text}</p>
        <Link to="/inquiry" className="cta cta--white">
          Send an inquiry
        </Link>
      </Reveal>
    </section>
  );
}