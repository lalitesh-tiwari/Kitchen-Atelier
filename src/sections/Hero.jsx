import { HERO, COMPANY } from '../data/content';
import Button from '../components/Button';

const Hero = () => {
  return (
    <section className="hero" id="hero" aria-label="Hero">
      {/* Background image */}
      <div className="hero__bg" role="img" aria-label="Premium modular kitchen" />

      {/* Gradient overlay */}
      <div className="hero__overlay" aria-hidden="true" />

      <div className="container">
        <p className="hero__label">{HERO.label}</p>

        <h1 className="hero__heading">
          {HERO.heading.map((line, i) =>
            i === HERO.headingEm
              ? <em key={i}>{line}<br /></em>
              : <span key={i}>{line}<br /></span>
          )}
        </h1>

        <p className="hero__desc">{HERO.desc}</p>

        <div className="hero__actions">
          <Button
            label={HERO.cta}
            href={HERO.ctaLink}
            variant="accent"
          />
          <Button
            label={HERO.secondary}
            href={HERO.secondaryLink}
            variant="outline-light"
          />
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="hero__scroll" aria-hidden="true">
        <div className="hero__scroll-line" />
        <span>Scroll</span>
      </div>
    </section>
  );
};

export default Hero;
