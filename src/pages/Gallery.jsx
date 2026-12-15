import PageHero from '../components/PageHero.jsx';
import { rooms, amenities, diningOutlets } from '../data.js';

const galleryImages = [
  ...rooms.map((r) => ({ src: r.image, alt: r.name })),
  ...amenities.map((a) => ({ src: a.image, alt: a.name })),
  ...diningOutlets.map((d) => ({ src: d.image, alt: d.name })),
];

function Gallery() {
  return (
    <>
      <PageHero
        title="Gallery"
        subtitle="A glimpse of our rooms, dining, and amenities"
        image="https://picsum.photos/seed/gallery-hero/1600/600"
      />

      <section className="section">
        <div className="gallery-grid">
          {galleryImages.map((img) => (
            <img key={img.src} src={img.src} alt={img.alt} loading="lazy" className="gallery-image" />
          ))}
        </div>
      </section>
    </>
  );
}

export default Gallery;
