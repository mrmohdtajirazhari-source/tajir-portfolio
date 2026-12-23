import React from 'react';
import type { ProjectItem } from '../data/portfolioData';

export function ProjectArtwork({ type }: { type: ProjectItem['artworkType'] }) {
  switch (type) {
    case 'mosque':
      return (
        <svg
          viewBox="0 0 220 116"
          preserveAspectRatio="xMidYMid slice"
          className="h-full w-full transition-transform duration-300 group-hover:scale-105"
          fill="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="mosqueSky" x1="0" y1="0" x2="220" y2="116" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#93C5FD" />
              <stop offset="48%" stopColor="#FDE68A" />
              <stop offset="100%" stopColor="#F59E0B" />
            </linearGradient>
            <linearGradient id="greenDome" x1="115" y1="22" x2="175" y2="96" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#34D399" />
              <stop offset="55%" stopColor="#059669" />
              <stop offset="100%" stopColor="#064E3B" />
            </linearGradient>
          </defs>
          <rect width="220" height="116" fill="url(#mosqueSky)" />
          {/* Warm sunrise glow */}
          <circle cx="88" cy="64" r="46" fill="#FEF3C7" fillOpacity="0.65" />
          {/* Left minaret */}
          <rect x="46" y="42" width="12" height="60" fill="#FEF3C7" />
          <path d="M44 44L52 24L60 44H44Z" fill="#D97706" />
          <rect x="44" y="54" width="16" height="4" rx="1" fill="#B45309" />
          {/* Secondary small dome */}
          <path d="M76 88C76 70 86 60 96 60C106 60 116 70 116 88H76Z" fill="#FDE68A" />
          <path d="M96 52V60" stroke="#92400E" strokeWidth="2" />
          {/* Iconic Green Dome */}
          <path d="M108 94C108 56 130 34 152 34C174 34 196 56 196 94H108Z" fill="url(#greenDome)" />
          <path d="M152 18V35" stroke="#FDE047" strokeWidth="2.4" strokeLinecap="round" />
          <circle cx="152" cy="24" r="3" fill="#FEF08A" />
          {/* Right minaret */}
          <rect x="192" y="48" width="11" height="52" fill="#E2E8F0" />
          <path d="M190 50L197.5 32L205 50H190Z" fill="#B45309" />
          {/* Foreground dark courtyard rim */}
          <rect y="92" width="220" height="24" fill="#0F172A" fillOpacity="0.88" />
          <path d="M0 92H220" stroke="#FCD34D" strokeOpacity="0.45" strokeWidth="1.5" />
        </svg>
      );

    case 'prayer':
      return (
        <svg
          viewBox="0 0 220 116"
          preserveAspectRatio="xMidYMid slice"
          className="h-full w-full transition-transform duration-300 group-hover:scale-105"
          fill="none"
          aria-hidden="true"
        >
          <defs>
            <radialGradient id="prayerGlow" cx="50%" cy="54%" r="58%">
              <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.85" />
              <stop offset="52%" stopColor="#0369A1" stopOpacity="0.5" />
              <stop offset="100%" stopColor="#040D22" />
            </radialGradient>
          </defs>
          <rect width="220" height="116" fill="#040D22" />
          <rect width="220" height="116" fill="url(#prayerGlow)" />
          {/* Glowing Islamic Arch */}
          <path
            d="M44 116V68C44 42 74 26 110 14C146 26 176 42 176 68V116"
            fill="#0284C7"
            fillOpacity="0.28"
            stroke="#38BDF8"
            strokeOpacity="0.55"
            strokeWidth="1.5"
          />
          {/* Subtle Stars & Crescent */}
          <circle cx="152" cy="26" r="2" fill="#BAE6FD" />
          <circle cx="66" cy="30" r="1.5" fill="#BAE6FD" />
          <circle cx="176" cy="40" r="1.5" fill="#7DD3FC" />
          {/* Distant horizon silhouettes */}
          <path d="M18 96C34 84 48 84 60 96H18ZM160 96C174 84 190 84 204 96H160Z" fill="#08203E" />
          {/* Praying silhouette */}
          <circle cx="88" cy="54" r="9" fill="#040C1E" />
          <path
            d="M72 95C72 78 80 66 92 66C104 66 112 76 114 88L128 84C131 83 133 88 128 92L112 99H72V95Z"
            fill="#040C1E"
          />
          {/* Illuminated glowing prayer mat */}
          <path d="M54 98H166L178 112H42L54 98Z" fill="#030B1D" stroke="#38BDF8" strokeOpacity="0.4" />
        </svg>
      );

    case 'shield':
      return (
        <svg
          viewBox="0 0 220 116"
          className="h-full w-full transition-transform duration-300 group-hover:scale-105"
          fill="none"
          aria-hidden="true"
        >
          <defs>
            <radialGradient id="shieldBg" cx="50%" cy="48%" r="58%">
              <stop offset="0%" stopColor="#0EA5E9" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#041028" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="shieldFill" x1="80" y1="20" x2="140" y2="98" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#38BDF8" />
              <stop offset="100%" stopColor="#1D4ED8" />
            </linearGradient>
          </defs>
          <rect width="220" height="116" fill="url(#shieldBg)" />
          <path
            d="M110 18L146 31V58C146 78 130 93 110 100C90 93 74 78 74 58V31L110 18Z"
            fill="url(#shieldFill)"
            fillOpacity="0.24"
            stroke="#38BDF8"
            strokeWidth="3.5"
          />
          {/* Padlock inside shield */}
          <path
            d="M101 55V47C101 42 105 38 110 38C115 38 119 42 119 47V55"
            stroke="#E0F2FE"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          <rect x="96" y="54" width="28" height="24" rx="5" fill="#7DD3FC" />
          <circle cx="110" cy="64" r="3" fill="#0C4A6E" />
          <path d="M110 66V72" stroke="#0C4A6E" strokeWidth="2.6" strokeLinecap="round" />
        </svg>
      );

    case 'donation':
      return (
        <svg
          viewBox="0 0 220 116"
          className="h-full w-full transition-transform duration-300 group-hover:scale-105"
          fill="none"
          aria-hidden="true"
        >
          <defs>
            <radialGradient id="donateBg" cx="50%" cy="48%" r="60%">
              <stop offset="0%" stopColor="#8B5CF6" stopOpacity="0.52" />
              <stop offset="100%" stopColor="#090D28" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="heartG" x1="88" y1="22" x2="132" y2="66" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FB7185" />
              <stop offset="100%" stopColor="#E11D48" />
            </linearGradient>
          </defs>
          <rect width="220" height="116" fill="url(#donateBg)" />
          {/* Glowing Heart */}
          <path
            d="M110 68C110 68 85 52 85 37C85 28 92 22 100 22C105 22 108 25 110 29C112 25 115 22 120 22C128 22 135 28 135 37C135 52 110 68 110 68Z"
            fill="url(#heartG)"
            stroke="#FDA4AF"
            strokeWidth="2.5"
          />
          {/* Cupped glowing hands */}
          <path
            d="M68 74C78 72 90 78 102 82H128C136 82 144 74 152 68C156 66 158 72 152 78C142 89 130 96 112 96C95 96 80 90 66 84L68 74Z"
            fill="#C4B5FD"
            fillOpacity="0.85"
          />
        </svg>
      );

    case 'matchmate':
      return (
        <svg
          viewBox="0 0 220 116"
          className="h-full w-full transition-transform duration-300 group-hover:scale-105"
          fill="none"
          aria-hidden="true"
        >
          <defs>
            <radialGradient id="matchBg" cx="50%" cy="48%" r="60%">
              <stop offset="0%" stopColor="#D946EF" stopOpacity="0.48" />
              <stop offset="100%" stopColor="#14072A" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="bubbleG" x1="74" y1="22" x2="148" y2="92" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#F5D0FE" />
              <stop offset="100%" stopColor="#E879F9" />
            </linearGradient>
          </defs>
          <rect width="220" height="116" fill="url(#matchBg)" />
          {/* Speech Bubble */}
          <path
            d="M72 48C72 32 88 22 110 22C132 22 148 32 148 48C148 64 132 76 110 76C104 76 98 75 93 73L78 86L81 69C75 64 72 56 72 48Z"
            fill="url(#bubbleG)"
          />
          {/* Inner Heart */}
          <path
            d="M110 62C110 62 94 52 94 42C94 37 98 34 103 34C106 34 109 36 110 38C111 36 114 34 117 34C122 34 126 37 126 42C126 52 110 62 110 62Z"
            fill="#BE185D"
          />
        </svg>
      );

    case 'aiphoto':
      return (
        <svg
          viewBox="0 0 220 116"
          className="h-full w-full transition-transform duration-300 group-hover:scale-105"
          fill="none"
          aria-hidden="true"
        >
          <defs>
            <radialGradient id="aiBg" cx="50%" cy="48%" r="58%">
              <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.5" />
              <stop offset="100%" stopColor="#040D22" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="220" height="116" fill="url(#aiBg)" />
          {/* Chip pins */}
          <g stroke="#38BDF8" strokeWidth="2.5" strokeLinecap="round">
            <path d="M92 20V30M104 20V30M116 20V30M128 20V30" />
            <path d="M92 86V96M104 86V96M116 86V96M128 86V96" />
            <path d="M70 42H80M70 54H80M70 66H80M70 74H80" />
            <path d="M140 42H150M140 54H150M140 66H150M140 74H150" />
          </g>
          {/* Chip body */}
          <rect
            x="80"
            y="30"
            width="60"
            height="56"
            rx="12"
            fill="#0F2D6B"
            stroke="#60A5FA"
            strokeWidth="3"
          />
          <text
            x="110"
            y="67"
            textAnchor="middle"
            fill="#E0F2FE"
            fontSize="26"
            fontWeight="800"
            fontFamily="Outfit, sans-serif"
          >
            AI
          </text>
        </svg>
      );

    case 'calendar':
      return (
        <svg
          viewBox="0 0 220 116"
          className="h-full w-full transition-transform duration-300 group-hover:scale-105"
          fill="none"
          aria-hidden="true"
        >
          <defs>
            <radialGradient id="calBg" cx="50%" cy="48%" r="60%">
              <stop offset="0%" stopColor="#10B981" stopOpacity="0.48" />
              <stop offset="100%" stopColor="#041918" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="220" height="116" fill="url(#calBg)" />
          {/* Calendar outer */}
          <rect
            x="78"
            y="26"
            width="64"
            height="62"
            rx="10"
            fill="#065F46"
            fillOpacity="0.55"
            stroke="#6EE7B7"
            strokeWidth="3"
          />
          <path d="M78 44H142" stroke="#6EE7B7" strokeWidth="3" />
          <path d="M94 18V32M126 18V32" stroke="#A7F3D0" strokeWidth="4" strokeLinecap="round" />
          {/* Calendar date grid */}
          <g fill="#D1FAE5">
            <rect x="88" y="52" width="10" height="8" rx="2" />
            <rect x="105" y="52" width="10" height="8" rx="2" />
            <rect x="122" y="52" width="10" height="8" rx="2" />
            <rect x="88" y="67" width="10" height="8" rx="2" />
            <rect x="105" y="67" width="10" height="8" rx="2" fill="#34D399" />
            <rect x="122" y="67" width="10" height="8" rx="2" />
          </g>
        </svg>
      );

    case 'snpie':
      return (
        <svg
          viewBox="0 0 220 116"
          className="h-full w-full transition-transform duration-300 group-hover:scale-105"
          fill="none"
          aria-hidden="true"
        >
          <defs>
            <radialGradient id="snpieBg" cx="50%" cy="50%" r="60%">
              <stop offset="0%" stopColor="#06B6D4" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#041028" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="220" height="116" fill="url(#snpieBg)" />
          <path
            d="M110 22L144 40L110 58L76 40L110 22Z"
            fill="#22D3EE"
            fillOpacity="0.28"
            stroke="#22D3EE"
            strokeWidth="2.4"
          />
          <path d="M76 58L110 76L144 58" stroke="#38BDF8" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M76 74L110 92L144 74" stroke="#818CF8" strokeWidth="2.4" strokeLinecap="round" />
        </svg>
      );

    default:
      return (
        <svg
          viewBox="0 0 220 116"
          className="h-full w-full transition-transform duration-300 group-hover:scale-105"
          fill="none"
          aria-hidden="true"
        >
          <defs>
            <radialGradient id="commBg" cx="50%" cy="50%" r="60%">
              <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#041028" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="220" height="116" fill="url(#commBg)" />
          <rect
            x="76"
            y="30"
            width="68"
            height="56"
            rx="10"
            fill="#1E3A8A"
            fillOpacity="0.4"
            stroke="#60A5FA"
            strokeWidth="2.5"
          />
          <path
            d="M90 66L104 52L116 62L132 44"
            stroke="#38BDF8"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
  }
}
