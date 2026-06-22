import React from 'react';
import { Link } from 'react-router-dom';
import './Services.css';

const servicesList = [
  {
    icon: '👥',
    title: 'Permanent Staffing',
    headline: 'The Right Hire, Every Time',
    desc: 'We manage the full recruitment lifecycle — job profiling, talent sourcing, structured interviews, offer management, and onboarding support — for permanent roles across all levels.',
    benefits: [
      'Dedicated recruitment consultant for each mandate',
      'Access to active and passive talent pools',
      'Structured competency-based interview process',
      '30-day candidate replacement guarantee',
    ],
    sectors: ['IT', 'Engineering', 'Finance', 'Healthcare', 'Retail'],
  },
  {
    icon: '🔄',
    title: 'Contract Staffing',
    headline: 'Flexible Workforce, Zero Overhead',
    desc: 'Deploy skilled professionals on project-based or fixed-term contracts. We handle all employer-of-record responsibilities so you can scale your workforce without the complexity.',
    benefits: [
      'Pre-vetted, interview-ready candidates',
      'Full statutory compliance management',
      'Flexible contract durations — weeks to years',
      'Seamless temp-to-perm conversion',
    ],
    sectors: ['Logistics', 'Manufacturing', 'Telecom', 'IT', 'Retail'],
  },
  {
    icon: '💰',
    title: 'Payroll Management',
    headline: 'Accurate, Compliant, On Time',
    desc: 'Outsource your payroll operations to us. We ensure accurate salary processing, full statutory compliance (PF, ESI, PT, TDS), and timely disbursement — every cycle.',
    benefits: [
      'Monthly payroll processing & payslip generation',
      'PF, ESI, Professional Tax, and TDS compliance',
      'Employee self-service portal',
      'Full audit trail and reporting',
    ],
    sectors: ['All Industries'],
  },
  {
    icon: '🔍',
    title: 'Background Verification',
    headline: 'Hire with Confidence',
    desc: 'Comprehensive pre-employment background screening covering identity verification, education credentials, previous employment history, address, and criminal record checks.',
    benefits: [
      'Identity & address verification',
      'Education and certification validation',
      'Employment history cross-check',
      'Criminal record and court database search',
    ],
    sectors: ['BFSI', 'Healthcare', 'IT', 'Education', 'All Industries'],
  },
  {
    icon: '📚',
    title: 'Training & Development',
    headline: 'Build a Future-Ready Workforce',
    desc: 'Custom L&D programs designed to upskill your workforce — from technical domain training and leadership development to behavioural workshops and e-learning modules.',
    benefits: [
      'Needs assessment and custom program design',
      'Instructor-led and online blended learning',
      'Soft skills and leadership coaching',
      'Post-training assessment and reporting',
    ],
    sectors: ['All Industries'],
  },
  {
    icon: '🏆',
    title: 'Executive Search',
    headline: 'Leadership That Drives Results',
    desc: 'Research-led, discreet retained search for C-suite, VP, and board-level positions. We identify leaders who align not just with the role requirements but with your vision and culture.',
    benefits: [
      'Targeted headhunting across competitor organisations',
      'Cultural and leadership fit assessments',
      'Strict confidentiality throughout',
      'Market mapping and competitor intelligence',
    ],
    sectors: ['All Industries'],
  },
];

const Services = () => {
  return (
    <div className="services-page">
      {/* Page hero */}
      <div className="page-hero">
        <div className="page-hero__bg" aria-hidden="true" />
        <div className="page-hero__container">
          <span className="section-badge section-badge--light">Our Services</span>
          <h1 className="page-hero__title">
            Workforce Solutions for
            <span className="text-gradient"> Every Business Need</span>
          </h1>
          <p className="page-hero__desc">
            From single-role hiring to enterprise workforce management — we bring
            the expertise, network, and processes to deliver results you can count on.
          </p>
        </div>
      </div>

      {/* Services list */}
      <section className="services-detail">
        <div className="services-detail__container">
          {servicesList.map((svc, i) => (
            <div key={i} className={`service-detail-card${i % 2 !== 0 ? ' service-detail-card--reverse' : ''}`}>
              <div className="service-detail-card__visual">
                <div className="service-detail-card__icon-wrap">
                  <span className="service-detail-card__icon">{svc.icon}</span>
                </div>
                <div className="service-detail-card__sectors">
                  <span className="service-detail-card__sectors-label">Sectors</span>
                  <div className="service-detail-card__sector-tags">
                    {svc.sectors.map((s) => (
                      <span key={s} className="service-tag">{s}</span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="service-detail-card__content">
                <span className="service-detail-card__number">0{i + 1}</span>
                <h2 className="service-detail-card__title">{svc.title}</h2>
                <p className="service-detail-card__headline">{svc.headline}</p>
                <p className="service-detail-card__desc">{svc.desc}</p>
                <ul className="service-detail-card__benefits">
                  {svc.benefits.map((b) => (
                    <li key={b} className="service-detail-card__benefit">
                      <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.5">
                        <polyline points="20 6 9 17 4 12"/>
                      </svg>
                      {b}
                    </li>
                  ))}
                </ul>
                <Link to="/contact" className="btn btn--primary btn--md">
                  Enquire Now
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Bottom CTA */}
      <div className="services-page__cta">
        <h2>Not Sure Which Service You Need?</h2>
        <p>Our consultants will assess your requirements and recommend the right solution.</p>
        <Link to="/contact" className="btn btn--primary btn--lg">
          Schedule a Free Consultation
        </Link>
      </div>
    </div>
  );
};

export default Services;
