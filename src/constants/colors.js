// ─── Brand Color Palette (derived from logo) ───────────────────────────────
// Logo tones: deep navy, teal/cyan gradient, silver-white highlights

const colors = {
  // Primary – deep navy blue (logo dark core)
  primary: '#0d2d5e',
  primaryDark: '#081d3f',
  primaryLight: '#1a4a8a',

  // Secondary – teal / cyan (logo outer ring gradient)
  secondary: '#0e8fa3',
  secondaryDark: '#0a6e7e',
  secondaryLight: '#2eb8cc',

  // Accent – bright cyan highlight
  accent: '#00c4d4',
  accentLight: '#b3eef4',

  // Silver / white (logo inner metallic sheen)
  silver: '#c8d8e8',
  silverLight: '#e8f0f8',

  // Neutrals
  white: '#ffffff',
  offWhite: '#f4f7fb',
  lightGray: '#e2e8f0',
  midGray: '#94a3b8',
  darkGray: '#475569',
  charcoal: '#1e293b',
  black: '#0a0f1e',

  // Semantic
  success: '#10b981',
  warning: '#f59e0b',
  error: '#ef4444',
  info: '#3b82f6',

  // Gradients (CSS strings)
  gradientPrimary: 'linear-gradient(135deg, #0d2d5e 0%, #1a4a8a 100%)',
  gradientSecondary: 'linear-gradient(135deg, #0e8fa3 0%, #00c4d4 100%)',
  gradientHero: 'linear-gradient(135deg, #0a1628 0%, #0d2d5e 50%, #0e4a6e 100%)',
  gradientCard: 'linear-gradient(160deg, #0d2d5e 0%, #0e8fa3 100%)',
  gradientLogo: 'linear-gradient(135deg, #0d2d5e 0%, #0e8fa3 50%, #00c4d4 100%)',
};

export default colors;
