import React from 'react';
import './WhyChooseUs.css';

const reasons = [
  {
    icon: '🎯',
    title: 'Precise Matching',
    desc: 'We use deep domain expertise and data-driven assessments to match candidates to roles with surgical precision.',
  },
  {
    icon: '⚡',
    title: 'Speed & Agility',
    desc: 'Our extensive talent network means we can fill urgent positions in days, not weeks — without compromising quality.',
  },
  {
    icon: '🌐',
    title: 'Pan-India Network',
    desc: 'With presence across major cities and tier-2 markets, we source talent from every corner of the country.',
  },
  {
    icon: '🛡️',
    title: 'Compliance First',
    desc: 'Full statutory compliance — PF, ESI, Contract Labour Act — so you stay risk-free at every step.',
  },
  {
    icon: '📊',
    title: 'Data-Driven Insights',
    desc: 'Regular market intelligence reports, salary benchmarks, and hiring analytics to inform your workforce strategy.',
  },
  {
    icon: '🤝',
    title: 'Long-Term Partnership',
    desc: 'We don't just fill roles — we become an extension of your HR team, supporting you through every growth phase.',
  },
];

const WhyChooseUs = () => {
  return (
    <section className="why" aria-label="Why choose us">
      <div className="why__container">
        <div className="why__left">
          <span className="section-badge">Why Us</span>
          <h2 className="section-title">
            The Partner You Need to
            <span className="text-gradient"> Scale Your Team</span>
          </h2>
          <p className="section-desc" style={{ textAlign: 'left', maxWidth: '100%' }}>
            Octo Intra Solutions combines startup agility with enterprise-level expertise.
            We are committed to delivering talent solutions that drive real business outcomes.
          </p>

          <div className="why__stats">
            <div className="why__stat">
              <span className="why__stat-value">48hr</span>
              <span className="why__stat-label">Avg. shortlist time</span>
            </div>
            <div className="why__stat-divider" />
            <div className="why__stat">
              <span className="why__stat-value">98%</span>
              <span className="why__stat-label">Offer acceptance rate</span>
            </div>
            <div className="why__stat-divider" />
            <div className="why__stat">
              <span className="why__stat-value">30 Day</span>
              <span className="why__stat-label">Replacement guarantee</span>
            </div>
          </div>
        </div>

        <div className="why__right">
          {reasons.map((r, i) => (
            <div key={i} className="why-card">
              <div className="why-card__icon">{r.icon}</div>
              <div>
                <h3 className="why-card__title">{r.title}</h3>
                <p className="why-card__desc">{r.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
