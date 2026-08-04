import React from 'react';

export const BlurText = ({
  text = '',
  className = '',
  animateBy = 'words',
  direction = 'top',
  delay = 120,
  stepDuration = 0.35,
  ...props
}) => {
  const elements = animateBy === 'words' ? text.split(' ') : text.split('');

  return (
    <span className={`blur-text-container ${className}`} {...props}>
      {elements.map((item, index) => (
        <span
          key={index}
          className="blur-text-element"
          style={{
            display: 'inline-block',
            animation: `blurInTop ${stepDuration}s cubic-bezier(0.25, 1, 0.5, 1) ${index * (delay / 1000)}s both`,
            marginRight: animateBy === 'words' ? '0.25em' : '0em',
          }}
        >
          {item}
        </span>
      ))}
    </span>
  );
};

export default BlurText;
