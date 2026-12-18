import React from 'react';

export const TapisMotif = ({ className = "w-6 h-6 text-tertiary-light opacity-30" }) => (
  <svg viewBox="0 0 100 100" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
    <polygon points="50,5 95,50 50,95 5,50" stroke="currentColor" strokeWidth="3" />
    <polygon points="50,22 78,50 50,78 22,50" fill="currentColor" fillOpacity="0.3" stroke="currentColor" strokeWidth="2" />
    <polygon points="50,38 62,50 50,62 38,50" fill="currentColor" />
  </svg>
);

export const TapisBannerAccent = () => (
  <div className="flex items-center gap-1.5 opacity-25">
    <TapisMotif className="w-5 h-5 text-tertiary-light" />
    <TapisMotif className="w-5 h-5 text-tertiary-light" />
    <TapisMotif className="w-5 h-5 text-tertiary-light" />
  </div>
);

