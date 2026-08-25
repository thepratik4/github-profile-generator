'use client';

import React, { useState, useMemo, memo } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import rehypeRaw from 'rehype-raw';
import { 
  Copy, 
  Check, 
  Smartphone, 
  Monitor, 
  Sparkles, 
  ChevronUp, 
  ChevronDown, 
  GripVertical, 
  Edit3, 
  EyeOff, 
  Image as ImageIcon,
  Layers,
  Sparkle,
  Star,
  FolderGit2,
  Zap,
  Code2,
} from 'lucide-react';
import { ProfileData, ProfileSection } from '@/types/profile';
import { generateMarkdown, generateSingleSectionMarkdown } from '@/lib/markdown-generator';
import { CyberTerminalCardPreview } from './CyberTerminalCardPreview';

interface ReadmePreviewProps {
  profile: ProfileData;
  className?: string;
  onEditSection?: (sectionId: string) => void;
  onMoveSection?: (index: number, direction: 'up' | 'down') => void;
  onReorderSections?: (dragIndex: number, dropIndex: number) => void;
  onToggleSection?: (sectionId: string) => void;
  onOpenGifModal?: () => void;
  showToolbar?: boolean;
  onOpenSetupGuide?: () => void;
}

// Fallback interactive image component for GitHub stats, Snake, LeetCode, badges, and GIF banners
const SmartReadmeImage = memo(function SmartReadmeImage({ 
  src, 
  alt, 
  profile, 
  onOpenGifModal, 
  onEditSection, 
  ...props 
}: React.ImgHTMLAttributes<HTMLImageElement> & { 
  profile: ProfileData;
  onOpenGifModal?: () => void;
  onEditSection?: (sectionId: string) => void;
}) {
  const [hasError, setHasError] = useState(false);
  const username = profile.identity?.username || 'developer';
  const srcStr = typeof src === 'string' ? src : '';

  // Detect if this image is the profile's GIF banner or header animation
  const isGifBanner = Boolean(
    (profile.gifBanner?.url && srcStr === profile.gifBanner.url) ||
    alt === 'Developer Animation' ||
    alt?.toLowerCase().includes('gif') ||
    srcStr.includes('.gif') ||
    srcStr.includes('giphy.com') ||
    srcStr.includes('tenor.com')
  );

  // If it's the snake animation, render the local animated SVG route directly
  if (srcStr && (srcStr.includes('github-contribution-grid-snake.svg') || srcStr.includes('/output/snake'))) {
    const snakeTheme = profile.statsConfig?.snakeTheme || 'matrix-green';
    const localSnakeUrl = `/api/snake?username=${encodeURIComponent(username)}&theme=${snakeTheme}`;
    return (
      <span className="block my-3 overflow-hidden rounded-xl border border-zinc-800 shadow-lg">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={localSnakeUrl}
          alt={alt || 'Contribution Snake Animation'}
          className="w-full h-auto rounded-xl"
        />
      </span>
    );
  }

  if (isGifBanner) {
    return (
      <span 
        onClick={(e) => {
          e.stopPropagation();
          if (onOpenGifModal) {
            onOpenGifModal();
          } else if (onEditSection) {
            onEditSection('header');
          }
        }}
        title="Click to edit GIF animation or change banner"
        className="group/gif relative inline-block my-2 cursor-pointer transition-all hover:ring-2 hover:ring-pink-500/80 rounded-xl overflow-hidden shadow-md"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={src}
          alt={alt || 'Developer Animation'}
          onError={() => setHasError(true)}
          className="rounded-xl object-contain max-h-56 max-w-full transition-transform duration-200 group-hover/gif:scale-[1.01]"
          {...props}
        />
        <span className="absolute inset-0 bg-black/40 opacity-0 group-hover/gif:opacity-100 transition-opacity flex items-center justify-center gap-2 backdrop-blur-[2px] text-white">
          <span className="px-3 py-1.5 rounded-lg bg-pink-600/90 text-white text-xs font-semibold flex items-center gap-1.5 shadow-lg">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Change / Edit GIF</span>
          </span>
        </span>
      </span>
    );
  }

  if (hasError) {
    // LeetCode Card fallback
    if (srcStr && (srcStr.includes('leetcard') || srcStr.includes('leetcode'))) {
      return (
        <span className="block my-3 p-4 rounded-xl bg-zinc-900/90 border border-amber-500/30 text-zinc-200 text-xs shadow-md">
          <span className="flex items-center justify-between border-b border-zinc-800 pb-2 mb-3">
            <span className="font-bold flex items-center gap-1.5 text-amber-400">
              <Zap className="w-3.5 h-3.5" />
              <span>LeetCode Profile: @{profile.leetcode?.username || username}</span>
            </span>
            <span className="text-[10px] px-2 py-0.5 rounded bg-zinc-800 text-zinc-400">Live Card</span>
          </span>
          <span className="grid grid-cols-3 gap-2 text-center">
            <span className="p-2 rounded bg-zinc-950/60 border border-emerald-800/40 block">
              <span className="text-[10px] text-emerald-400 block font-semibold">Easy</span>
              <span className="text-sm font-bold text-white block">120+</span>
            </span>
            <span className="p-2 rounded bg-zinc-950/60 border border-amber-800/40 block">
              <span className="text-[10px] text-amber-400 block font-semibold">Medium</span>
              <span className="text-sm font-bold text-white block">160+</span>
            </span>
            <span className="p-2 rounded bg-zinc-950/60 border border-red-800/40 block">
              <span className="text-[10px] text-red-400 block font-semibold">Hard</span>
              <span className="text-sm font-bold text-white block">35+</span>
            </span>
          </span>
        </span>
      );
    }

    // Stats Card fallback
    if (srcStr && (srcStr.includes('github-readme-stats') || srcStr.includes('streak-stats'))) {
      const totalStars = (profile.repositories || []).reduce((acc, r) => acc + (r?.stars || 0), 0);
      const topSkills = (profile.skills || []).slice(0, 3).map((s) => s?.name || '').filter(Boolean).join(', ');
      return (
        <span className="my-2 p-3.5 rounded-xl bg-zinc-900 border border-blue-500/30 text-zinc-200 text-xs inline-block min-w-[280px] shadow-sm">
          <span className="font-semibold text-blue-400 mb-1 flex items-center justify-between">
            <span>@{username}&apos;s GitHub Summary</span>
            <span className="text-[10px] text-emerald-400 font-mono">Synced</span>
          </span>
          <span className="space-y-1 text-[11px] text-zinc-300 block">
            <span className="flex items-center gap-1.5">
              <Star className="w-3 h-3 text-amber-400 fill-amber-400/20" />
              <span>Total Stars Earned: <strong>{totalStars}</strong></span>
            </span>
            <span className="flex items-center gap-1.5">
              <FolderGit2 className="w-3 h-3 text-cyan-400" />
              <span>Public Repositories: <strong>{profile.repositories?.length || 0}</strong></span>
            </span>
            <span className="flex items-center gap-1.5">
              <Code2 className="w-3 h-3 text-blue-400" />
              <span>Top Languages: <strong>{topSkills || 'TypeScript, React'}</strong></span>
            </span>
          </span>
        </span>
      );
    }

    return (
      <span className="inline-flex items-center gap-1 px-2.5 py-1 my-1 rounded bg-zinc-900 text-zinc-400 text-xs border border-zinc-800">
        <span>{alt || 'Widget Badge'}</span>
      </span>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt || ''}
      onError={() => setHasError(true)}
      className="inline-block max-w-full my-1 rounded transition-opacity duration-200"
      {...props}
    />
  );
});

