import React from 'react';
import { Link } from 'react-router-dom';
import './CTASection.css';

const CTASection = () => {
  return (
    <section className="cta" aria-label="Call to action">
      <div className="cta__container">
        <div className="cta__content">
          <h2 className="cta__title">
            Ready to Build Your Dream Team?
          </h2>
          <p className="cta__desc">
            Talk to our workforce consultants today. Whether you're hiring one or a hundred,
            we have the tools, talent, and expertise to help you move fast.
          </p>
          <div className="cta__actions">
            <Link to="/contact" className="btn btn--primary btn--lg">
              Start Hiring Now
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </Link>
            <Link to="/services" className="btn btn--outline btn--lg cta__btn-outline">
              Explore Services
            </Link>
          </div>
        </div>

        <div className="cta__decoration" aria-hidden="true">
          <div className="cta__circle cta__circle--1" />
          <div className="cta__circle cta__circle--2" />
          <div className="cta__icon-grid">
            {['👥', '💼', '🌐', '📈', '🎯', '🤝', '⚡', '🛡️', '📊'].map((e, i) => (
              <span key={i} className="cta__icon-item">{e}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
