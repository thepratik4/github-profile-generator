'use client';

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Sparkles, Github, ArrowRight, ShieldCheck, Cpu, Code2, Terminal, Layers } from 'lucide-react';
import { Badge } from '@/components/ui/Badge';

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
    <section className="relative pt-12 pb-16 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto text-center">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[300px] bg-blue-600/15 blur-[120px] rounded-full pointer-events-none -z-10" />

      {/* Top Pill */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-zinc-900/80 border border-zinc-800 text-xs text-zinc-300 backdrop-blur-md mb-6 shadow-sm"
      >
        <span className="flex h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
        <span className="font-semibold text-white">Next-Gen GitHub README Generator</span>
        <span className="text-zinc-500">•</span>
        <span className="text-zinc-400">Zero Hallucination AI</span>
      </motion.div>

      {/* Headline */}
      <motion.h1
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white max-w-4xl mx-auto leading-[1.1] mb-6"
      >
        Turn your GitHub into a Profile That{' '}
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-300 to-purple-400">
          Gets Noticed.
        </span>
      </motion.h1>

      {/* Subheading */}
      <motion.p
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="text-base sm:text-lg lg:text-xl text-zinc-400 max-w-2xl mx-auto mb-10 leading-relaxed"
      >
        Connect your GitHub, optionally upload your resume, and generate a personalized, high-converting developer profile README in seconds.
      </motion.p>

      {/* Interactive Quick Start Form */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="max-w-md mx-auto mb-8"
      >
        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-2">
          <div className="relative flex-1">
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-zinc-500">
              <Github className="w-4 h-4" />
            </div>
            <input
              id="input-landing-hero-username"
              type="text"
              value={usernameInput}
              onChange={(e) => setUsernameInput(e.target.value)}
              placeholder="Enter GitHub username..."
              className="w-full pl-10 pr-4 py-3 rounded-xl bg-zinc-900/90 border border-zinc-700/80 text-zinc-100 placeholder-zinc-500 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all shadow-inner"
            />
          </div>
          <button
            id="btn-landing-build-profile"
            type="submit"
            className="px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm flex items-center justify-center gap-2 transition-all shadow-lg shadow-blue-600/30 shrink-0"
          >
            <span>Build My Profile</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        {/* Quick tryout chips */}
        <div className="flex items-center justify-center gap-2 mt-3 text-xs text-zinc-400">
          <span>Try sample:</span>
          <button
            type="button"
            onClick={() => onStart('demo')}
            className="text-blue-400 hover:text-blue-300 underline font-medium"
          >
            Full-Stack Demo
          </button>
          <span>•</span>
          <button
            type="button"
            onClick={onExploreTemplates}
            className="text-zinc-400 hover:text-zinc-200 underline font-medium"
          >
            Explore 8 Presets
          </button>
        </div>
      </motion.div>

      {/* Trust Badges */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="flex flex-wrap items-center justify-center gap-6 text-xs text-zinc-400 pt-4"
      >
        <div className="flex items-center gap-1.5">
          <ShieldCheck className="w-4 h-4 text-emerald-400" />
          <span>No manual form fatigue</span>
        </div>
        <div className="flex items-center gap-1.5">
          <Cpu className="w-4 h-4 text-blue-400" />
          <span>Auto repository curation</span>
        </div>
        <div className="flex items-center gap-1.5">
          <Terminal className="w-4 h-4 text-purple-400" />
          <span>Deterministic Markdown</span>
        </div>
      </motion.div>
    </section>
  );
}
