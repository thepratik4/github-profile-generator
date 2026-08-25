'use client';

import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  Sparkles,
  Github,
  ArrowRight,
  ShieldCheck,
  Cpu,
  Terminal,
  Code2,
  GitBranch,
  FileCode2,
  Zap,
} from 'lucide-react';
import { GitHubRepoButton } from '@/components/ui/GitHubRepoButton';

interface HeroSectionProps {
  onStart: (username?: string) => void;
  onExploreTemplates: () => void;
}

export function HeroSection({ onStart, onExploreTemplates }: HeroSectionProps) {
  const [usernameInput, setUsernameInput] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onStart(usernameInput.trim() || undefined);
  };

  return (
    <section className="relative pt-12 pb-20 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto text-center">
      {/* Background Architectural Subtle Lighting */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[320px] bg-gradient-to-b from-cyan-500/10 via-blue-500/5 to-transparent blur-[140px] rounded-full pointer-events-none -z-10" />

      {/* Top Pill & GitHub Stars/Forks Badge */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-wrap items-center justify-center gap-3 mb-8"
      >
        <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-zinc-900/90 border border-zinc-800/90 text-xs text-zinc-300 backdrop-blur-xl shadow-sm hover:border-zinc-700 transition-colors">
          <span className="flex h-2 w-2 rounded-full bg-emerald-400 ring-4 ring-emerald-400/20" />
          <span className="font-mono font-medium text-zinc-200">git profile --generate</span>
          <span className="text-zinc-600">|</span>
          <span className="text-zinc-400 flex items-center gap-1">
            <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
            <span>Zero-Hallucination Engine</span>
          </span>
        </div>

        <GitHubRepoButton variant="navbar" />
      </motion.div>

      {/* Headline: Clean, Crisp, High-Contrast Titanium & Cyan */}
      <motion.h1
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white max-w-4xl mx-auto leading-[1.08] mb-6"
      >
        Turn your GitHub into a{' '}
        <span className="block sm:inline">
          Profile That{' '}
          <span className="relative inline-block">
            <span className="bg-gradient-to-b from-white via-zinc-100 to-zinc-300 bg-clip-text text-transparent">
              Gets Noticed
            </span>
            <span className="text-cyan-400">.</span>
            <span className="absolute -bottom-1 left-0 right-0 h-[2px] bg-gradient-to-r from-cyan-400/80 via-blue-500/60 to-transparent rounded-full" />
          </span>
        </span>
      </motion.h1>

      {/* Subheading */}
      <motion.p
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="text-base sm:text-lg lg:text-xl text-zinc-400 max-w-2xl mx-auto mb-10 leading-relaxed font-normal"
      >
        Connect your GitHub, optionally fuse your resume, and generate a personalized, high-converting developer profile README in seconds.
      </motion.p>

      {/* Interactive Quick Start Form */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="max-w-lg mx-auto mb-8"
      >
        <form
          onSubmit={handleSubmit}
          className="p-1.5 rounded-2xl bg-zinc-900/90 border border-zinc-800 shadow-2xl backdrop-blur-xl flex flex-col sm:flex-row gap-2 focus-within:border-zinc-700 focus-within:ring-1 focus-within:ring-cyan-500/30 transition-all"
        >
          <div className="relative flex-1 flex items-center">
            <div className="pl-3.5 pr-2 flex items-center pointer-events-none text-zinc-400">
              <Github className="w-5 h-5" />
            </div>
            <input
              id="input-landing-hero-username"
              type="text"
              value={usernameInput}
              onChange={(e) => setUsernameInput(e.target.value)}
              placeholder="Enter GitHub username..."
              className="w-full bg-transparent pr-4 py-2.5 text-zinc-100 placeholder-zinc-500 text-sm focus:outline-none font-medium"
            />
          </div>
          <button
            id="btn-landing-build-profile"
            type="submit"
            className="px-6 py-2.5 rounded-xl bg-white hover:bg-zinc-200 text-zinc-950 font-bold text-sm flex items-center justify-center gap-2 transition-all shadow-md active:scale-95 shrink-0"
          >
            <span>Build My Profile</span>
            <ArrowRight className="w-4 h-4 text-zinc-900" />
          </button>
        </form>

        {/* Quick tryout chips with Lucide icons */}
        <div className="flex items-center justify-center gap-3 mt-3.5 text-xs text-zinc-400">
          <span className="flex items-center gap-1 text-zinc-500">
            <Code2 className="w-3.5 h-3.5" />
            <span>Try sample:</span>
          </span>
          <button
            type="button"
            onClick={() => onStart('demo')}
            className="text-zinc-300 hover:text-white font-medium hover:underline flex items-center gap-1 transition-colors"
          >
            <GitBranch className="w-3 h-3 text-cyan-400" />
            <span>Full-Stack Demo</span>
          </button>
          <span className="text-zinc-700">•</span>
          <button
            type="button"
            onClick={onExploreTemplates}
            className="text-zinc-400 hover:text-zinc-200 font-medium hover:underline flex items-center gap-1 transition-colors"
          >
            <FileCode2 className="w-3 h-3 text-blue-400" />
            <span>Explore 8 Presets</span>
          </button>
        </div>
      </motion.div>

      {/* Trust & Engineering Pillars with Lucide Icons */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="flex flex-wrap items-center justify-center gap-8 text-xs text-zinc-400 pt-6 border-t border-zinc-900/80 max-w-2xl mx-auto"
      >
        <div className="flex items-center gap-2">
          <div className="p-1 rounded-md bg-emerald-500/10 border border-emerald-500/20 text-emerald-400">
            <ShieldCheck className="w-3.5 h-3.5" />
          </div>
          <span>No manual form fatigue</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="p-1 rounded-md bg-cyan-500/10 border border-cyan-500/20 text-cyan-400">
            <Cpu className="w-3.5 h-3.5" />
          </div>
          <span>Auto repo curation</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="p-1 rounded-md bg-zinc-800 border border-zinc-700 text-zinc-300">
            <Terminal className="w-3.5 h-3.5" />
          </div>
          <span>Deterministic Markdown</span>
        </div>
      </motion.div>
    </section>
  );
}
