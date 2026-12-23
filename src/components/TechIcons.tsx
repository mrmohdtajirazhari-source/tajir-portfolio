import React from 'react';

export function TKLogo({ className = 'w-11 h-8' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 44"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="tkCyanGrad" x1="0" y1="0" x2="64" y2="44" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#00E5FF" />
          <stop offset="55%" stopColor="#38BDF8" />
          <stop offset="100%" stopColor="#2563EB" />
        </linearGradient>
      </defs>
      {/* T top bar */}
      <path d="M4 6H36L31.5 14H22.5L14 38H5.5L14 14H4V6Z" fill="url(#tkCyanGrad)" />
      {/* K angled wing */}
      <path d="M35 19.5L49 6H60L43.5 21.5L57.5 38H46.5L35 24.5L30.5 38H22L31 12H39.5L35 19.5Z" fill="url(#tkCyanGrad)" />
    </svg>
  );
}

export function TechBrandIcon({ id, className = 'w-7 h-7' }: { id: string; className?: string }) {
  switch (id) {
    case 'flutter':
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden="true">
          <path d="M18.4 3L6 15.4L9.8 19.2L26 3H18.4Z" fill="#54C5F8" />
          <path d="M18.4 14.8L11.8 21.4L15.6 25.2L26 14.8H18.4Z" fill="#54C5F8" />
          <path d="M15.6 25.2L18.4 28H26L19.4 21.4L15.6 25.2Z" fill="#01579B" />
          <path d="M11.8 21.4L15.6 17.6L19.4 21.4L15.6 25.2L11.8 21.4Z" fill="#29B6F6" />
        </svg>
      );
    case 'android':
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden="true">
          <path
            d="M11.2 8.2L9.4 5.2M20.8 8.2L22.6 5.2"
            stroke="#3DDC84"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <path
            d="M9.5 14C9.5 10.2 12.4 7.5 16 7.5C19.6 7.5 22.5 10.2 22.5 14H9.5Z"
            fill="#3DDC84"
          />
          <circle cx="13.4" cy="11.2" r="1" fill="#041024" />
          <circle cx="18.6" cy="11.2" r="1" fill="#041024" />
          <rect x="9.5" y="15.2" width="13" height="9.2" rx="2" fill="#3DDC84" />
          <rect x="6" y="15.4" width="2.4" height="7" rx="1.2" fill="#3DDC84" />
          <rect x="23.6" y="15.4" width="2.4" height="7" rx="1.2" fill="#3DDC84" />
          <rect x="12.2" y="24" width="2.4" height="4.2" rx="1.2" fill="#3DDC84" />
          <rect x="17.4" y="24" width="2.4" height="4.2" rx="1.2" fill="#3DDC84" />
        </svg>
      );
    case 'java':
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden="true">
          <path
            d="M15.2 5C17 7.5 13.6 9.5 15.8 12.2M18.6 6.4C19.8 8.2 17.6 9.8 19.2 11.8"
            stroke="#F97316"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
          <path
            d="M10 15.5H20.8C20.8 19.2 18.6 21.5 15.4 21.5C12.2 21.5 10 19.2 10 15.5Z"
            stroke="#60A5FA"
            strokeWidth="1.8"
            fill="rgba(96,165,250,0.16)"
          />
          <path
            d="M20.8 16.5H22.8C24 16.5 24.6 17.3 24.6 18.3C24.6 19.4 23.8 20.1 22.6 20.1H20.3"
            stroke="#60A5FA"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
          <path
            d="M8.5 24.5C12.5 26 19.5 26 23.5 24.5"
            stroke="#F97316"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M11 27.3C14 28.2 18 28.2 21 27.3"
            stroke="#60A5FA"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'kotlin':
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="kotlinG" x1="5" y1="27" x2="27" y2="5" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#38BDF8" />
              <stop offset="50%" stopColor="#A855F7" />
              <stop offset="100%" stopColor="#F97316" />
            </linearGradient>
          </defs>
          <path d="M5 5H27L16 16L27 27H5V5Z" fill="url(#kotlinG)" />
        </svg>
      );
    case 'php':
      return (
        <svg viewBox="0 0 36 28" className={className} fill="none" aria-hidden="true">
          <ellipse cx="18" cy="14" rx="16" ry="10.5" fill="#777BB3" fillOpacity="0.24" stroke="#8E94F2" strokeWidth="1.7" />
          <text
            x="18"
            y="17.8"
            textAnchor="middle"
            fill="#E0E7FF"
            fontSize="10.5"
            fontWeight="800"
            fontStyle="italic"
            fontFamily="sans-serif"
          >
            php
          </text>
        </svg>
      );
    case 'laravel':
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden="true">
          <path
            d="M5 9.5L10.5 6.5L16 9.5V16.5L21.5 13.5L27 16.5V22.5L16 28.5L5 22.5V9.5Z"
            stroke="#FF2D20"
            strokeWidth="1.8"
            strokeLinejoin="round"
            fill="rgba(255,45,32,0.12)"
          />
          <path
            d="M5 9.5L10.5 12.5L16 9.5M10.5 12.5V19.5L16 22.5L27 16.5M16 22.5V28.5"
            stroke="#FF2D20"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'nodejs':
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden="true">
          <path
            d="M16 3.5L27 9.8V22.2L16 28.5L5 22.2V9.8L16 3.5Z"
            stroke="#4ADE80"
            strokeWidth="2"
            fill="rgba(74,222,128,0.14)"
          />
          <text
            x="16"
            y="19.5"
            textAnchor="middle"
            fill="#86EFAC"
            fontSize="10.5"
            fontWeight="800"
            fontFamily="sans-serif"
          >
            JS
          </text>
        </svg>
      );
    case 'javascript':
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden="true">
          <rect x="4.5" y="4.5" width="23" height="23" rx="3.5" fill="#F7DF1E" />
          <text
            x="20"
            y="23.5"
            textAnchor="middle"
            fill="#0F172A"
            fontSize="12.5"
            fontWeight="900"
            fontFamily="sans-serif"
          >
            JS
          </text>
        </svg>
      );
    case 'mysql':
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden="true">
          <path
            d="M7 22C8.5 14 14 8.5 20.5 9.5C23.5 10 25 12 24.5 14.5C24 17 20.5 17 18.5 18.5C16.8 19.8 17.5 22.5 21 23.5"
            stroke="#38BDF8"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M15.5 10.2C17.5 7.5 21 6.8 23.2 7.5"
            stroke="#F59E0B"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <circle cx="19.5" cy="12.2" r="1.1" fill="#E0F2FE" />
          <path d="M8 25.5H23" stroke="#38BDF8" strokeWidth="1.4" strokeLinecap="round" strokeOpacity="0.6" />
        </svg>
      );
    case 'postgresql':
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden="true">
          <path
            d="M10.5 11C10.5 7.5 13 5.5 16.5 5.5C20.5 5.5 23.5 8 23.5 12.5C23.5 16.2 21.5 18.5 19.5 19.5V24.5C19.5 25.8 18.5 26.8 17.2 26.8C16 26.8 15 25.8 15 24.5V21"
            stroke="#60A5FA"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="rgba(96,165,250,0.14)"
          />
          <path
            d="M10.5 11C7.8 11.5 6.8 14.2 7.6 17.2C8.3 19.8 11 20.6 13.5 19.2"
            stroke="#93C5FD"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <circle cx="16.2" cy="11.5" r="1.2" fill="#E0F2FE" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden="true">
          <rect
            x="5"
            y="5"
            width="22"
            height="22"
            rx="6"
            stroke="#38BDF8"
            strokeWidth="1.8"
            fill="rgba(56,189,248,0.12)"
          />
          <path
            d="M12.5 12L9 16L12.5 20M19.5 12L23 16L19.5 20M17 11L15 21"
            stroke="#38BDF8"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
  }
}
