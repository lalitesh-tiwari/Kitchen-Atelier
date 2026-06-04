import { FEATURES } from '../data/content';
import Icon from '../components/Icon';
import SectionHeader from '../components/SectionHeader';

// Map feature IDs to icon names
const ICON_MAP = {
  quality:  'quality',
  design:   'design',
  install:  'install',
  complete: 'complete',
};

const Features = () => {
  return (
    <section className="features section" id="features">
      <div className="container">
        <SectionHeader
          label="Why Choose Us"
          heading="The Atelier Difference"
          lead="We don't just build kitchens — we build relationships, starting from the first consultation."
          center
        />

        <div className="features__grid">
          {FEATURES.map((feature) => (
            <div key={feature.id} className="features__item">
              <div className="features__icon" aria-hidden="true">
                <Icon name={ICON_MAP[feature.id]} />
              </div>
              <h3 className="features__title">{feature.title}</h3>
              <p className="features__text">{feature.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
