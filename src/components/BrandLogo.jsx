import React from 'react';
import { personalInfo } from '../data/mockData';

const BrandLogo = ({ className = '', size = 'default', showWordmark = false }) => {
  const initials = personalInfo.initials || 'DM';
  const sizes = {
    sm: 'h-9 w-9 text-sm rounded-lg',
    default: 'h-11 w-11 text-base rounded-xl',
    lg: 'h-14 w-14 text-lg rounded-2xl',
  };
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <span
        className={`relative flex shrink-0 items-center justify-center bg-gradient-brand font-display font-extrabold tracking-tight text-white shadow-brand ring-2 ring-brand/20 ${sizes[size]}`}
        aria-hidden
      >
        {initials}
      </span>
      {showWordmark && (
        <span className="hidden font-display text-lg font-bold tracking-tight text-foreground sm:block">
          {personalInfo.firstName}
          <span className="text-gradient-brand">dev</span>
        </span>
      )}
    </span>
  );
};

export default BrandLogo;
