import React from 'react';
import './GlassSurface.css';

export const GlassSurface = ({
  children,
  width = 'auto',
  height = 'auto',
  borderRadius = 999,
  backgroundOpacity = 0.08,
  saturation = 1.8,
  blur = 8,
  brightness = 60,
  opacity = 0.9,
  className = '',
  style = {},
  ...props
}) => {
  const customStyle = {
    width,
    height,
    borderRadius: `${borderRadius}px`,
    opacity,
    backdropFilter: `blur(${blur}px) saturate(${saturation}) brightness(${brightness}%)`,
    WebkitBackdropFilter: `blur(${blur}px) saturate(${saturation}) brightness(${brightness}%)`,
    backgroundColor: `rgba(255, 255, 255, ${backgroundOpacity})`,
    ...style,
  };

  return (
    <div className={`glass-surface ${className}`} style={customStyle} {...props}>
      {children}
    </div>
  );
};

export default GlassSurface;
