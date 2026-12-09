 interface PageHeroProps {
  light: string;
  bold: string;
  image: string;
  text?: string;
}

export default function PageHero({ light, bold, image, text }: PageHeroProps) {
  return (
    <section
      className="phero"
      style={{
        backgroundImage: `url(${image}), linear-gradient(135deg, #0b0b0f, #194ee6)`,
      }}
    >
      <div className="phero__shade" />
      <div className="phero__inner">
        <h1 className="phero__title">
          <span>{light}</span>
          <strong>{bold}</strong>
        </h1>
        {text && <p className="phero__text">{text}</p>}
      </div>
    </section>
  );
}