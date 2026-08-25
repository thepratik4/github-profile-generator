'use client';

import React, { useState } from 'react';
import { CURATED_GIF_GALLERY } from '@/lib/gif-gallery';
import { GifMediaItem } from '@/types/profile';
import {
  Sparkles,
  X,
  Image as ImageIcon,
  Check,
  Copy,
  ExternalLink,
  Plus,
  Search,
  Terminal,
  Palette,
  Gamepad2,
  Coffee,
  Layers,
  Link2,
} from 'lucide-react';

interface GifGalleryModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectGif: (url: string, title: string, placement: 'header' | 'about' | 'footer') => void;
  currentGifUrl?: string;
}

export function GifGalleryModal({
  isOpen,
  onClose,
  onSelectGif,
  currentGifUrl,
}: GifGalleryModalProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [customUrl, setCustomUrl] = useState('');
  const [customCaption, setCustomCaption] = useState('');
  const [targetPlacement, setTargetPlacement] = useState<'header' | 'about' | 'footer'>('header');
  const [searchQuery, setSearchQuery] = useState('');
  const [copiedUrl, setCopiedUrl] = useState<string | null>(null);

  if (!isOpen) return null;

  const categories = [
    { id: 'all', label: 'All Visuals', icon: Layers },
    { id: 'coding', label: 'Hacker & Coding', icon: Terminal },
    { id: 'banners', label: 'Animated Banners', icon: Palette },
    { id: 'retro_pixel', label: 'Retro 8-Bit', icon: Gamepad2 },
    { id: 'anime_lofi', label: 'Lofi & Anime', icon: Coffee },
    { id: 'minimal', label: 'Space & Minimal', icon: Sparkles },
  ];

  const filteredGifs = CURATED_GIF_GALLERY.filter((item) => {
    const matchesCat = selectedCategory === 'all' || item.category === selectedCategory;
    const matchesSearch = !searchQuery || item.title.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  const handleApplyCustom = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customUrl.trim()) return;
    onSelectGif(customUrl.trim(), customCaption || 'Developer Animation', targetPlacement);
    onClose();
  };

  const handleCopy = (url: string) => {
    navigator.clipboard.writeText(url);
    setCopiedUrl(url);
    setTimeout(() => setCopiedUrl(null), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative w-full max-w-4xl max-h-[90vh] flex flex-col rounded-2xl bg-zinc-900 border border-zinc-700/80 shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-zinc-800 bg-zinc-950/80">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white shadow-md">
              <ImageIcon className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-bold text-white text-base">GIF & Animated Visual Gallery</h3>
              <p className="text-xs text-zinc-400">
                Embed high-aesthetic coding GIFs, retro pixel animations, or your own custom media.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* Target Placement Picker */}
          <div className="flex flex-wrap items-center justify-between gap-4 p-3.5 rounded-xl bg-zinc-950/60 border border-zinc-800">
            <span className="text-xs font-semibold text-zinc-300 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-blue-400" />
              Embed Placement Target:
            </span>
            <div className="flex items-center gap-2">
              {[
                { id: 'header', label: 'Top Header Banner' },
                { id: 'about', label: 'About Me Showcase' },
                { id: 'footer', label: 'Footer Accent' },
              ].map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setTargetPlacement(p.id as any)}
                  className={`px-3 py-1 text-xs rounded-lg font-medium transition-all ${
                    targetPlacement === p.id
                      ? 'bg-blue-600 text-white shadow-md shadow-blue-600/30'
                      : 'bg-zinc-800/80 text-zinc-400 hover:text-zinc-200'
                  }`}
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>

          {/* Custom URL Input Bar */}
          <form onSubmit={handleApplyCustom} className="p-4 rounded-xl bg-zinc-950/80 border border-zinc-800 space-y-3">
            <span className="text-xs font-semibold text-zinc-300 flex items-center gap-1.5">
              <Link2 className="w-3.5 h-3.5 text-cyan-400" />
              <span>Or Embed Any Custom GIF / Image URL</span>
            </span>
            <div className="flex flex-col sm:flex-row gap-2">
              <input
                type="url"
                value={customUrl}
                onChange={(e) => setCustomUrl(e.target.value)}
                placeholder="https://media.giphy.com/media/.../giphy.gif or https://...image.png"
                className="flex-1 px-3 py-2 rounded-lg bg-zinc-900 border border-zinc-700 text-xs text-white placeholder-zinc-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
              />
              <button
                type="submit"
                disabled={!customUrl.trim()}
                className="px-4 py-2 rounded-lg bg-white hover:bg-zinc-200 disabled:opacity-40 text-zinc-950 text-xs font-semibold flex items-center justify-center gap-1.5 transition-all shadow-md active:scale-95"
              >
                <Plus className="w-3.5 h-3.5 text-zinc-900" />
                <span>Embed URL</span>
              </button>
            </div>
          </form>

          {/* Category Tabs & Search */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2">
            <div className="flex flex-wrap items-center gap-1.5">
              {categories.map((cat) => {
                const Icon = cat.icon;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors flex items-center gap-1.5 ${
                      selectedCategory === cat.id
                        ? 'bg-zinc-700 text-white shadow-sm'
                        : 'bg-zinc-800/60 text-zinc-400 hover:text-zinc-200'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <span>{cat.label}</span>
                  </button>
                );
              })}
            </div>

            <div className="relative">
              <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search GIFs..."
                className="w-full sm:w-48 pl-8 pr-3 py-1.5 rounded-lg bg-zinc-950 border border-zinc-800 text-xs text-zinc-200 placeholder-zinc-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
              />
            </div>
          </div>

          {/* Grid of GIFs */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredGifs.map((item) => {
              const isSelected = currentGifUrl === item.url;
              return (
                <div
                  key={item.id}
                  className={`group relative flex flex-col rounded-xl overflow-hidden border transition-all ${
                    isSelected
                      ? 'border-blue-500 ring-2 ring-blue-500/40 bg-zinc-950'
                      : 'border-zinc-800 hover:border-zinc-700 bg-zinc-950/60'
                  }`}
                >
                  {/* Image container */}
                  <div className="relative w-full h-36 bg-black flex items-center justify-center overflow-hidden">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={item.url}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      loading="lazy"
                    />
                    {isSelected && (
                      <div className="absolute top-2 right-2 px-2 py-0.5 rounded-md bg-blue-600 text-white text-[10px] font-bold flex items-center gap-1 shadow">
                        <Check className="w-3 h-3" />
                        Active
                      </div>
                    )}
                  </div>

                  {/* Info & Action footer */}
                  <div className="p-3 flex items-center justify-between gap-2 border-t border-zinc-800/80">
                    <div className="truncate">
                      <span className="font-semibold text-xs text-white block truncate">{item.title}</span>
                      <span className="text-[10px] text-zinc-500 block truncate">{item.author}</span>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => handleCopy(item.url)}
                        title="Copy GIF URL"
                        className="p-1.5 rounded bg-zinc-800 hover:bg-zinc-700 text-zinc-300 text-[10px] transition-colors"
                      >
                        {copiedUrl === item.url ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          onSelectGif(item.url, item.title, targetPlacement);
                          onClose();
                        }}
                        className="px-2.5 py-1 rounded bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold flex items-center gap-1 transition-all shadow"
                      >
                        <span>Apply</span>
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Modal Footer */}
        <div className="px-6 py-3 border-t border-zinc-800 bg-zinc-950 flex items-center justify-between text-xs text-zinc-400">
          <span>GIFs are directly embeddable in GitHub README markdown.</span>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-200 font-medium transition-colors"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
}
