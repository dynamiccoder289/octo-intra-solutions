import React from 'react';

/**
 * Octo Intra Solutions Logo SVG
 * Circular tech-people design with navy/teal/cyan gradient palette
 * matching the provided logo image.
 */
const LogoSVG = ({ size = 48, className = '' }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 200 200"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-label="Octo Intra Solutions Logo"
    role="img"
  >
    <defs>
      {/* Outer ring gradient – teal to cyan */}
      <linearGradient id="logoGradOuter" x1="0" y1="0" x2="200" y2="200" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#0d2d5e" />
        <stop offset="50%" stopColor="#0e8fa3" />
        <stop offset="100%" stopColor="#00c4d4" />
      </linearGradient>
      {/* Inner figure gradient */}
      <linearGradient id="logoGradInner" x1="60" y1="60" x2="140" y2="140" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#0d2d5e" />
        <stop offset="100%" stopColor="#1a4a8a" />
      </linearGradient>
      {/* Silver accent */}
      <linearGradient id="logoGradSilver" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#c8d8e8" />
        <stop offset="100%" stopColor="#ffffff" />
      </linearGradient>
      {/* Circuit ring detail */}
      <linearGradient id="logoGradCircuit" x1="0" y1="0" x2="200" y2="200" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#0a6e7e" />
        <stop offset="100%" stopColor="#2eb8cc" />
      </linearGradient>
    </defs>

    {/* ── Outer filled circle ── */}
    <circle cx="100" cy="100" r="97" fill="url(#logoGradOuter)" />

    {/* ── White ring separator ── */}
    <circle cx="100" cy="100" r="97" stroke="white" strokeWidth="3" fill="none" opacity="0.6" />

    {/* ── Circuit board ring lines (inner ring decoration) ── */}
    {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, i) => {
      const rad = (angle * Math.PI) / 180;
      const x1 = 100 + 68 * Math.cos(rad);
      const y1 = 100 + 68 * Math.sin(rad);
      const x2 = 100 + 82 * Math.cos(rad);
      const y2 = 100 + 82 * Math.sin(rad);
      return (
        <line key={i} x1={x1} y1={y1} x2={x2} y2={y2}
          stroke="url(#logoGradCircuit)" strokeWidth="2.5" strokeLinecap="round" />
      );
    })}

    {/* ── Circuit dots ── */}
    {[22, 67, 112, 157, 202, 247, 292, 337].map((angle, i) => {
      const rad = (angle * Math.PI) / 180;
      const cx = 100 + 75 * Math.cos(rad);
      const cy = 100 + 75 * Math.sin(rad);
      return <circle key={i} cx={cx} cy={cy} r="3" fill="#2eb8cc" opacity="0.8" />;
    })}

    {/* ── Inner white circle (background for figures) ── */}
    <circle cx="100" cy="100" r="62" fill="white" />

    {/* ── 8 connected people figures (rotational symmetry) ── */}
    {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, i) => {
      const rad = (angle * Math.PI) / 180;
      // Head position
      const hx = 100 + 46 * Math.cos(rad);
      const hy = 100 + 46 * Math.sin(rad);
      // Body hub towards center
      const bx = 100 + 30 * Math.cos(rad);
      const by = 100 + 30 * Math.sin(rad);
      return (
        <g key={i}>
          {/* Head circle */}
          <circle cx={hx} cy={hy} r="6" fill="url(#logoGradInner)" />
          {/* Body line to center hub */}
          <line x1={hx} y1={hy} x2={bx} y2={by}
            stroke="url(#logoGradInner)" strokeWidth="4" strokeLinecap="round" />
          {/* Connecting arm to neighbor (tangential) */}
          <line
            x1={bx} y1={by}
            x2={100 + 30 * Math.cos(rad + Math.PI / 4)}
            y2={100 + 30 * Math.sin(rad + Math.PI / 4)}
            stroke="#0e8fa3" strokeWidth="2.5" strokeLinecap="round" opacity="0.7"
          />
        </g>
      );
    })}

    {/* ── Central hub ── */}
    <circle cx="100" cy="100" r="10" fill="url(#logoGradOuter)" />
    <circle cx="100" cy="100" r="5" fill="white" />

    {/* ── Silver/metallic diagonal accents (like the logo's arrow shapes) ── */}
    {[45, 135, 225, 315].map((angle, i) => {
      const rad = (angle * Math.PI) / 180;
      const x1 = 100 + 16 * Math.cos(rad);
      const y1 = 100 + 16 * Math.sin(rad);
      const x2 = 100 + 28 * Math.cos(rad);
      const y2 = 100 + 28 * Math.sin(rad);
      return (
        <line key={i} x1={x1} y1={y1} x2={x2} y2={y2}
          stroke="url(#logoGradSilver)" strokeWidth="5" strokeLinecap="round" />
      );
    })}
  </svg>
);

export default LogoSVG;
