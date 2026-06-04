// ─────────────────────────────────────────────
// SECTION HEADER COMPONENT
// Reusable header with label + divider + heading + optional lead text
// Props: label, heading, lead, center (bool)
// ─────────────────────────────────────────────

const SectionHeader = ({ label, heading, lead, center = false }) => {
  const cls = `section-header${center ? ' section-header--center' : ''}`;

  return (
    <header className={cls}>
      {label && <span className="label">{label}</span>}
      <span className={`divider${center ? ' divider--center' : ''}`} />
      <h2 className="section-heading">{heading}</h2>
      {lead && <p className="lead">{lead}</p>}
    </header>
  );
};

export default SectionHeader;
