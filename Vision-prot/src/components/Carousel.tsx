import "./Carousel.css";

interface CarouselProps {
  images: string[];
  title?: string;
}

export default function Carousel({ images, title = "Life at Our School" }: CarouselProps) {
  // Duplicate the list so the loop is seamless
  const loop = [...images, ...images];

  return (
    <section className="carousel" id="gallery">
      <h2 className="carousel__title">{title}</h2>
      <div className="carousel__viewport">
        <div className="carousel__track">
          {loop.map((src, i) => (
            <img key={i} src={src} alt={`School photo ${(i % images.length) + 1}`} />
          ))}
        </div>
      </div>
    </section>
  );
}