import React from 'react';
import { Link } from 'react-router-dom';
import './ServicesOverview.css';

const services = [
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" width="32" height="32">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
        <circle cx="9" cy="7" r="4"/>
        <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
        <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
      </svg>
    ),
    title: 'Permanent Staffing',
    desc: 'End-to-end recruitment for full-time roles — from sourcing and screening to onboarding — across all functions and seniority levels.',
    tags: ['Executive Search', 'Volume Hiring', 'Campus Drives'],
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" width="32" height="32">
        <rect x="2" y="7" width="20" height="14" rx="2" ry="2"/>
        <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>
      </svg>
    ),
    title: 'Contract Staffing',
    desc: 'Flexible workforce solutions — deploy pre-vetted professionals on short or long-term contracts without the overhead of permanent hiring.',
    tags: ['Project-based', 'Seasonal Workforce', 'Temp-to-Perm'],
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" width="32" height="32">
        <circle cx="12" cy="12" r="10"/>
        <polyline points="12 6 12 12 16 14"/>
      </svg>
    ),
    title: 'Payroll Management',
    desc: 'Outsource your payroll complexity to us — accurate, compliant, and timely salary processing with full statutory compliance.',
    tags: ['PF/ESI', 'Compliance', 'Payslips'],
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" width="32" height="32">
        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
        <polyline points="22 4 12 14.01 9 11.01"/>
      </svg>
    ),
    title: 'Background Verification',
    desc: 'Thorough pre-employment background checks covering identity, education, employment history, and criminal records.',
    tags: ['Identity Check', 'Education', 'Criminal Record'],
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" width="32" height="32">
        <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/>
        <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>
      </svg>
    ),
    title: 'Training & Development',
    desc: 'Customised upskilling programs — domain training, soft skills workshops, and e-learning courses to boost workforce productivity.',
    tags: ['Upskilling', 'Workshops', 'E-Learning'],
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" width="32" height="32">
        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
        <circle cx="12" cy="10" r="3"/>
      </svg>
    ),
    title: 'Executive Search',
    desc: 'Discreet, research-led search for C-suite and senior leadership roles. We find leaders who align with your culture and strategy.',
    tags: ['C-Suite', 'Board Level', 'Leadership'],
  },
];

const ServicesOverview = () => {
  return (
    <section className="services-overview" aria-label="Services overview">
      <div className="services-overview__container">
        {/* Header */}
        <div className="section-header">
          <span className="section-badge">Our Services</span>
          <h2 className="section-title">
            Workforce Solutions <span className="text-gradient">Built for Growth</span>
          </h2>
          <p className="section-desc">
            From hiring your first employee to building entire teams, we offer the full
            spectrum of workforce services tailored to your business needs.
          </p>
        </div>

        {/* Grid */}
        <div className="services-overview__grid">
          {services.map((svc, i) => (
            <div key={i} className="service-card">
              <div className="service-card__icon">{svc.icon}</div>
              <h3 className="service-card__title">{svc.title}</h3>
              <p className="service-card__desc">{svc.desc}</p>
              <div className="service-card__tags">
                {svc.tags.map((tag) => (
                  <span key={tag} className="service-tag">{tag}</span>
                ))}
              </div>
              <div className="service-card__hover-bar" />
            </div>
          ))}
        </div>

        <div className="services-overview__cta">
          <Link to="/services" className="btn btn--outline btn--md">
            View All Services
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ServicesOverview;
