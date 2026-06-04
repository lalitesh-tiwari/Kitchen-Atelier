import { COMPANY, FOOTER_LINKS, SOCIAL } from "../data/content";
import Icon from "../components/Icon";

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="footer" aria-label="Site footer">
      <div className="container">
        <div className="footer__inner">
          <div className="footer__brand">
            <a
              href="#hero"
              className="footer__logo-link"
              aria-label={COMPANY.name}
            >
              <img
                src="/logo.png"
                alt={COMPANY.name}
                className="footer__logo-img"
              />
            </a>
            <p className="footer__tagline">
              {COMPANY.tagline} — Crafting beautiful, functional kitchens for
              discerning homes across India.
            </p>
            <div className="footer__social" aria-label="Social media links">
              {SOCIAL.map((s) => (
                <a
                  key={s.name}
                  href={s.href}
                  className="footer__social-link"
                  aria-label={s.name}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Icon name={s.icon} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <p className="footer__col-title">Services</p>
            <ul className="footer__links">
              {FOOTER_LINKS.services.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="footer__link">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company column */}
          <div>
            <p className="footer__col-title">Company</p>
            <ul className="footer__links">
              {FOOTER_LINKS.company.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="footer__link">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>

            <p className="footer__col-title" style={{ marginTop: "2rem" }}>
              Get in Touch
            </p>
            <div className="footer__contact-items">
              <span className="footer__contact-item">{COMPANY.phone}</span>
              <span className="footer__contact-item">{COMPANY.email}</span>
              <span className="footer__contact-item">{COMPANY.address}</span>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="footer__bottom">
          <p className="footer__copy">
            © {year} {COMPANY.name}. All rights reserved.
          </p>
          <p className="footer__credit">Designed with care in Chattisgarh, India.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