// Memoized Section Markdown Renderer to prevent reloading GIFs on section hover
interface MemoizedSectionMarkdownProps {
  sectionId: string;
  markdown: string;
  profile: ProfileData;
  onOpenGifModal?: () => void;
  onEditSection?: (sectionId: string) => void;
}

const MemoizedSectionMarkdown = memo(function MemoizedSectionMarkdown({
  sectionId,
  markdown,
  profile,
  onOpenGifModal,
  onEditSection,
}: MemoizedSectionMarkdownProps) {
  const components = useMemo(() => ({
    h1: ({ node, ...props }: any) => (
      <h1
        className="text-2xl sm:text-3xl font-bold pb-2 border-b border-zinc-700/40 mt-2 mb-3 tracking-tight group-hover/sec:text-blue-400 transition-colors"
        {...props}
      />
    ),
    h2: ({ node, ...props }: any) => (
      <h2
        className="text-xl sm:text-2xl font-semibold pb-1.5 border-b border-zinc-700/30 mt-4 mb-3 tracking-tight group-hover/sec:text-blue-400 transition-colors"
        {...props}
      />
    ),
    h3: ({ node, ...props }: any) => (
      <h3
        className="text-lg sm:text-xl font-semibold mt-3 mb-2 tracking-tight group-hover/sec:text-blue-400 transition-colors"
        {...props}
      />
    ),
    p: ({ node, ...props }: any) => <div className="my-2 leading-relaxed text-sm sm:text-base" {...props} />,
    ul: ({ node, ...props }: any) => <ul className="list-disc pl-6 my-2 space-y-1 text-sm sm:text-base" {...props} />,
    ol: ({ node, ...props }: any) => <ol className="list-decimal pl-6 my-2 space-y-1 text-sm sm:text-base" {...props} />,
    li: ({ node, ...props }: any) => <li className="leading-relaxed" {...props} />,
    a: ({ node, ...props }: any) => (
      <a
        className="text-blue-400 hover:text-blue-300 underline font-medium break-words transition-colors"
        target="_blank"
        rel="noopener noreferrer"
        onClick={(e) => e.stopPropagation()}
        {...props}
      />
    ),
    blockquote: ({ node, ...props }: any) => (
      <blockquote
        className="border-l-4 border-blue-500/80 pl-4 py-1 my-3 text-zinc-400 italic bg-blue-950/10 rounded-r"
        {...props}
      />
    ),
    code: ({ node, ...props }: any) => {
      const isInline = !props.className;
      const contentStr = String(props.children || '');
      if (contentStr.includes('. OS:') || (contentStr.includes('GitHub Stats') && contentStr.includes('Repos:'))) {
        return (
          <div className="my-3 flex justify-center group relative">
            <CyberTerminalCardPreview
              identity={profile.identity}
              config={profile.terminalCard}
              onClick={() => onEditSection?.(sectionId)}
            />
          </div>
        );
      }
      if (isInline) {
        return (
          <code
            className="px-1.5 py-0.5 text-xs font-mono rounded bg-zinc-800 text-zinc-200 border border-zinc-700/60"
            {...props}
          />
        );
      }
      return (
        <code
          className="block p-3 rounded-lg bg-zinc-900/90 text-zinc-200 font-mono text-xs overflow-x-auto my-2 border border-zinc-800"
          {...props}
        />
      );
    },
    table: ({ node, ...props }: any) => (
      <div className="overflow-x-auto my-3 border border-zinc-800 rounded-lg">
        <table className="w-full text-left text-xs sm:text-sm border-collapse" {...props} />
      </div>
    ),
    th: ({ node, ...props }: any) => (
      <th className="border-b border-zinc-800 bg-zinc-900/90 px-3 py-2 font-semibold text-zinc-200" {...props} />
    ),
    td: ({ node, ...props }: any) => <td className="border-b border-zinc-800/60 px-3 py-2 text-zinc-300" {...props} />,
    img: ({ node, ...props }: any) => (
      <SmartReadmeImage 
        profile={profile} 
        onOpenGifModal={onOpenGifModal} 
        onEditSection={onEditSection} 
        {...props} 
      />
    ),
    hr: ({ node, ...props }: any) => <hr className="my-4 border-zinc-700/40" {...props} />,
  }), [profile, onOpenGifModal, onEditSection, sectionId]);

  return (
    <ReactMarkdown
      remarkPlugins={[remarkGfm]}
      rehypePlugins={[rehypeRaw]}
      components={components}
    >
      {markdown}
    </ReactMarkdown>
  );
});

