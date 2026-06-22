import React from 'react';
import './IndustriesSection.css';

const industries = [
  { icon: '⚙️', name: 'Engineering & Manufacturing' },
  { icon: '💻', name: 'Information Technology' },
  { icon: '🏥', name: 'Healthcare & Pharma' },
  { icon: '🏦', name: 'Banking & Finance' },
  { icon: '🚚', name: 'Logistics & Supply Chain' },
  { icon: '🛒', name: 'Retail & E-Commerce' },
  { icon: '🏗️', name: 'Construction & Real Estate' },
  { icon: '📡', name: 'Telecom & Media' },
  { icon: '✈️', name: 'Travel & Hospitality' },
  { icon: '🎓', name: 'Education & EdTech' },
];

const IndustriesSection = () => {
  return (
    <section className="industries" aria-label="Industries we serve">
      <div className="industries__bg" aria-hidden="true" />
      <div className="industries__container">
        <div className="section-header">
          <span className="section-badge section-badge--light">Industries</span>
          <h2 className="section-title" style={{ color: 'var(--white)' }}>
            Serving <span style={{ color: 'var(--accent)' }}>10+ Sectors</span> Across India
          </h2>
          <p className="section-desc" style={{ color: 'var(--silver)' }}>
            Our recruiters carry deep domain knowledge in the industries they serve —
            ensuring faster matches and better cultural alignment.
          </p>
        </div>

        <div className="industries__grid">
          {industries.map((ind, i) => (
            <div key={i} className="industry-card">
              <span className="industry-card__icon">{ind.icon}</span>
              <span className="industry-card__name">{ind.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default IndustriesSection;
