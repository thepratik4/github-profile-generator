'use client';

import React from 'react';
import { TerminalCardConfig, ProfileIdentity } from '@/types/profile';

interface CyberTerminalCardPreviewProps {
  identity: ProfileIdentity;
  config?: TerminalCardConfig;
  className?: string;
  onClick?: () => void;
}

export function CyberTerminalCardPreview({ identity, config, className = '', onClick }: CyberTerminalCardPreviewProps) {
  const username = identity.username || 'developer';
  const avatarUrl = identity.avatarUrl || `https://github.com/${username}.png`;
  
  // Dynamic fields: only use if explicitly provided
  const os = config?.os?.trim() || '';
  const uptime = config?.uptime?.trim() || '';
  const host = config?.host?.trim() || identity.company?.trim() || '';
  const role = config?.role?.trim() || identity.headline?.trim() || '';
  const ide = config?.ide?.trim() || '';
  const languages = config?.programmingLanguages?.trim() || '';
  const frameworks = config?.frameworks?.trim() || '';
  const spoken = config?.spokenLanguages?.trim() || '';
  
  const repos = config?.repos ?? (identity ? 0 : undefined);
  const contributed = config?.contributedRepos;
  const stars = config?.stars;
  const commits = config?.commits;
  const followers = config?.followers;
  const linesOfCode = config?.linesOfCode ? config.linesOfCode.toLocaleString() : undefined;
  const linesAdded = config?.linesAdded ? config.linesAdded.toLocaleString() : undefined;
  const linesDeleted = config?.linesDeleted ? config.linesDeleted.toLocaleString() : undefined;
  const theme = config?.themeColor || 'cyan';

  const avatarEffect = config?.avatarEffect || 'photo_clean';

  // Theme color maps
  let accentCyan = 'text-[#58a6ff]';
  let accentBorder = 'border-[#58a6ff]';
  let ringShadow = 'shadow-[0_0_25px_rgba(88,166,255,0.4)]';
  let dotColor = 'text-[#30363d]';
  let handleColor = 'text-[#58a6ff]';
  let ringGlow = 'rgba(88,166,255,0.2)';
  
  if (theme === 'matrix_green') {
    accentCyan = 'text-[#39d353]';
    accentBorder = 'border-[#39d353]';
    ringShadow = 'shadow-[0_0_25px_rgba(57,211,83,0.4)]';
    dotColor = 'text-[#1f3d2b]';
    handleColor = 'text-[#39d353]';
    ringGlow = 'rgba(57,211,83,0.2)';
  } else if (theme === 'amber') {
    accentCyan = 'text-[#f0883e]';
    accentBorder = 'border-[#f0883e]';
    ringShadow = 'shadow-[0_0_25px_rgba(240,136,62,0.4)]';
    dotColor = 'text-[#4a2f1b]';
    handleColor = 'text-[#f0883e]';
    ringGlow = 'rgba(240,136,62,0.2)';
  } else if (theme === 'dracula') {
    accentCyan = 'text-[#bd93f9]';
    accentBorder = 'border-[#bd93f9]';
    ringShadow = 'shadow-[0_0_25px_rgba(189,147,249,0.4)]';
    dotColor = 'text-[#6272a4]';
    handleColor = 'text-[#ff79c6]';
    ringGlow = 'rgba(189,147,249,0.2)';
  } else if (theme === 'tokyonight') {
    accentCyan = 'text-[#7aa2f7]';
    accentBorder = 'border-[#7aa2f7]';
    ringShadow = 'shadow-[0_0_25px_rgba(122,162,247,0.4)]';
    dotColor = 'text-[#414868]';
    handleColor = 'text-[#7aa2f7]';
    ringGlow = 'rgba(122,162,247,0.2)';
  }

  // Avatar image styling filter
  let avatarFilter = 'contrast(105%) brightness(102%)';
  let avatarOverlay = null;

  if (avatarEffect === 'pixel_cyber' || avatarEffect === 'subtle_monochrome') {
    avatarFilter = 'grayscale(100%) contrast(115%) brightness(105%)';
  } else if (avatarEffect === 'halftone_ascii') {
    avatarFilter = 'contrast(115%) brightness(105%)';
    avatarOverlay = (
      <div
        className="absolute inset-0 pointer-events-none opacity-15 mix-blend-overlay"
        style={{
          backgroundImage: 'radial-gradient(circle, #ffffff 1px, transparent 1px)',
          backgroundSize: '4px 4px',
        }}
      />
    );
  } else if (avatarEffect === 'ascii_simple') {
    avatarFilter = 'contrast(110%) saturate(110%)';
  }

  const makeDots = (label: string, value: string, targetLength: number = 32) => {
    const count = Math.max(2, targetLength - label.length - value.length);
    return '.'.repeat(count);
  };

  const hasSystemSpecs = Boolean(os || uptime || host || role || ide);
  const hasTechSpecs = Boolean(languages || frameworks || spoken);
  const hasStats = Boolean(repos !== undefined || stars !== undefined || followers !== undefined || commits !== undefined);

  return (
    <div
      onClick={onClick}
      className={`relative w-full max-w-3xl my-4 rounded-2xl bg-[#0b0f19] border border-[#1f293d] p-5 sm:p-7 shadow-2xl overflow-hidden font-mono select-text transition-all duration-200 ${
        onClick ? 'cursor-pointer hover:border-blue-500/50 hover:shadow-[0_0_25px_rgba(59,130,246,0.15)]' : ''
      } ${className}`}
    >
      {/* Background ambient glow */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-900/10 rounded-full blur-3xl pointer-events-none" />

      <div className="flex flex-col md:flex-row items-center gap-6 md:gap-8">
        {/* Left Column: Crisp High-Fidelity Avatar with Cyber Glow Ring */}
        <div className="flex flex-col items-center shrink-0">
          <div className="relative">
            {/* Outer Neon Cyber Ring */}
            <div 
              className={`w-36 h-36 sm:w-44 sm:h-44 rounded-full border-2 ${accentBorder} p-1.5 ${ringShadow} flex items-center justify-center bg-zinc-950/90 transition-all duration-300`}
              style={{
                boxShadow: `0 0 25px ${ringGlow}`,
              }}
            >
              {/* Crisp Avatar Cutout Base */}
              <div className="relative w-full h-full rounded-full overflow-hidden bg-zinc-900 flex items-center justify-center shadow-inner">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={avatarUrl}
                  alt={username}
                  className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                  style={{
                    filter: avatarFilter,
                  }}
                />
                {avatarOverlay}
              </div>
            </div>
          </div>

          <span className={`mt-3 text-sm sm:text-base font-bold tracking-wide ${handleColor}`}>
            @{username}
          </span>
        </div>

        {/* Right Column: Neofetch Terminal Data (100% Dynamic) */}
        <div className="flex-1 w-full space-y-1.5 text-xs sm:text-[13px] leading-relaxed text-zinc-300">
          {/* Header Line */}
          <div className="pb-1 border-b border-zinc-800/80 flex items-center gap-1 font-semibold">
            <span className={`${accentCyan} text-sm`}>{username}</span>
            <span className="text-zinc-600 truncate">----------------------------------------</span>
          </div>

          {/* System Specs (Only displayed if values exist) */}
          {hasSystemSpecs && (
            <div className="space-y-0.5 pt-1">
              {os && (
                <div className="flex items-center">
                  <span className={accentCyan}>. OS:</span>
                  <span className={`mx-1 ${dotColor}`}>{makeDots('OS', os)}</span>
                  <span className="text-white font-medium">{os}</span>
                </div>
              )}

              {uptime && (
                <div className="flex items-center">
                  <span className={accentCyan}>. Uptime:</span>
                  <span className={`mx-1 ${dotColor}`}>{makeDots('Uptime', uptime)}</span>
                  <span className="text-zinc-300">{uptime}</span>
                </div>
              )}

              {host && (
                <div className="flex items-center">
                  <span className={accentCyan}>. Host:</span>
                  <span className={`mx-1 ${dotColor}`}>{makeDots('Host', host)}</span>
                  <span className="text-white font-medium">{host}</span>
                </div>
              )}

              {role && (
                <div className="flex items-center">
                  <span className={accentCyan}>. Role:</span>
                  <span className={`mx-1 ${dotColor}`}>{makeDots('Role', role)}</span>
                  <span className="text-white font-medium">{role}</span>
                </div>
              )}

              {ide && (
                <div className="flex items-center">
                  <span className={accentCyan}>. IDE:</span>
                  <span className={`mx-1 ${dotColor}`}>{makeDots('IDE', ide)}</span>
                  <span className="text-white font-medium">{ide}</span>
                </div>
              )}
            </div>
          )}

          {/* Tech Stack (Only displayed if values exist) */}
          {hasTechSpecs && (
            <div className="space-y-0.5 pt-1">
              {languages && (
                <div className="flex items-center">
                  <span className={accentCyan}>. Languages.Programming:</span>
                  <span className={`mx-1 ${dotColor}`}>{makeDots('Languages.Programming', languages)}</span>
                  <span className="text-white font-medium">{languages}</span>
                </div>
              )}

              {frameworks && (
                <div className="flex items-center">
                  <span className={accentCyan}>. Frameworks:</span>
                  <span className={`mx-1 ${dotColor}`}>{makeDots('Frameworks', frameworks)}</span>
                  <span className="text-white font-medium">{frameworks}</span>
                </div>
              )}

              {spoken && (
                <div className="flex items-center">
                  <span className={accentCyan}>. Spoken:</span>
                  <span className={`mx-1 ${dotColor}`}>{makeDots('Spoken', spoken)}</span>
                  <span className="text-zinc-300">{spoken}</span>
                </div>
              )}
            </div>
          )}

          {/* Stats Subheader (Only displayed if values exist) */}
          {hasStats && (
            <div className="pt-1.5">
              <div className="flex items-center gap-1 font-semibold">
                <span className={accentCyan}>- GitHub Stats</span>
                <span className="text-zinc-600 truncate">---------------------------------------</span>
              </div>

              <div className="space-y-0.5 pt-1">
                {(repos !== undefined || stars !== undefined) && (
                  <div className="flex flex-wrap items-center">
                    {repos !== undefined && (
                      <>
                        <span className={accentCyan}>. Repos:</span>
                        <span className="text-white ml-1 font-medium">... {repos}</span>
                        {contributed !== undefined && contributed > 0 && (
                          <span className={`ml-1 ${handleColor}`}>&#123;Contributed: {contributed}&#125;</span>
                        )}
                      </>
                    )}
                    {stars !== undefined && (
                      <>
                        <span className={`mx-1.5 ${dotColor}`}>|</span>
                        <span className={accentCyan}>Stars:</span>
                        <span className="text-white ml-1 font-medium">.......... {stars}</span>
                      </>
                    )}
                  </div>
                )}

                {(commits !== undefined || followers !== undefined) && (
                  <div className="flex flex-wrap items-center">
                    {commits !== undefined && (
                      <>
                        <span className={accentCyan}>. Commits:</span>
                        <span className={`mx-1 ${dotColor}`}>{makeDots('Commits', commits.toString(), 20)}</span>
                        <span className="text-white font-medium">{commits}</span>
                      </>
                    )}
                    {followers !== undefined && (
                      <>
                        {commits !== undefined && <span className={`mx-1.5 ${dotColor}`}>|</span>}
                        <span className={accentCyan}>Followers:</span>
                        <span className="text-white ml-1 font-medium">...... {followers}</span>
                      </>
                    )}
                  </div>
                )}

                {linesOfCode && (
                  <div className="flex flex-wrap items-center">
                    <span className={accentCyan}>. Lines of Code on GitHub:</span>
                    <span className="text-white ml-1 font-medium">{linesOfCode}</span>
                    {(linesAdded || linesDeleted) && (
                      <>
                        <span className="text-zinc-400 ml-1">(</span>
                        {linesAdded && <span className="text-emerald-400 font-semibold">{linesAdded}++</span>}
                        {linesAdded && linesDeleted && <span className="text-zinc-400">, </span>}
                        {linesDeleted && <span className="text-rose-400 font-semibold">{linesDeleted}--</span>}
                        <span className="text-zinc-400">)</span>
                      </>
                    )}
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
