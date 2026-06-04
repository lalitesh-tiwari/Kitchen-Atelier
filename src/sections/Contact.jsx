import { useState } from "react";
import { COMPANY } from "../data/content";
import SectionHeader from "../components/SectionHeader";
import Button from "../components/Button";
import Icon from "../components/Icon";

const INITIAL_FORM = { name: "", phone: "", message: "" };

const Contact = () => {
  const [form, setForm] = useState(INITIAL_FORM);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  // On submit: build a pre-filled WhatsApp message with the form data
  // and open it directly — zero backend needed
  const handleSubmit = (e) => {
    e.preventDefault();
    const text = [
      `Hi, I'm interested in a kitchen consultation.`,
      ``,
      `Name: ${form.name}`,
      `Phone: ${form.phone}`,
      `Message: ${form.message}`,
    ].join("\n");

    const url = `https://wa.me/${COMPANY.whatsapp}?text=${encodeURIComponent(text)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  // Quick WhatsApp button (no form)
  const whatsappHref = `https://wa.me/${COMPANY.whatsapp}?text=${encodeURIComponent(
    `Hi, I'm interested in a kitchen consultation.`,
  )}`;

  return (
    <section className="contact section" id="contact">
      <div className="container">
        {/* ── Left: Info ── */}
        <div className="contact__left">
          <SectionHeader
            label="Contact Us"
            heading="Let's Design Your Dream Kitchen"
            lead="Fill in the form and we'll open WhatsApp with your details pre-filled — no emails, no waiting."
          />

          {/* Contact details */}
          <div className="contact__info">
            <div className="contact__info-item">
              <span className="contact__info-icon" aria-hidden="true">
                <Icon name="phone" />
              </span>
              <div>
                <span className="contact__info-label">Call / WhatsApp</span>
                <a
                  className="contact__info-value"
                  href={`tel:${COMPANY.phone}`}
                >
                  {COMPANY.phone}
                </a>
              </div>
            </div>

            <div className="contact__info-item">
              <span className="contact__info-icon" aria-hidden="true">
                <Icon name="mail" />
              </span>
              <div>
                <span className="contact__info-label">Email</span>
                <a
                  className="contact__info-value"
                  href={`mailto:${COMPANY.email}`}
                >
                  {COMPANY.email}
                </a>
              </div>
            </div>

            <div className="contact__info-item">
              <span className="contact__info-icon" aria-hidden="true">
                <Icon name="location" />
              </span>
              <div>
                <span className="contact__info-label">Studio Address</span>
                <span className="contact__info-value">{COMPANY.address}</span>
              </div>
            </div>
          </div>

          {/* Quick WhatsApp CTA */}
          <div className="contact__quick">
            <p className="contact__quick-label">
              Skip the form — chat instantly
            </p>
            <Button
              label="Open WhatsApp"
              href={whatsappHref}
              variant="whatsapp"
              icon={
                <span style={{ width: 18, height: 18, display: "flex" }}>
                  <Icon name="whatsapp" />
                </span>
              }
            />
          </div>
        </div>

        {/* ── Right: Form ── */}
        <div className="contact__right">
          <div className="contact__form-card">
            <p className="contact__form-title">Send us a message</p>
            <p className="contact__form-sub">
              Fill in your details and hit Send — it opens WhatsApp with
              everything pre-filled.
            </p>

            <form className="contact__form" onSubmit={handleSubmit} noValidate>
              <div className="contact__field">
                <label className="contact__label" htmlFor="name">
                  Your Name
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  className="contact__input"
                  placeholder="Priya Sharma"
                  value={form.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="contact__field">
                <label className="contact__label" htmlFor="phone">
                  Phone Number
                </label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  className="contact__input"
                  placeholder="+91 98765 43210"
                  value={form.phone}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="contact__field">
                <label className="contact__label" htmlFor="message">
                  Your Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  className="contact__textarea"
                  placeholder="Tell us about your kitchen — size, style, budget…"
                  value={form.message}
                  onChange={handleChange}
                  rows={4}
                  required
                />
              </div>

              <button type="submit" className="contact__whatsapp-submit">
                <span
                  style={{
                    width: 20,
                    height: 20,
                    display: "flex",
                    flexShrink: 0,
                  }}
                >
                  <Icon name="whatsapp" />
                </span>
                Send via WhatsApp
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
