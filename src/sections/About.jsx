import { ABOUT } from '../data/content';
import SectionHeader from '../components/SectionHeader';
import Button from '../components/Button';

const About = () => {
  return (
    <section className="about section" id="about">
      <div className="container">
        {/* Image Column */}
        <div className="about__image-wrap">
          <img
            src={ABOUT.image}
            alt="The Kitchen Atelier showroom"
            className="about__image"
            loading="lazy"
          />
          <div className="about__badge">
            <span className="about__badge-number">{ABOUT.badge.number}</span>
            <span className="about__badge-text">{ABOUT.badge.text}</span>
          </div>
        </div>

        {/* Content Column */}
        <div className="about__content">
          <SectionHeader
            label={ABOUT.label}
            heading={ABOUT.heading}
          />

          {ABOUT.text.map((paragraph, i) => (
            <p key={i} className="about__text">{paragraph}</p>
          ))}

          <ul className="about__highlights">
            {ABOUT.highlights.map((item, i) => (
              <li key={i} className="about__highlight-item">{item}</li>
            ))}
          </ul>

          <Button
            label="Get Free Consultation"
            href="#contact"
            variant="primary"
          />
        </div>
      </div>
    </section>
  );
};

export default About;
