'use client';

import React from 'react';
import { TEMPLATE_DEFINITIONS } from '@/lib/templates';
import { TemplatePreset } from '@/types/profile';
import { Layers, ArrowRight, Sparkles } from 'lucide-react';

interface TemplateGalleryProps {
  onSelectTemplate: (preset: TemplatePreset) => void;
}

export function TemplateGallery({ onSelectTemplate }: TemplateGalleryProps) {
  const templates = Object.values(TEMPLATE_DEFINITIONS);

  return (
    <section id="templates-gallery" className="py-20 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto border-t border-zinc-900">
      <div className="text-center max-w-2xl mx-auto mb-14">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight mb-3">
          8 Curated Visual Archetypes
        </h2>
        <p className="text-sm text-zinc-400">
          Pick an aesthetic that matches your personal brand. Switch themes with a single click at any time.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {templates.map((tmpl) => (
          <div
            key={tmpl.id}
            className="group relative p-5 rounded-2xl border border-zinc-850 bg-zinc-900/40 hover:bg-zinc-900/80 hover:border-zinc-700 transition-all flex flex-col justify-between shadow-sm hover:shadow-xl"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm font-bold text-white group-hover:text-cyan-400 transition-colors">
                  {tmpl.name}
                </span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-zinc-800 text-zinc-400 border border-zinc-700/60">
                  {tmpl.badge}
                </span>
              </div>
              <p className="text-xs text-zinc-400 leading-relaxed font-normal">{tmpl.description}</p>
              <div className="pt-1">
                <span className="text-[11px] text-zinc-500 block">Best suited for:</span>
                <span className="text-xs text-zinc-300 font-medium">{tmpl.bestFor}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => onSelectTemplate(tmpl.id)}
              className="mt-5 w-full py-2 px-3 rounded-xl bg-zinc-800/90 hover:bg-white hover:text-zinc-950 text-zinc-200 text-xs font-semibold flex items-center justify-center gap-1.5 transition-all shadow-sm active:scale-95"
            >
              <span>Apply Preset</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}
