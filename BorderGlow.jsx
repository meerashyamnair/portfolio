import React from 'react';
import './BorderGlow.css';

/**
 * Reusable animated BorderGlow wrapper component.
 * Supports hover effects, custom colors, glow intensity, and theme compatibility.
 */
export const BorderGlow = ({
  children,
  glowColor = '280 100 85',
  glowRadius = 32,
  glowIntensity = 1.1,
  borderRadius = 24,
  colors = ['#c084fc', '#f472b6', '#38bdf8'],
  animated = true,
  className = '',
  style = {},
  ...props
}) => {
  const gradientColors = colors.join(', ');

  const wrapperStyle = {
    '--bg-glow-color': glowColor,
    '--bg-glow-radius': `${glowRadius}px`,
    '--bg-glow-intensity': glowIntensity,
    '--bg-border-radius': `${borderRadius}px`,
    '--bg-gradient-colors': gradientColors,
    borderRadius: `${borderRadius}px`,
    ...style,
  };

  return (
    <div
      className={`border-glow-wrapper ${animated ? 'animated' : ''} ${className}`}
      style={wrapperStyle}
      {...props}
    >
      <div className="border-glow-effect" aria-hidden="true" />
      <div className="border-glow-content">
        {children}
      </div>
    </div>
  );
};

export default BorderGlow;
