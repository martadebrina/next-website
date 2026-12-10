import React from 'react';

export const Asterisk: React.FC<{ className?: string; strokeWidth?: number }> = ({ className, strokeWidth = 3.4 }) => (
  <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
    <path
      d="M12 2.5v19M3.8 7.25l16.4 9.5M3.8 16.75l16.4-9.5"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
    />
  </svg>
);

export const Arrow: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} viewBox="0 0 21 16" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
    <path d="M0 8h19M12 1l7 7-7 7" />
  </svg>
);
