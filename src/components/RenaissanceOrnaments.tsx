import React from 'react';

/** Symmetrical Renaissance calligraphic flourish divider inspired by the slide deck reference */
export const FlourishDivider: React.FC<{ variant?: 'gold' | 'ivory' | 'obsidian'; className?: string }> = ({
  variant = 'gold',
  className = '',
}) => (
  <div className={`flourish-divider flourish-${variant} ${className}`} aria-hidden="true">
    <svg viewBox="0 0 360 22" fill="none" xmlns="http://www.w3.org/2000/svg" className="flourish-svg">
      <path
        d="M8 11H134C144 11 151 4 160 4C167 4 173 8 180 11C187 8 193 4 200 4C209 4 216 11 226 11H352"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
      />
      <path
        d="M116 11C126 11 132 17 142 17C150 17 156 14 162 11"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
        opacity="0.72"
      />
      <path
        d="M244 11C234 11 228 17 218 17C210 17 204 14 198 11"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
        opacity="0.72"
      />
      <path
        d="M180 5L186 11L180 17L174 11L180 5Z"
        fill="currentColor"
      />
      <circle cx="8" cy="11" r="2" fill="currentColor" />
      <circle cx="352" cy="11" r="2" fill="currentColor" />
    </svg>
  </div>
);

/** Diamond chain accent placed in corners of monumental plates (echoing Slide 1) */
export const DiamondChain: React.FC<{ count?: number; className?: string }> = ({
  count = 4,
  className = '',
}) => (
  <span className={`diamond-chain ${className}`} aria-hidden="true">
    {Array.from({ length: count }).map((_, idx) => (
      <span key={idx} className="diamond-gem" />
    ))}
  </span>
);

/** Classical Renaissance fleur-de-lis / geometric astrolabe emblem bullet (echoing Slide 3 & 6) */
export const ClassicalEmblem: React.FC<{ size?: number }> = ({ size = 18 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="classical-emblem"
    aria-hidden="true"
  >
    <path
      d="M12 2.5C13.6 5.8 14.3 8.4 12 12C9.7 8.4 10.4 5.8 12 2.5Z"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinejoin="round"
    />
    <path
      d="M12 12C15.2 9.4 18.2 9.5 19.5 11.4C17.8 13.4 15.1 13.8 12 12Z"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinejoin="round"
    />
    <path
      d="M12 12C8.8 9.4 5.8 9.5 4.5 11.4C6.2 13.4 8.9 13.8 12 12Z"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinejoin="round"
    />
    <path d="M7.5 15.5H16.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
    <path d="M12 12V20.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    <circle cx="12" cy="21" r="1.2" fill="currentColor" />
  </svg>
);

/** Scalloped / double-notched Renaissance corner brackets */
export const RenaissanceCorners: React.FC = () => (
  <>
    <span className="ren-corner tl" aria-hidden="true" />
    <span className="ren-corner tr" aria-hidden="true" />
    <span className="ren-corner bl" aria-hidden="true" />
    <span className="ren-corner br" aria-hidden="true" />
  </>
);
