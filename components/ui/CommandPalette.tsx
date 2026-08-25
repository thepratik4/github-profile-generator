'use client';

import React, { useState, useEffect } from 'react';
import {
  Search,
  Layers,
  Sparkles,
  Copy,
  Download,
  Award,
  Github,
  Trash2,
  FileCode,
  Sliders,
  X,
} from 'lucide-react';
import { TemplatePreset } from '@/types/profile';
import { TEMPLATE_DEFINITIONS } from '@/lib/templates';

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectTemplate: (preset: TemplatePreset) => void;
  onCopyMarkdown: () => void;
  onDownloadMarkdown: () => void;
  onExportJson: () => void;
  onOpenHealth: () => void;
  onOpenPublish: () => void;
  onSelectSection: (sectionType: string) => void;
}

export function CommandPalette({
  isOpen,
  onClose,
  onSelectTemplate,
  onCopyMarkdown,
  onDownloadMarkdown,
  onExportJson,
  onOpenHealth,
  onOpenPublish,
  onSelectSection,
}: CommandPaletteProps) {
  const [query, setQuery] = useState('');

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        // Toggle handled by parent
      }
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const actions = [
    { id: 'copy', title: 'Copy README to Clipboard', icon: Copy, category: 'Actions', run: onCopyMarkdown },
    { id: 'download', title: 'Download README.md', icon: Download, category: 'Actions', run: onDownloadMarkdown },
    { id: 'export-json', title: 'Export profile-config.json', icon: FileCode, category: 'Actions', run: onExportJson },
    { id: 'health', title: 'View Profile Health & Quality Score', icon: Award, category: 'Actions', run: onOpenHealth },
    { id: 'publish', title: 'Publish Directly to GitHub', icon: Github, category: 'Actions', run: onOpenPublish },
    
    // Templates
    ...Object.values(TEMPLATE_DEFINITIONS).map((tmpl) => ({
      id: `tmpl-${tmpl.id}`,
      title: `Switch to Theme: ${tmpl.name}`,
      desc: tmpl.description,
      icon: Layers,
      category: 'Templates',
      run: () => onSelectTemplate(tmpl.id),
    })),

    // Sections
    { id: 'sec-header', title: 'Edit Section: Header & Banner', icon: Sliders, category: 'Sections', run: () => onSelectSection('header') },
    { id: 'sec-about', title: 'Edit Section: About Me', icon: Sliders, category: 'Sections', run: () => onSelectSection('about') },
    { id: 'sec-skills', title: 'Edit Section: Technical Skills', icon: Sliders, category: 'Sections', run: () => onSelectSection('skills') },
    { id: 'sec-projects', title: 'Edit Section: Featured Projects', icon: Sliders, category: 'Sections', run: () => onSelectSection('featured_projects') },
    { id: 'sec-stats', title: 'Edit Section: GitHub Stats Widgets', icon: Sliders, category: 'Sections', run: () => onSelectSection('github_stats') },
    { id: 'sec-experience', title: 'Edit Section: Experience Timeline', icon: Sliders, category: 'Sections', run: () => onSelectSection('experience') },
    { id: 'sec-socials', title: 'Edit Section: Connect & Socials', icon: Sliders, category: 'Sections', run: () => onSelectSection('social_links') },
  ];

  const filtered = actions.filter((a) => {
    const q = query.toLowerCase();
    return a.title.toLowerCase().includes(q) || a.category.toLowerCase().includes(q);
  });

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 p-4 bg-black/75 backdrop-blur-sm animate-fadeIn">
      <div className="w-full max-w-xl flex flex-col rounded-2xl bg-zinc-950 border border-zinc-800 shadow-2xl overflow-hidden text-zinc-100">
        {/* Search Header */}
        <div className="flex items-center px-4 py-3.5 border-b border-zinc-800 bg-zinc-900/60">
          <Search className="w-4 h-4 text-zinc-400 mr-2.5 shrink-0" />
          <input
            id="input-command-palette-search"
            autoFocus
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Type a command, theme, or section..."
            className="w-full bg-transparent text-sm text-zinc-100 placeholder-zinc-500 focus:outline-none"
          />
          <kbd className="hidden sm:inline-block px-2 py-0.5 text-[10px] font-mono bg-zinc-800 text-zinc-400 rounded border border-zinc-700">
            ESC
          </kbd>
        </div>

        {/* Action List */}
        <div className="max-h-80 overflow-y-auto p-2 space-y-1">
          {filtered.length === 0 ? (
            <div className="py-8 text-center text-xs text-zinc-500">No matching commands found</div>
          ) : (
            filtered.map((action) => {
              const Icon = action.icon;
              return (
                <button
                  key={action.id}
                  type="button"
                  onClick={() => {
                    action.run();
                    onClose();
                  }}
                  className="w-full flex items-center justify-between px-3 py-2 rounded-xl text-left hover:bg-zinc-800/80 text-xs transition-colors group"
                >
                  <div className="flex items-center gap-2.5">
                    <Icon className="w-4 h-4 text-zinc-400 group-hover:text-blue-400 transition-colors" />
                    <span className="text-zinc-200 group-hover:text-white font-medium">{action.title}</span>
                  </div>
                  <span className="text-[10px] uppercase font-semibold text-zinc-500 group-hover:text-zinc-400">
                    {action.category}
                  </span>
                </button>
              );
            })
          )}
        </div>

        {/* Footer */}
        <div className="px-4 py-2 border-t border-zinc-800/80 bg-zinc-900/40 text-[11px] text-zinc-500 flex items-center justify-between">
          <span>Navigate with mouse or keyboard</span>
          <span>GitProfile Pro</span>
        </div>
      </div>
    </div>
  );
}
