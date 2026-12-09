import Video1 from "../components/Video1";
import Welcome from "../components/Welcome";
import Carousel from "../components/Carousel";

const photos = [
  "/photos/1.jpg",
  "/photos/2.jpg",
  "/photos/3.jpg",
  "/photos/4.jpg",
  "/photos/5.jpg",
  "/photos/6.jpg",
];

export default function Home() {
  return (
    <>
      <Video1 title="Visioners School " videoSrc="/background.mp4" />
      <Welcome />
      <Carousel images={photos} />
    </>
  );
}