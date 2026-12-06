import "./Video1.css";

interface Video1Props {
  title: string;
  videoSrc: string;
}

export default function Video1({ title, videoSrc }: Video1Props) {
  return (
    <section className="hero">
      <video
        className="hero__video"
        src={videoSrc}
        autoPlay
        muted
        loop
        playsInline
      />
      <div className="hero__overlay" />
      <h1 className="hero__title">{title}</h1>
    </section>
  );
}