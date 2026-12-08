'use client';

import React, { useId } from 'react';
import { cn } from '@/lib/utils';

type TLogoSize = 'sm' | 'md' | 'lg';

interface BrandLogoProps {
  size?: TLogoSize;
  showWordmark?: boolean;
  variant?: 'header' | 'surface';
  className?: string;
}

const SIZE_CLASSES: Record<TLogoSize, string> = {
  sm: 'h-8 w-8',
  md: 'h-10 w-10',
  lg: 'h-14 w-14',
};

export function BrandLogo({
  size = 'sm',
  showWordmark = false,
  variant = 'header',
  className,
}: BrandLogoProps) {
  const uid = useId().replace(/:/g, '');
  const bgId = `epBg-${uid}`;
  const creamId = `epCream-${uid}`;
  const goldId = `epGold-${uid}`;
  const tealId = `epTeal-${uid}`;

  return (
    <span className={cn('inline-flex items-center gap-2.5 shrink-0', className)}>
      <svg
        viewBox="0 0 128 128"
        fill="none"
        aria-label="ExamPrep Logo"
        className={cn(
          SIZE_CLASSES[size],
          'shrink-0 rounded-xl shadow-sm transition-transform duration-200 group-hover:scale-[1.03]',
        )}
      >
        <defs>
          <linearGradient id={bgId} x1="12" y1="8" x2="116" y2="120" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#222c6b" />
            <stop offset="100%" stopColor="#13183d" />
          </linearGradient>
          <linearGradient id={creamId} x1="24" y1="48" x2="64" y2="98" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#fdfaf2" />
            <stop offset="100%" stopColor="#e8dec8" />
          </linearGradient>
          <linearGradient id={goldId} x1="64" y1="48" x2="104" y2="98" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#fbd56e" />
            <stop offset="100%" stopColor="#dfa21e" />
          </linearGradient>
          <linearGradient id={tealId} x1="45" y1="16" x2="83" y2="46" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#2dd4bf" />
            <stop offset="100%" stopColor="#0f9d90" />
          </linearGradient>
        </defs>

        <rect x="4" y="4" width="120" height="120" rx="28" fill={`url(#${bgId})`} />
        <rect
          x="8"
          y="8"
          width="112"
          height="112"
          rx="24"
          stroke="#f6c64f"
          strokeOpacity="0.32"
          strokeWidth="1.5"
        />
        <circle
          cx="64"
          cy="64"
          r="44"
          stroke="#2dd4bf"
          strokeOpacity="0.12"
          strokeWidth="1.5"
          strokeDasharray="6 6"
        />
        <path d="M59 95 L64 109 L69 95 Z" fill="#d6453d" />
        <path d="M64 58 C51 51, 35 49, 24 50 L24 89 C36 88, 52 91, 64 98 Z" fill={`url(#${creamId})`} />
        <path
          d="M32 61 C41 60.5, 50 62, 57 65"
          stroke="#1f2659"
          strokeOpacity="0.22"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M32 71 C41 70.5, 50 72, 57 75"
          stroke="#1f2659"
          strokeOpacity="0.22"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M32 80 C40 79.5, 48 81, 55 83.5"
          stroke="#1f2659"
          strokeOpacity="0.16"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path d="M64 58 C77 51, 93 49, 104 50 L104 89 C92 88, 76 91, 64 98 Z" fill={`url(#${goldId})`} />
        <path
          d="M71 65 C78 62, 87 60.5, 96 61"
          stroke="#1f2659"
          strokeOpacity="0.20"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M71 75 C78 72, 87 70.5, 96 71"
          stroke="#1f2659"
          strokeOpacity="0.20"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M73 83.5 C80 81, 88 79.5, 96 80"
          stroke="#1f2659"
          strokeOpacity="0.15"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <line x1="64" y1="58" x2="64" y2="98" stroke="#13183d" strokeWidth="2.5" strokeLinecap="round" />
        <path
          d="M45 31 L35 31 L30 36"
          stroke="#2dd4bf"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M83 31 L93 31 L98 36"
          stroke="#2dd4bf"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="30" cy="36" r="3.5" fill="#f6c64f" />
        <circle cx="98" cy="36" r="3.5" fill="#f6c64f" />
        <path d="M64 16 L71 27 L83 31 L71 35 L64 46 L57 35 L45 31 L57 27 Z" fill={`url(#${tealId})`} />
        <circle cx="64" cy="31" r="2.6" fill="#f5efe2" />
      </svg>

      {showWordmark && (
        <span className="font-bold tracking-tight leading-none text-[17px] sm:text-[18px]">
          <span className={variant === 'header' ? 'text-white' : 'text-foreground'}>Exam</span>
          <span className={variant === 'header' ? 'text-[#f6c64f]' : 'text-accent'}>Prep</span>
        </span>
      )}
    </span>
  );
}
