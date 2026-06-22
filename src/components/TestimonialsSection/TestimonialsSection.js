import React, { useState } from 'react';
import './TestimonialsSection.css';

const testimonials = [
  {
    name: 'Rajesh Kumar',
    role: 'HR Director',
    company: 'TechNova Pvt Ltd',
    text: 'Octo Intra Solutions transformed our hiring process. They filled 15 senior engineering roles in under three weeks — with zero compromises on quality. Their network is genuinely impressive.',
    rating: 5,
    avatar: 'RK',
  },
  {
    name: 'Priya Sharma',
    role: 'Talent Acquisition Lead',
    company: 'Meridian Finance',
    text: 'The compliance and payroll management service is seamless. We outsourced our contract workforce payroll to them and haven\'t had a single issue in 18 months. Highly recommended.',
    rating: 5,
    avatar: 'PS',
  },
  {
    name: 'Amit Verma',
    role: 'Operations Manager',
    company: 'LogiSwift India',
    text: 'Their logistics talent pool is deep. When we needed 50 warehouse supervisors at short notice, they delivered within 10 days. The 30-day replacement guarantee gave us full confidence.',
    rating: 5,
    avatar: 'AV',
  },
  {
    name: 'Sneha Patel',
    role: 'Founder & CEO',
    company: 'HealthFirst Clinics',
    text: 'Building a healthcare team is uniquely challenging. Octo Intra understood the licensing requirements and found us qualified professionals who fit both the role and our patient-first culture.',
    rating: 5,
    avatar: 'SP',
  },
];

const Stars = ({ count }) => (
  <div className="stars" aria-label={`${count} out of 5 stars`}>
    {Array.from({ length: 5 }).map((_, i) => (
      <svg key={i} viewBox="0 0 24 24" width="16" height="16"
        fill={i < count ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.5"
        className={i < count ? 'star star--filled' : 'star'}>
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
      </svg>
    ))}
  </div>
);

const TestimonialsSection = () => {
  const [active, setActive] = useState(0);

  return (
    <section className="testimonials" aria-label="Client testimonials">
      <div className="testimonials__container">
        <div className="section-header">
          <span className="section-badge">Testimonials</span>
          <h2 className="section-title">
            Trusted by <span className="text-gradient">200+ Companies</span>
          </h2>
          <p className="section-desc">
            Here's what our clients say about working with Octo Intra Solutions.
          </p>
        </div>

        <div className="testimonials__content">
          <div className="testimonials__card">
            <div className="testimonials__quote">"</div>
            <p className="testimonials__text">{testimonials[active].text}</p>
            <Stars count={testimonials[active].rating} />
            <div className="testimonials__author">
              <div className="testimonials__avatar">
                {testimonials[active].avatar}
              </div>
              <div>
                <div className="testimonials__name">{testimonials[active].name}</div>
                <div className="testimonials__role">
                  {testimonials[active].role} — {testimonials[active].company}
                </div>
              </div>
            </div>
          </div>

          {/* Dots */}
          <div className="testimonials__dots" role="tablist" aria-label="Testimonial navigation">
            {testimonials.map((_, i) => (
              <button
                key={i}
                className={`testimonials__dot${i === active ? ' testimonials__dot--active' : ''}`}
                onClick={() => setActive(i)}
                role="tab"
                aria-selected={i === active}
                aria-label={`Testimonial ${i + 1}`}
              />
            ))}
          </div>

          {/* Side cards */}
          <div className="testimonials__thumbnails">
            {testimonials.map((t, i) => (
              <button
                key={i}
                className={`testimonials__thumb${i === active ? ' testimonials__thumb--active' : ''}`}
                onClick={() => setActive(i)}
                aria-pressed={i === active}
              >
                <div className="testimonials__thumb-avatar">{t.avatar}</div>
                <div>
                  <div className="testimonials__thumb-name">{t.name}</div>
                  <div className="testimonials__thumb-company">{t.company}</div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
