import React from 'react';

export function LightningSticker({ className = 'w-12 h-12 -rotate-12' }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <path
        d="M36 6 L14 35 H30 L24 58 L50 27 H33 L36 6 Z"
        fill="#3b82f6"
        stroke="#171717"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function HeartSticker({ className = 'w-12 h-12 rotate-12' }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <path
        d="M32 54 C32 54 10 40 10 23 C10 15 16 10 23 10 C27.5 10 30.8 12.6 32 16 C33.2 12.6 36.5 10 41 10 C48 10 54 15 54 23 C54 40 32 54 32 54 Z"
        fill="#ff66cf"
        stroke="#171717"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <circle cx="25" cy="26" r="2.2" fill="#171717" />
      <circle cx="39" cy="26" r="2.2" fill="#171717" />
      <path
        d="M27 33 Q32 37 37 33"
        stroke="#171717"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function SparkleSticker({ className = 'w-11 h-11 rotate-6' }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <path
        d="M32 6 C34 22 42 30 58 32 C42 34 34 42 32 58 C30 42 22 34 6 32 C22 30 30 22 32 6 Z"
        fill="#22c55e"
        stroke="#171717"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function HandDrawnArrow({ className = 'w-16 h-10 text-[#171717]' }) {
  return (
    <svg viewBox="0 0 80 48" fill="none" className={className} aria-hidden="true">
      <path
        d="M6 10 C28 6 48 14 66 36"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M56 36 L67 37 L65 26"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function MarkerUnderline({ className = 'w-full h-3 text-[#ff6f1e]' }) {
  return (
    <svg
      viewBox="0 0 180 14"
      preserveAspectRatio="none"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M2 9 Q45 3 92 8 T178 6"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  );
}
