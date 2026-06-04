import { GALLERY_ITEMS } from '../data/content';
import SectionHeader from '../components/SectionHeader';

const Gallery = () => {
  return (
    <section className="gallery section" id="gallery">
      <div className="container">
        <SectionHeader
          label="Our Work"
          heading="Kitchens We've Crafted"
          lead="Each project is a unique collaboration between our designers and the families who live in them."
          center
        />
      </div>

      {/* Full-width grid (outside container for edge-to-edge feel) */}
      <div className="container">
        <div className="gallery__grid" role="list" aria-label="Project gallery">
          {GALLERY_ITEMS.map((item) => (
            <div key={item.id} className="gallery__item" role="listitem">
              <img
                src={item.src}
                alt={item.alt}
                className="gallery__item-img"
                loading="lazy"
              />
              <span className="gallery__item-label" aria-hidden="true">
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;