export function ReadmePreview({ 
  profile, 
  className = '', 
  onEditSection, 
  onMoveSection,
  onReorderSections,
  onToggleSection,
  onOpenGifModal,
  showToolbar = true, 
  onOpenSetupGuide 
}: ReadmePreviewProps) {
  const [viewMode, setViewMode] = useState<'rendered' | 'raw' | 'workflow'>('rendered');
  const [deviceMode, setDeviceMode] = useState<'desktop' | 'mobile'>('desktop');
  const [copied, setCopied] = useState(false);
  const [copiedWorkflow, setCopiedWorkflow] = useState(false);
  const [themeMode, setThemeMode] = useState<'dark' | 'light'>('dark');
  const [hoveredSectionIndex, setHoveredSectionIndex] = useState<number | null>(null);
  const [centerDraggedIndex, setCenterDraggedIndex] = useState<number | null>(null);
  const [centerDragOverIndex, setCenterDragOverIndex] = useState<number | null>(null);

  const markdown = generateMarkdown(profile);

  const arcadeWorkflowYml = `name: Generate GitHub Contribution Arcade

on:
  schedule: # Run every 12 hours
    - cron: "0 */12 * * *"
  workflow_dispatch:
  push:
    branches:
      - main

jobs:
  generate:
    permissions:
      contents: write
    runs-on: ubuntu-latest
    timeout-minutes: 5

    steps:
      - name: Checkout repository
        uses: actions/checkout@v4

      - name: Generate contribution snake animation SVG
        uses: Platane/snk/svg-only@v3
        with:
          github_user_name: ${profile.identity.username || '\${{ github.repository_owner \}}'}
          outputs: |
            dist/github-contribution-grid-snake.svg
            dist/github-contribution-grid-snake-dark.svg?palette=github-dark

      - name: Push snake svg to the output branch
        uses: crazy-max/ghaction-github-pages@v3.1.0
        with:
          target_branch: output
          build_dir: dist
        env:
          GITHUB_TOKEN: \${{ secrets.GITHUB_TOKEN }}
`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(markdown);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy markdown:', err);
    }
  };

  const handleCopyWorkflow = async () => {
    try {
      await navigator.clipboard.writeText(arcadeWorkflowYml);
      setCopiedWorkflow(true);
      setTimeout(() => setCopiedWorkflow(false), 2000);
    } catch (err) {
      console.error('Failed to copy workflow:', err);
    }
  };

  return (
    <div id="readme-preview-container" className={`flex flex-col h-full rounded-xl border border-zinc-800 bg-zinc-950 overflow-hidden shadow-2xl ${className}`}>
      {/* GitHub Repository / Profile Header Mockup */}
      {showToolbar && (
        <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 border-b border-zinc-800 bg-zinc-900/90 backdrop-blur-md">
          {/* Left Title & Status */}
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-red-500/80 inline-block"></span>
              <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80 inline-block"></span>
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80 inline-block"></span>
            </div>
            <span className="text-xs font-mono text-zinc-400 pl-1">
              {profile.identity.username || 'user'} / <strong className="text-zinc-200">README.md</strong>
            </span>
            <span className="px-2 py-0.5 text-[10px] font-medium tracking-wide uppercase rounded bg-zinc-800 text-zinc-400 border border-zinc-700/60">
              Interactive Preview
            </span>
          </div>

          {/* Controls: Rendered vs Raw & Device Mode */}
          <div className="flex items-center gap-2">
            {/* GIF Gallery Quick Opener */}
            <button
              type="button"
              onClick={onOpenGifModal}
              className="hidden lg:flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium rounded-lg bg-pink-500/10 hover:bg-pink-500/20 text-pink-300 border border-pink-500/30 transition-colors"
              title="Add or Change GIF banner"
            >
              <Sparkle className="w-3.5 h-3.5 text-pink-400" />
              <span>GIFs</span>
            </button>

            {/* Quick Setup Guide Button */}
            {onOpenSetupGuide && (
              <button
                type="button"
                onClick={onOpenSetupGuide}
                className="flex items-center gap-1.5 px-3 py-1 text-xs font-semibold rounded-lg bg-blue-600/20 hover:bg-blue-600/30 text-blue-300 border border-blue-500/40 transition-colors shadow-sm"
              >
                <Sparkles className="w-3.5 h-3.5 text-blue-400" />
                <span>How to Paste</span>
              </button>
            )}

            {/* Dark / Light preview canvas toggle */}
            <div className="hidden sm:flex items-center rounded-lg bg-zinc-800/80 p-0.5 border border-zinc-700/60 text-xs">
              <button
                id="btn-preview-dark"
                type="button"
                onClick={() => setThemeMode('dark')}
                className={`px-2.5 py-1 rounded-md transition-all font-medium ${
                  themeMode === 'dark' ? 'bg-zinc-700 text-white shadow' : 'text-zinc-400 hover:text-zinc-200'
                }`}
              >
                Dark
              </button>
              <button
                id="btn-preview-light"
                type="button"
                onClick={() => setThemeMode('light')}
                className={`px-2.5 py-1 rounded-md transition-all font-medium ${
                  themeMode === 'light' ? 'bg-white text-zinc-900 shadow' : 'text-zinc-400 hover:text-zinc-200'
                }`}
              >
                Light
              </button>
            </div>

            {/* Desktop / Mobile view toggle */}
            <div className="flex items-center rounded-lg bg-zinc-800/80 p-0.5 border border-zinc-700/60 text-xs">
              <button
                id="btn-device-desktop"
                type="button"
                onClick={() => setDeviceMode('desktop')}
                className={`p-1.5 rounded-md transition-all ${
                  deviceMode === 'desktop' ? 'bg-zinc-700 text-white shadow' : 'text-zinc-400 hover:text-zinc-200'
                }`}
                title="Desktop View"
              >
                <Monitor className="w-3.5 h-3.5" />
              </button>
              <button
                id="btn-device-mobile"
                type="button"
                onClick={() => setDeviceMode('mobile')}
                className={`p-1.5 rounded-md transition-all ${
                  deviceMode === 'mobile' ? 'bg-zinc-700 text-white shadow' : 'text-zinc-400 hover:text-zinc-200'
                }`}
                title="Mobile View"
              >
                <Smartphone className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* View Mode: Rendered vs Raw vs Workflow */}
            <div className="flex items-center rounded-lg bg-zinc-800/80 p-0.5 border border-zinc-700/60 text-xs">
              <button
                id="btn-view-preview"
                type="button"
                onClick={() => setViewMode('rendered')}
                className={`px-2.5 py-1 rounded-md transition-all font-medium ${
                  viewMode === 'rendered' ? 'bg-zinc-700 text-white shadow' : 'text-zinc-400 hover:text-zinc-200'
                }`}
              >
                Preview
              </button>
              <button
                id="btn-view-raw"
                type="button"
                onClick={() => setViewMode('raw')}
                className={`px-2.5 py-1 rounded-md transition-all font-medium ${
                  viewMode === 'raw' ? 'bg-zinc-700 text-white shadow' : 'text-zinc-400 hover:text-zinc-200'
                }`}
              >
                Raw Markdown
              </button>
              <button
                id="btn-view-workflow"
                type="button"
                onClick={() => setViewMode('workflow')}
                className={`px-2.5 py-1 rounded-md transition-all font-medium ${
                  viewMode === 'workflow' ? 'bg-zinc-700 text-white shadow' : 'text-zinc-400 hover:text-zinc-200'
                }`}
              >
                arcade.yml
              </button>
            </div>

            {/* Copy Button */}
            <button
              id="btn-copy-markdown-preview"
              type="button"
              onClick={handleCopy}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-all shadow-md ${
                copied
                  ? 'bg-emerald-600 text-white'
                  : 'bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white'
              }`}
            >
              {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied!' : 'Copy'}</span>
            </button>
          </div>
        </div>
      )}

      {/* Main Preview Screen */}
      <div
        className={`flex-1 overflow-y-auto p-4 sm:p-6 transition-colors duration-200 ${
          themeMode === 'dark' ? 'bg-[#0d1117] text-[#c9d1d9]' : 'bg-[#ffffff] text-[#24292f]'
        }`}
      >
        <div
          className={`mx-auto transition-all duration-300 ${
            deviceMode === 'mobile' ? 'max-w-md border border-zinc-700/50 rounded-xl p-4 shadow-xl' : 'max-w-4xl'
          }`}
        >
          {viewMode === 'workflow' ? (
            <div className="space-y-4">
              <div className="p-4 rounded-xl bg-emerald-950/30 border border-emerald-800/40 text-xs text-emerald-200">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-bold text-white text-sm flex items-center gap-1.5">
                    <Sparkles className="w-4 h-4 text-emerald-400" />
                    GitHub Actions Arcade Workflow (.github/workflows/arcade.yml)
                  </h4>
                  <button
                    type="button"
                    onClick={handleCopyWorkflow}
                    className="px-3 py-1 rounded bg-emerald-600 hover:bg-emerald-500 text-white font-medium flex items-center gap-1.5 transition-colors"
                  >
                    {copiedWorkflow ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedWorkflow ? 'Copied arcade.yml!' : 'Copy arcade.yml'}</span>
                  </button>
                </div>
                <p className="text-zinc-300 leading-relaxed">
                  <strong>Notice:</strong> This workflow is completely optional! The standard README works instantly without any workflow. If you want the contribution grid snake game:
                </p>
                <ol className="list-decimal pl-5 mt-2 space-y-1 text-zinc-300">
                  <li>Create a file in your profile repository: <code className="bg-zinc-900 px-1 py-0.5 rounded text-emerald-400 font-mono">.github/workflows/arcade.yml</code></li>
                  <li>Paste the configuration below into that file and commit it.</li>
                  <li>Go to your repository <strong>Settings &gt; Actions &gt; General &gt; Workflow permissions</strong> and select <strong>Read and write permissions</strong>.</li>
                  <li>Go to <strong>Actions</strong> tab &gt; <strong>Generate GitHub Contribution Arcade</strong> &gt; Click <strong>Run workflow</strong>.</li>
                </ol>
              </div>

              <pre className="p-4 rounded-xl bg-zinc-950 text-zinc-300 font-mono text-xs overflow-x-auto leading-relaxed border border-zinc-800">
                {arcadeWorkflowYml}
              </pre>
            </div>
          ) : viewMode === 'raw' ? (
            <div className="relative">
              <pre className="p-4 rounded-xl bg-zinc-950 text-zinc-300 font-mono text-xs overflow-x-auto leading-relaxed border border-zinc-800 select-text whitespace-pre-wrap break-all">
                {markdown}
              </pre>
            </div>
          ) : (
            <div
              className={`github-markdown prose max-w-none space-y-4 ${
                themeMode === 'dark' ? 'prose-invert text-[#c9d1d9]' : 'text-[#24292f]'
              }`}
              style={{
                fontFamily:
                  profile.theme.fontStyle === 'mono'
                    ? 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace'
                    : profile.theme.fontStyle === 'serif'
                    ? 'Georgia, Cambria, Times New Roman, serif'
                    : '-apple-system, BlinkMacSystemFont, "Segoe UI", Helvetica, Arial, sans-serif',
              }}
            >
              {/* Center interactive movable section cards */}
              {(profile.sections || []).map((section, idx) => {
                if (!section.enabled) return null;

                const isFirst = idx === 0;
                const isLast = idx === (profile.sections || []).length - 1;
                const isHovered = hoveredSectionIndex === idx;
                const isDragging = centerDraggedIndex === idx;
                const isDragOver = centerDragOverIndex === idx;
                const sectionMarkdown = generateSingleSectionMarkdown(section, profile);

                if (!sectionMarkdown || !sectionMarkdown.trim()) return null;

                return (
                  <div
                    key={section.id}
                    draggable
                    onDragStart={(e) => {
                      setCenterDraggedIndex(idx);
                      e.dataTransfer.effectAllowed = 'move';
                      e.dataTransfer.setData('text/plain', idx.toString());
                    }}
                    onDragOver={(e) => {
                      e.preventDefault();
                      e.dataTransfer.dropEffect = 'move';
                      if (centerDragOverIndex !== idx) {
                        setCenterDragOverIndex(idx);
                      }
                    }}
                    onDrop={(e) => {
                      e.preventDefault();
                      if (centerDraggedIndex !== null && centerDraggedIndex !== idx) {
                        onReorderSections?.(centerDraggedIndex, idx);
                      }
                      setCenterDraggedIndex(null);
                      setCenterDragOverIndex(null);
                    }}
                    onDragEnd={() => {
                      setCenterDraggedIndex(null);
                      setCenterDragOverIndex(null);
                    }}
                    onMouseEnter={() => setHoveredSectionIndex(idx)}
                    onMouseLeave={() => setHoveredSectionIndex(null)}
                    className={`group/sec relative rounded-xl transition-all duration-150 p-2 sm:p-3 border ${
                      isDragging
                        ? 'opacity-40 border-dashed border-blue-500'
                        : isDragOver
                        ? 'border-blue-500 bg-blue-500/5'
                        : isHovered
                        ? themeMode === 'dark' ? 'border-blue-500/40 bg-zinc-900/30 shadow-lg' : 'border-blue-400/50 bg-blue-50/40 shadow-md'
                        : 'border-transparent'
                    }`}
                  >
                    {/* Section floating toolbar (Move up, Move down, Drag handle, Edit, Hide) */}
                    <div
                      className={`absolute top-2 right-2 z-20 flex items-center gap-1 p-1 rounded-lg backdrop-blur-md shadow-md border transition-all duration-150 ${
                        themeMode === 'dark'
                          ? 'bg-zinc-900/90 border-zinc-700 text-zinc-300'
                          : 'bg-white/95 border-zinc-300 text-zinc-700'
                      } ${isHovered ? 'opacity-100 scale-100' : 'opacity-0 scale-95 pointer-events-none'}`}
                    >
                      {/* Drag Reorder Handle */}
                      <span 
                        title="Drag to reorder section"
                        className="p-1 rounded cursor-grab active:cursor-grabbing hover:bg-zinc-800/20 text-zinc-400"
                      >
                        <GripVertical className="w-3.5 h-3.5" />
                      </span>

                      {/* Move Up */}
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onMoveSection?.(idx, 'up');
                        }}
                        disabled={isFirst}
                        title="Move Section Up"
                        className="p-1 rounded hover:bg-blue-600/20 hover:text-blue-400 disabled:opacity-30 disabled:pointer-events-none transition-colors"
                      >
                        <ChevronUp className="w-3.5 h-3.5" />
                      </button>

                      {/* Move Down */}
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onMoveSection?.(idx, 'down');
                        }}
                        disabled={isLast}
                        title="Move Section Down"
                        className="p-1 rounded hover:bg-blue-600/20 hover:text-blue-400 disabled:opacity-30 disabled:pointer-events-none transition-colors"
                      >
                        <ChevronDown className="w-3.5 h-3.5" />
                      </button>

                      <div className="w-[1px] h-3.5 bg-zinc-700/40 mx-0.5" />

                      {/* Edit Button */}
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onEditSection?.(section.id);
                        }}
                        title="Edit this section in inspector"
                        className="px-2 py-0.5 rounded text-xs font-semibold bg-blue-600/20 text-blue-400 hover:bg-blue-600/30 flex items-center gap-1 transition-colors"
                      >
                        <Edit3 className="w-3 h-3" />
                        <span>Edit</span>
                      </button>

                      {/* Section Title Pill */}
                      <span className="hidden sm:inline-block text-[11px] font-mono px-1.5 py-0.5 rounded bg-zinc-800/40 text-zinc-400 truncate max-w-[100px]">
                        {section.title}
                      </span>
                    </div>

                    {/* Section Markdown Rendering */}
                    <div 
                      onClick={() => onEditSection?.(section.id)}
                      className="cursor-pointer"
                      title="Click anywhere to configure section in inspector"
                    >
                      <MemoizedSectionMarkdown
                        sectionId={section.id}
                        markdown={sectionMarkdown}
                        profile={profile}
                        onOpenGifModal={onOpenGifModal}
                        onEditSection={onEditSection}
                      />
                    </div>

                    {/* Section divider rendering */}
                    {profile.theme.sectionDividers === 'subtle_line' && (
                      <hr className="my-4 border-zinc-800/80" />
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
