'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { Zap } from 'lucide-react';

interface BrandLogoProps {
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  showText?: boolean;
  textSuffix?: string;
  badgeText?: string;
  className?: string;
  onClick?: () => void;
  glow?: boolean;
}

const sizeConfig = {
  xs: { img: 20, container: 'w-6 h-6', text: 'text-sm', badge: 'text-[9px] px-1.5 py-0.2' },
  sm: { img: 26, container: 'w-8 h-8', text: 'text-base', badge: 'text-[10px] px-2 py-0.5' },
  md: { img: 34, container: 'w-9 h-9', text: 'text-lg', badge: 'text-[10px] px-2 py-0.5' },
  lg: { img: 44, container: 'w-12 h-12', text: 'text-xl', badge: 'text-xs px-2.5 py-0.5' },
  xl: { img: 56, container: 'w-16 h-16', text: 'text-2xl', badge: 'text-xs px-3 py-1' },
};

export function BrandLogo({
  size = 'md',
  showText = false,
  textSuffix,
  badgeText,
  className = '',
  onClick,
  glow = true,
}: BrandLogoProps) {
  const [imageError, setImageError] = useState(false);
  const cfg = sizeConfig[size] || sizeConfig.md;

  const content = (
    <div className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <div className="relative group">
        {glow && (
          <div className="absolute -inset-1 rounded-xl bg-gradient-to-r from-cyan-500/30 to-blue-600/30 blur-sm opacity-70 group-hover:opacity-100 transition duration-300 pointer-events-none" />
        )}
        <div
          className={`relative ${cfg.container} rounded-xl bg-zinc-900/90 border border-zinc-700/80 flex items-center justify-center overflow-hidden shadow-md shadow-cyan-950/20 group-hover:border-cyan-500/50 transition-all`}
        >
          {!imageError ? (
            <Image
              src="/logo.png"
              alt="GitProfile Logo"
              width={cfg.img}
              height={cfg.img}
              className="object-contain w-full h-full p-1 transition-transform group-hover:scale-105"
              onError={() => setImageError(true)}
              priority
            />
          ) : (
            <Zap className="w-4 h-4 fill-cyan-400/20 text-cyan-400" />
          )}
        </div>
      </div>

      {showText && (
        <div className="flex items-center gap-1.5 leading-none">
          <span className={`font-extrabold tracking-tight text-white ${cfg.text}`}>
            GitProfile
            {textSuffix && (
              <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent ml-1 font-semibold">
                {textSuffix}
              </span>
            )}
          </span>
          {badgeText && (
            <span
              className={`ml-1.5 rounded-full bg-zinc-900/90 text-zinc-300 border border-zinc-800 font-semibold uppercase tracking-wider ${cfg.badge}`}
            >
              {badgeText}
            </span>
          )}
        </div>
      )}
    </div>
  );

  if (onClick) {
    return (
      <button
        type="button"
        onClick={onClick}
        className="text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded-xl"
      >
        {content}
      </button>
    );
  }

  return content;
}
