'use client';

import React from 'react';
import {
  Github,
  FileText,
  Sparkles,
  Layers,
  BarChart3,
  ShieldCheck,
  Zap,
  Sliders,
  CheckCircle2,
} from 'lucide-react';

export function FeatureShowcase() {
  const features = [
    {
      icon: Github,
      title: 'Automated GitHub Intelligence',
      description:
        'Analyzes your public repositories, language distribution, star counts, commit velocity, and topics to fingerprint your specialization without tedious manual entry.',
      badge: 'Zero Manual Forms',
    },
    {
      icon: FileText,
      title: 'Intelligent Resume Fusion',
      description:
        'Upload your resume to extract career experience, achievements, and formal education. Automatically detects and resolves title discrepancies with conflict resolution UI.',
      badge: 'PDF / DOCX / TXT',
    },
    {
      icon: Sparkles,
      title: 'Zero-Hallucination AI',
      description:
        'Synthesizes your developer identity using verified evidence. Never invents employers, false metrics, or unverified skills. Choose from 6 tailored writing tones.',
      badge: 'Strict Evidence Grounding',
    },
    {
      icon: Layers,
      title: '8 Distinct Visual Themes',
      description:
        'From clean minimalist typography to dynamic terminal CLI styles, recruiter-focused bullet grids, and visual showcase cards with customizable SVG banners.',
      badge: 'Live Hot-Swapping',
    },
    {
      icon: BarChart3,
      title: 'Rich GitHub Stats Widgets',
      description:
        'Embed live dynamic commit streaks, top languages, trophy cabinets, profile view counters, and contribution snakes with curated color schemes.',
      badge: 'Live SVGs',
    },
    {
      icon: Zap,
      title: '1-Click Direct GitHub Publishing',
      description:
        'Preview unified diffs and publish directly to your special {username}/{username} GitHub repository, or copy clean, deterministic Markdown instantly.',
      badge: 'Instant Sync',
    },
  ];

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto border-t border-zinc-900">
      <div className="text-center max-w-2xl mx-auto mb-14">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight mb-3">
          Built for Software Engineers, by Engineers
        </h2>
        <p className="text-sm text-zinc-400">
          Everything you need to craft an authentic, high-impact GitHub profile that stands out to hiring managers and open-source collaborators.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {features.map((f, idx) => {
          const Icon = f.icon;
          return (
            <div
              key={idx}
              className="p-6 rounded-2xl border border-zinc-850 bg-zinc-900/40 hover:bg-zinc-900/80 hover:border-zinc-700 transition-all space-y-4 flex flex-col justify-between group shadow-sm hover:shadow-xl"
            >
              <div className="space-y-3.5">
                <div className="flex items-center justify-between">
                  <div className="w-10 h-10 rounded-xl bg-zinc-800/80 border border-zinc-700/60 flex items-center justify-center text-zinc-200 group-hover:text-cyan-400 group-hover:border-cyan-500/40 transition-colors">
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="text-[10px] font-mono font-medium tracking-wide px-2.5 py-1 rounded-md bg-zinc-800/70 text-zinc-400 border border-zinc-700/50">
                    {f.badge}
                  </span>
                </div>
                <h3 className="text-base font-bold text-white tracking-tight group-hover:text-zinc-100 transition-colors">
                  {f.title}
                </h3>
                <p className="text-xs text-zinc-400 leading-relaxed font-normal">{f.description}</p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
