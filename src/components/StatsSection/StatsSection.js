import React from 'react';
import './StatsSection.css';

const stats = [
  { value: '2026', label: 'Year Founded', icon: '🚀' },
  { value: '6+', label: 'Industries Served', icon: '🌐' },
  { value: '100%', label: 'Client Focus', icon: '🎯' },
  { value: 'New', label: 'Fresh & Agile', icon: '⭐' },
];

const StatsSection = () => {
  return (
    <section className="stats" aria-label="Company statistics">
      <div className="stats__container">
        {stats.map((stat, i) => (
          <div key={i} className="stats__card">
            <div className="stats__icon">{stat.icon}</div>
            <div className="stats__value">{stat.value}</div>
            <div className="stats__label">{stat.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default StatsSection;
