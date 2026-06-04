import { SERVICES } from '../data/content';
import SectionHeader from '../components/SectionHeader';

const Services = () => {
  return (
    <section className="services section section--alt" id="services">
      <div className="container">
        <SectionHeader
          label="What We Offer"
          heading="Kitchen Solutions, Beautifully Delivered"
          lead="From concept to completion, every service we offer is designed to create a kitchen you'll love for decades."
          center
        />

        <div className="services__grid">
          {SERVICES.map((service) => (
            <div key={service.id} className="services__card">
              <div className="services__card-img-wrap">
                <img
                  src={service.image}
                  alt={service.title}
                  className="services__card-img"
                  loading="lazy"
                />
              </div>
              <div className="services__card-body">
                <span className="label">{service.label}</span>
                <h3 className="services__card-title">{service.title}</h3>
                <p className="services__card-text">{service.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
